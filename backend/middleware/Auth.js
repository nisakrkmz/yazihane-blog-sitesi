const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  // Check cookie or header
  let token = req.cookies && req.cookies.token;

  if (!token) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }
  }

  // Debug log
  if (!token) {
    console.log("[AUTH] No token found in cookies or header. Cookies:", req.cookies);
    return res.status(401).json({ message: "Token gerekli" });
  }

  try {
    // Note: ensure JWT_SECRET is available
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret_key_for_dev");
    req.user = decoded;
    next();
  } catch (err) {
    console.log("[AUTH] Invalid token:", err.message);
    res.status(401).json({ message: "Geçersiz token" });
  }
};
