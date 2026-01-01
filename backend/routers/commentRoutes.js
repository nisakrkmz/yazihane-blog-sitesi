const express = require("express");
const router = express.Router();
const commentController = require("../controllers/CommentController");
const auth = require("../middleware/Auth");

// Tüm route'lar auth gerektiriyor (GET hariç)
router.get("/post/:postId", commentController.getCommentsByPost);
router.post("/", auth, commentController.createComment);
router.put("/:id", auth, commentController.updateComment);
router.delete("/:id", auth, commentController.deleteComment);

module.exports = router;

