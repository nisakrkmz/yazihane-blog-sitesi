module.exports = (...allowedRoles) => {
  return (req, res, next) => {
    const role = req.user?.role;
    if (!role) {
      return res.status(401).json({ message: "Rol bilgisi bulunamadi" });
    }
    if (!allowedRoles.includes(role)) {
      return res.status(403).json({ message: "Bu islem icin yetkiniz yok" });
    }
    return next();
  };
};
