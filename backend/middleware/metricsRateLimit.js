const WINDOW_MS = Number(process.env.METRICS_RATE_WINDOW_MS || 30000);
const MAX_REQUESTS = Number(process.env.METRICS_RATE_MAX || 30);

const buckets = new Map();

const getKey = (req) => {
  const ip = req.ip || req.connection?.remoteAddress || "unknown";
  const visitor = req.visitorId || "";
  return `${ip}:${visitor}`;
};

module.exports = (req, res, next) => {
  const now = Date.now();
  const key = getKey(req);
  const record = buckets.get(key);
  if (!record || now - record.start >= WINDOW_MS) {
    buckets.set(key, { start: now, count: 1 });
    return next();
  }
  record.count += 1;
  if (record.count > MAX_REQUESTS) {
    return res.status(429).json({ message: "Cok fazla istek" });
  }
  return next();
};
