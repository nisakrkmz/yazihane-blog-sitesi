const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const app = express();
const trustProxyValue = process.env.TRUST_PROXY;
if (trustProxyValue) {
  if (trustProxyValue === "true") {
    app.set("trust proxy", true);
  } else if (/^\d+$/.test(trustProxyValue)) {
    app.set("trust proxy", Number(trustProxyValue));
  } else {
    app.set("trust proxy", trustProxyValue);
  }
} else {
  app.set("trust proxy", 1);
}
const bodyParser = require('body-parser');
const sequelize = require("./config/database");
const cors = require('cors');
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const { touchVisitor, touchUser } = require("./utils/liveMetricsStore");
const { ensureMetricsTables, seedDefaultSitesAndMetrics } = require("./utils/metricsInitializer");

const cookieParser = require('cookie-parser');
const csrf = require('csurf');

app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin', 'X-CSRF-Token']
}));
app.use('/uploads', express.static('uploads'));

// CSRF Protection
// Note: secure: true requires HTTPS. In dev (localhost), it might need false if not using https.
const csrfProtection = csrf({
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax'
  }
});

app.use((req, res, next) => {
  const csrfBypassPaths = new Set([
    "/api/metrics/visit",
    "/api/users/login",
    "/api/users/register",
    "/api/users/logout",
    "/api/users/ping",
  ]);
  if (csrfBypassPaths.has(req.path)) {
    return next();
  }
  return csrfProtection(req, res, next);
});

// CSRF Token Endpoint
app.get('/api/csrf-token', (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});


app.use((req, res, next) => {
  console.log(`[REQUEST] ${req.method} ${req.url}`);
  next();
});

const VISITOR_COOKIE_NAME = "visitor_id";
const VISITOR_COOKIE_MAX_AGE = 1000 * 60 * 60 * 24 * 30;

const parseCookies = (header = "") => {
  return header.split(";").reduce((acc, part) => {
    const trimmed = part.trim();
    if (!trimmed) return acc;
    const [key, ...rest] = trimmed.split("=");
    if (!key) return acc;
    const value = rest.join("=");
    acc[key] = value ? decodeURIComponent(value) : "";
    return acc;
  }, {});
};

app.use((req, res, next) => {
  const cookies = parseCookies(req.headers.cookie || "");
  let visitorId = cookies[VISITOR_COOKIE_NAME];
  if (!visitorId) {
    visitorId = crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(16).toString("hex");
    res.cookie(VISITOR_COOKIE_NAME, visitorId, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: VISITOR_COOKIE_MAX_AGE,
    });
  }
  req.visitorId = visitorId;

  touchVisitor(visitorId);

  // Try to get token from Header OR Cookie
  let token = null;
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.slice(7);
  } else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      if (decoded && decoded.id) {
        req.metricsUserId = decoded.id;
        touchUser(decoded.id);
      }
    } catch (err) { }
  }
  next();
});

const userRoutes = require("./routers/userRoutes");
const postRoutes = require("./routers/postRouters");
const categoryRoutes = require("./routers/categoryRoutes");
const galleryRoutes = require("./routers/galleryRoutes");
const announcementRoutes = require("./routers/announcementRoutes");
const commentRoutes = require("./routers/commentRoutes");
const likeRoutes = require("./routers/likeRoutes");
const adminRoutes = require("./routers/adminRoutes");
const metricsRoutes = require("./routers/metricsRoutes");
const auth = require("./middleware/Auth");
const authorizeRoles = require("./middleware/authorizeRoles");

// Routes
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/likes", likeRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/gallery", (req, res, next) => {
  if (req.method === "GET") return next();
  return auth(req, res, () => authorizeRoles("admin")(req, res, next));
}, galleryRoutes);
// Announcement routes - public GET, admin for POST/PUT/DELETE
app.use("/api/announcements", announcementRoutes);
const communityRoutes = require("./routers/communityRoutes");
app.use("/api/communities", communityRoutes);
app.use("/api/metrics", metricsRoutes);
app.get("/sitemap.xml", require("./controllers/SitemapController").getSitemap);


//404
app.use((req, res, next) => {
  res.status(404).json({ error: "Page not found" });
});

// CSRF Error Handler
app.use((err, req, res, next) => {
  if (err.code !== 'EBADCSRFTOKEN') return next(err);
  console.error('[CSRF Error]', err.message, req.url);
  res.status(403).json({ error: 'Invalid CSRF Token', code: 'EBADCSRFTOKEN' });
});

// Veritabanı senkronizasyonu ve sunucu başlatma
sequelize.sync()
  .then(async () => {
    console.log("SQLite database synchronized");

    try {
      await ensureMetricsTables();
      await seedDefaultSitesAndMetrics();
    } catch (err) {
      console.error("Metrics init error", err);
    }

    // Seed default admin and demo user if missing
    const { User } = require("./models");
    const seedUsers = async () => {
      const ensureUser = async (email, username, role, plainPassword) => {
        const existing = await User.findOne({ where: { email } });
        const hashed = await bcrypt.hash(plainPassword, 10);
        if (existing) {
          // Kullanıcı varsa şifresini ve rolünü güncelle (Onarım için)
          existing.password = hashed;
          existing.role = role;
          await existing.save();
          console.log(`Seed user updated: ${email} (${role})`);
        } else {
          await User.create({ email, username, role, password: hashed });
          console.log(`Seed user created: ${email} (${role})`);
        }
      };
      await ensureUser("admin@example.com", "admin", "admin", "admin123");
      await ensureUser("editor@example.com", "editor", "editor", "editor123");
      await ensureUser("demo@example.com", "demo", "user", "demo123");
    };
    seedUsers().catch((err) => console.error("Seed error", err));

    // Zamanlayıcı/Cron Job - Otomatik işler
    const startScheduler = () => {
      const { Announcement } = require("./models");
      const { Op } = require("sequelize");

      // Her saat başı çalışacak (3600000 ms = 1 saat)
      // Test için 5 dakikada bir çalışacak şekilde ayarlanabilir (300000 ms)
      setInterval(async () => {
        try {
          const now = new Date();

          // Tarihi geçen published duyuruları rejected yap (eğer expiresAt varsa)
          const expiredCount = await Announcement.update(
            { status: 'rejected' },
            {
              where: {
                status: 'published',
                expiresAt: {
                  [Op.and]: [
                    { [Op.lt]: now },
                    { [Op.ne]: null }
                  ]
                }
              }
            }
          );

          if (expiredCount[0] > 0) {
            console.log(`[Scheduler] ${now.toISOString()} - ${expiredCount[0]} duyuru otomatik olarak pasifleştirildi`);
          }
        } catch (error) {
          console.error("[Scheduler] Error:", error);
        }
      }, 300000); // 5 dakika

      // İlk çalıştırma (sunucu başladığında)
      console.log("[Scheduler] Zamanlayıcı başlatıldı (her saat başı çalışacak)");
    };

    startScheduler();

    app.listen(3000, '0.0.0.0', () => {
      console.log("Server running at http://localhost:3000");
    });
  })
  .catch(err => console.log(err));
