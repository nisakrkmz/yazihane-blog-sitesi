const { Site, SiteMetric, SiteVisit } = require("../models");

const splitList = (value) => {
  return String(value || "")
    .split(",")
    .map((item) => item.trim())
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
    map[key.trim()] = host.trim().toLowerCase();
  });
  return map;
};

const ensureMetricsTables = async () => {
  await Site.sync();
  await SiteMetric.sync({ alter: true });
  await SiteVisit.sync();
};

const seedDefaultSitesAndMetrics = async () => {
  const siteKeys = splitList(process.env.SITE_KEYS);
  const keys = siteKeys.length ? siteKeys : ["site1", "site2"];
  const siteHostMap = parseSiteHostMap();
  const primaryKey = keys[0];

  for (const key of keys) {
    const domain = siteHostMap[key] || null;
    const [site] = await Site.findOrCreate({
      where: { key },
      defaults: { domain },
    });

    if (!site.domain && domain) {
      await site.update({ domain });
    }

    await SiteMetric.findOrCreate({
      where: { siteId: site.id },
      defaults: { totalVisits: 0 },
    });
  }

  if (primaryKey) {
    const primarySite = await Site.findOne({ where: { key: primaryKey } });
    if (primarySite) {
      await SiteMetric.update(
        { siteId: primarySite.id },
        { where: { siteId: null } }
      );
    }
  }
};

module.exports = {
  ensureMetricsTables,
  seedDefaultSitesAndMetrics,
};
