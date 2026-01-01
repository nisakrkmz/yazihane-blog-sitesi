const express = require("express");
const router = express.Router();
const likeController = require("../controllers/LikeController");
const auth = require("../middleware/Auth");

// Post like routes
router.post("/posts/:postId", auth, likeController.togglePostLike);
router.get("/posts/:postId", likeController.getPostLikeStatus);

// Comment like routes
router.post("/comments/:commentId", auth, likeController.toggleCommentLike);
router.get("/comments/:commentId", likeController.getCommentLikeStatus);

module.exports = router;

