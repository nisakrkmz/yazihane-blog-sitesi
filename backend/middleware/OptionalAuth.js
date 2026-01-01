const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    // Check cookie first (httpOnly cookie from login)
    let token = req.cookies && req.cookies.token;
    
    // If no cookie, check Authorization header
    if (!token) {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith("Bearer ")) {
            token = authHeader.slice(7);
        }
    }

    if (!token) {
        return next();
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret_key_for_dev");
        req.user = decoded;
        next();
    } catch (err) {
        // Token geçersizse bile hata vermeden devam et (misafir kullanıcı muamelesi)
        next();
    }
};
