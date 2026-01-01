const ACTIVE_WINDOW_MINUTES = Number(process.env.METRICS_ACTIVE_WINDOW_MINUTES || 5);
const ACTIVE_WINDOW_MS = Math.max(1, ACTIVE_WINDOW_MINUTES) * 60 * 1000;

const visitors = new Map();
const users = new Map();
let lastPrune = 0;

const pruneMap = (map, cutoff) => {
  for (const [key, ts] of map.entries()) {
    if (ts < cutoff) map.delete(key);
  }
};

const pruneIfNeeded = (ts) => {
  if (ts - lastPrune < ACTIVE_WINDOW_MS / 2) return;
  lastPrune = ts;
  const cutoff = ts - ACTIVE_WINDOW_MS;
  pruneMap(visitors, cutoff);
  pruneMap(users, cutoff);
};

const touchVisitor = (id, ts = Date.now()) => {
  if (!id) return;
  visitors.set(String(id), ts);
  pruneIfNeeded(ts);
};

const touchUser = (id, ts = Date.now()) => {
  if (!id) return;
  users.set(String(id), ts);
  pruneIfNeeded(ts);
};

const removeUser = (id) => {
  if (!id) return;
  users.delete(String(id));
};

const getCounts = () => {
  const ts = Date.now();
  pruneIfNeeded(ts);
  return { activeVisitors: visitors.size, onlineUsers: users.size };
};

const getActiveWindowMs = () => ACTIVE_WINDOW_MS;

module.exports = {
  touchVisitor,
  touchUser,
  removeUser,
  getCounts,
  getActiveWindowMs,
};
