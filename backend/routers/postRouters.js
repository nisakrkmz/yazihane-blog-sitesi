const express = require("express");
const router = express.Router();
const postController = require("../controllers/PostController");
const auth = require("../middleware/Auth");
const uploadImage = require("../middleware/uploadImage");

const optionalAuth = require("../middleware/OptionalAuth");

router.post("/", auth, postController.createPost);
router.post("/cover-image", auth, uploadImage.single("image"), postController.uploadCoverImage);
router.get("/", optionalAuth, postController.getPosts);
router.get("/:slug", optionalAuth, postController.getPostBySlug);
router.put("/:slug", auth, postController.updatePost);
router.delete("/:slug", auth, postController.deletePost);

module.exports = router;
