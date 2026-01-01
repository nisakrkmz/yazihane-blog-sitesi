const express = require("express");
const router = express.Router();
const adminController = require("../controllers/AdminController");
const auth = require("../middleware/Auth");
const authorizeRoles = require("../middleware/authorizeRoles");

router.use(auth);
router.use(authorizeRoles("admin"));

// Dashboard
router.get("/dashboard", adminController.getDashboardStats);

// Kullanıcı yönetimi
router.get("/users", adminController.getUsers);
router.get("/users/:id", adminController.getUserDetails);
router.put("/users/:id/role", authorizeRoles("admin"), adminController.updateUserRole);
router.delete("/users/:id", authorizeRoles("admin"), adminController.deleteUser);

module.exports = router;

