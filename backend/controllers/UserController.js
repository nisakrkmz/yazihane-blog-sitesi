const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { removeUser } = require("../utils/liveMetricsStore");

exports.register = async (req, res) => {
  try {
    const { username, email, password, role = "user" } = req.body;

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email zaten kullaniliyor" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      role: ["user", "editor", "admin"].includes(role) ? role : "user",
    });

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // Set cookie for register as well (default 1 day)
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000 // 1 day
    });

    const safeUser = { id: user.id, username: user.username, email: user.email, role: user.role };

    return res.status(201).json({ message: "Kullanici olusturuldu", token, user: safeUser });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password, rememberMe } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: "Kullanici bulunamadi" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Hatali sifre" });
    }

    const secret = process.env.JWT_SECRET || "fallback_secret_key_for_dev";

    // Token valid for 30 days if rememberMe, else 1 hour (short lived)
    const expiresIn = rememberMe ? "30d" : "1h";



    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      secret,
      { expiresIn }
    );

    // Cookie settings
    const maxAge = rememberMe
      ? 30 * 24 * 60 * 60 * 1000 // 30 days
      : 60 * 60 * 1000;          // 1 hour

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true in production
      sameSite: "lax", // Lax is deeper compatible for dev envs
      maxAge
    });

    const safeUser = { id: user.id, username: user.username, email: user.email, role: user.role };

    return res.json({ message: "Giris basarili", token, user: safeUser });
  } catch (err) {
    // console.error("LOGIN ERROR:", err);
    return res.status(500).json({ error: err.message });
  }
};

exports.me = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: ["id", "username", "email", "role"],
    });
    if (!user) return res.status(404).json({ message: "Kullanici bulunamadi" });
    return res.json(user);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.logout = async (req, res) => {
  try {
    removeUser(req.user.id);
    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production"
    });
    return res.json({ message: "Cikis yapildi" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.ping = async (req, res) => {
  try {
    if (req.user && req.user.id) {
      await User.update({ lastSeenAt: new Date() }, { where: { id: req.user.id } });
      return res.status(200).send("Pong");
    }
    return res.status(401).send("Unauthorized");
  } catch (err) {
    // Keep ping silent on error
    return res.status(200).send("Pong");
  }
};
