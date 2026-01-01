const express = require("express");
const router = express.Router();
const galleryController = require("../controllers/GalleryController");
const uploadImage = require("../middleware/uploadImage");
const auth = require("../middleware/Auth");
const authorizeRoles = require("../middleware/authorizeRoles");

const albumController = require("../controllers/AlbumController");

// Album Routes
router.get("/albums/public", albumController.listPublic);
router.get("/albums/:slug", albumController.getBySlug);
router.get("/albums", auth, authorizeRoles("admin", "editor"), albumController.listAll);
router.post("/albums", auth, authorizeRoles("admin", "editor"), albumController.create);
router.put("/albums/:id", auth, authorizeRoles("admin", "editor"), albumController.update);
router.delete("/albums/:id", auth, authorizeRoles("admin", "editor"), albumController.delete);

// Image Routes
router.get("/", galleryController.listImages);
router.post("/", auth, authorizeRoles("admin"), uploadImage.single("image"), galleryController.createImage);
router.delete("/:id", auth, authorizeRoles("admin", "editor"), galleryController.deleteImage);

module.exports = router;
