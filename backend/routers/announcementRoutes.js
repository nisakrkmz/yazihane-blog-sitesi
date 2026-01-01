const express = require("express");
const router = express.Router();
const announcementController = require("../controllers/AnnouncementController");
const uploadImage = require("../middleware/uploadImage");
const auth = require("../middleware/Auth");
const authorizeRoles = require("../middleware/authorizeRoles");

// Public route for homepage
router.get("/public", announcementController.listPublic);
router.get("/public/:slug", announcementController.getPublicBySlug);

// Admin routes (Strictly Admin)
router.get("/", auth, authorizeRoles("admin"), announcementController.listAdmin);
router.get("/:id", auth, authorizeRoles("admin"), announcementController.getById);
router.post("/", auth, authorizeRoles("admin"), uploadImage.single("image"), announcementController.create);
router.put("/:id", auth, authorizeRoles("admin"), uploadImage.single("image"), announcementController.update);
router.delete("/:id", auth, authorizeRoles("admin"), announcementController.remove);

module.exports = router;
