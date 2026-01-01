const crypto = require("crypto");
const { User, SiteMetric, Site, SiteVisit } = require("../models");
const { getCounts } = require("../utils/liveMetricsStore");
const { Op, UniqueConstraintError } = require("sequelize");
const sequelize = require("../config/database");

const normalizeHost = (value) => {
  if (!value) return "";
  return String(value).toLowerCase().split(":")[0];
};

const splitList = (value) => {
  return String(value || "")
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
};

const parseSiteHostMap = () => {
  const raw = String(process.env.SITE_HOST_MAP || "");
  const map = {};
  raw.split(",").forEach((pair) => {
    const trimmed = pair.trim();
    if (!trimmed) return;
    const [key, host] = trimmed.split("=");
    if (!key || !host) return;
    map[normalizeHost(host)] = key.trim();
  });
  return map;
};

const normalizeIp = (ip) => {
  if (!ip) return "";
  const value = String(ip);
  return value.startsWith("::ffff:") ? value.slice(7) : value;
};

exports.getRealtimeMetrics = async (req, res) => {
  try {
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000);
    const onlineUsers = await User.count({
      where: {
        lastSeenAt: {
          [Op.gte]: twoMinutesAgo,
        },
      },
    });

    const { activeVisitors } = getCounts();
    const totalVisits = (await SiteMetric.sum("totalVisits")) || 0;
    const totalVisitors = await SiteVisit.count();

    return res.json({ onlineUsers, activeVisitors, totalVisits, totalVisitors });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Realtime metrics error" });
  }
};

exports.getMetrics = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalVisits = (await SiteMetric.sum("totalVisits")) || 0;
    const totalVisitors = await SiteVisit.count();

    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000);
    const onlineUsers = await User.count({
      where: {
        lastSeenAt: {
          [Op.gte]: twoMinutesAgo,
        },
      },
    });

    const { activeVisitors } = getCounts();

    const userId = req.metricsUserId ? String(req.metricsUserId) : null;
    return res.json({
      totalUsers,
      totalVisits,
      totalVisitors,
      onlineUsers,
      activeVisitors,
      you: {
        isLoggedIn: Boolean(req.metricsUserId),
        userId,
        visitorId: req.visitorId || null,
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Metrics error" });
  }
};

exports.registerVisit = async (req, res) => {
  try {
    const allowedHosts = splitList(process.env.ALLOWED_HOSTS);
    const isProduction = process.env.NODE_ENV === "production";
    const effectiveAllowedHosts = allowedHosts.length
      ? allowedHosts
      : isProduction
      ? []
      : ["localhost", "127.0.0.1"];
    if (!effectiveAllowedHosts.length) {
      return res.status(500).json({ message: "ALLOWED_HOSTS not configured" });
    }

    const requestHost = normalizeHost(req.hostname || req.get("host"));
    if (!effectiveAllowedHosts.includes(requestHost)) {
      return res.status(403).json({ message: "Host not allowed" });
    }

    const siteHostMap = parseSiteHostMap();
    const bodySiteKey = req.body?.siteKey ? String(req.body.siteKey).trim() : "";
    const defaultSiteKey = process.env.DEFAULT_SITE_KEY || "site1";
    const siteKey =
      siteHostMap[requestHost] ||
      bodySiteKey ||
      (!isProduction ? defaultSiteKey : "");
    if (!siteKey) {
      return res.status(400).json({ message: "siteKey required" });
    }

    let site = await Site.findOne({ where: { key: siteKey } });
    if (!site) {
      if (!isProduction) {
        site = await Site.create({ key: siteKey, domain: requestHost || null });
        await SiteMetric.findOrCreate({
          where: { siteId: site.id },
          defaults: { totalVisits: 0 },
        });
      } else {
        return res.status(404).json({ message: "Site not found" });
      }
    }

    let salt = process.env.SERVER_SIDE_SECRET_SALT;
    if (!salt) {
      if (isProduction) {
        return res.status(500).json({ message: "SERVER_SIDE_SECRET_SALT not configured" });
      }
      salt = process.env.DEV_METRICS_SALT || "dev-metrics-salt";
    }

    const ip = normalizeIp(req.ip);
    if (!ip) {
      return res.status(400).json({ message: "IP address missing" });
    }

    const ipHash = crypto
      .createHash("sha256")
      .update(`${ip}${salt}`)
      .digest("hex");

    const dayBucket = new Date().toISOString().slice(0, 10);

    let counted = false;
    let totalVisits = 0;

    await sequelize.transaction(async (transaction) => {
      const [metric] = await SiteMetric.findOrCreate({
        where: { siteId: site.id },
        defaults: { totalVisits: 0 },
        transaction,
      });

      try {
        await SiteVisit.create(
          {
            siteId: site.id,
            ipHash,
            dayBucket,
          },
          { transaction }
        );
        counted = true;
        await metric.increment("totalVisits", { by: 1, transaction });
      } catch (err) {
        if (!(err instanceof UniqueConstraintError)) {
          throw err;
        }
        counted = false;
      }

      await metric.reload({ transaction });
      totalVisits = metric.totalVisits;
    });

    return res.json({ siteKey: site.key, totalVisits, counted });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Visit metrics error" });
  }
};

exports.getSiteMetric = async (req, res) => {
  try {
    const siteKey = String(req.params.siteKey || "").trim();
    if (!siteKey) {
      return res.status(400).json({ message: "siteKey required" });
    }

    const site = await Site.findOne({ where: { key: siteKey } });
    if (!site) {
      return res.status(404).json({ message: "Site not found" });
    }

    const [metric] = await SiteMetric.findOrCreate({
      where: { siteId: site.id },
      defaults: { totalVisits: 0 },
    });

    return res.json({ siteKey: site.key, totalVisits: metric.totalVisits });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Metrics error" });
  }
};
