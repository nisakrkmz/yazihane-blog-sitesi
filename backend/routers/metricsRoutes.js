const express = require("express");
const router = express.Router();
const metricsController = require("../controllers/metricsController");
const metricsRateLimit = require("../middleware/metricsRateLimit");

router.get("/", metricsRateLimit, metricsController.getMetrics);
router.get("/realtime", metricsRateLimit, metricsController.getRealtimeMetrics);
router.post("/visit", metricsController.registerVisit);
router.get("/:siteKey", metricsController.getSiteMetric);

module.exports = router;
