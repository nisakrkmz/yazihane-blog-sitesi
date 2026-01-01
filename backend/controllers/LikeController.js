const PostLike = require("../models/PostLike");
const CommentLike = require("../models/CommentLike");
const Post = require("../models/Post");
const Comment = require("../models/Comment");

// Post beğenme/beğenmeme
exports.togglePostLike = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user.id;

    // Post var mı kontrol et
    const post = await Post.findByPk(postId);
    if (!post) {
      return res.status(404).json({ error: "Post bulunamadı" });
    }

    // Kullanıcı daha önce beğenmiş mi?
    const existingLike = await PostLike.findOne({
      where: { postId, userId },
    });

    if (existingLike) {
      // Beğeniyi kaldır
      await existingLike.destroy();
      const likeCount = await PostLike.count({ where: { postId } });
      return res.json({ liked: false, likeCount });
    } else {
      // Beğeni ekle
      await PostLike.create({ postId, userId });
      const likeCount = await PostLike.count({ where: { postId } });
      return res.json({ liked: true, likeCount });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Post beğeni durumunu kontrol et
exports.getPostLikeStatus = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user?.id;

    const likeCount = await PostLike.count({ where: { postId } });
    let isLiked = false;

    if (userId) {
      const existingLike = await PostLike.findOne({
        where: { postId, userId },
      });
      isLiked = !!existingLike;
    }

    res.json({ isLiked, likeCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Comment beğenme/beğenmeme
exports.toggleCommentLike = async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.user.id;

    // Comment var mı kontrol et
    const comment = await Comment.findByPk(commentId);
    if (!comment) {
      return res.status(404).json({ error: "Yorum bulunamadı" });
    }

    // Kullanıcı daha önce beğenmiş mi?
    const existingLike = await CommentLike.findOne({
      where: { commentId, userId },
    });

    if (existingLike) {
      // Beğeniyi kaldır
      await existingLike.destroy();
      const likeCount = await CommentLike.count({ where: { commentId } });
      return res.json({ liked: false, likeCount });
    } else {
      // Beğeni ekle
      await CommentLike.create({ commentId, userId });
      const likeCount = await CommentLike.count({ where: { commentId } });
      return res.json({ liked: true, likeCount });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Comment beğeni durumunu kontrol et
exports.getCommentLikeStatus = async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.user?.id;

    const likeCount = await CommentLike.count({ where: { commentId } });
    let isLiked = false;

    if (userId) {
      const existingLike = await CommentLike.findOne({
        where: { commentId, userId },
      });
      isLiked = !!existingLike;
    }

    res.json({ isLiked, likeCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

