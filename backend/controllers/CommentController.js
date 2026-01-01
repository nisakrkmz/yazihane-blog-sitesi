const Comment = require("../models/Comment");
const User = require("../models/User");
const { Sequelize } = require("sequelize");

exports.createComment = async (req, res) => {
  try {
    const { text, postId, parentId } = req.body;

    // Eğer parentId varsa, parent comment'in var olduğunu kontrol et
    if (parentId) {
      const parentComment = await Comment.findByPk(parentId);
      if (!parentComment) {
        return res.status(404).json({ error: "Yanıtlanacak yorum bulunamadı" });
      }
      // Parent comment'in aynı post'a ait olduğunu kontrol et
      if (parentComment.postId !== parseInt(postId)) {
        return res.status(400).json({ error: "Yanıt farklı bir post'a ait olamaz" });
      }
    }

    const comment = await Comment.create({
      text,
      postId,
      parentId: parentId || null,
      userId: req.user.id,
    });

    // Oluşturulan yorumu User bilgisiyle birlikte döndür
    const commentWithUser = await Comment.findByPk(comment.id, {
      include: [{ model: User, attributes: ["id", "username"] }],
    });

    res.status(201).json(commentWithUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCommentsByPost = async (req, res) => {
  try {
    // Sadece üst seviye yorumları getir (parentId null olanlar)
    const topLevelComments = await Comment.findAll({
      where: {
        postId: req.params.postId,
        parentId: null,
      },
      include: [
        { model: User, attributes: ["id", "username"] },
        {
          model: Comment,
          as: "replies",
          include: [{ model: User, attributes: ["id", "username"] }],
          order: [["createdAt", "ASC"]],
        },
      ],
      order: [["createdAt", "ASC"]],
    });

    res.json(topLevelComments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findByPk(req.params.id);
        if (!comment) return res.status(404).json({ error: "Yorum bulunamadı" });

        // Sadece yorum sahibi veya admin/editor silebilir
        if (comment.userId !== req.user.id && req.user.role !== 'admin' && req.user.role !== 'editor') {
            return res.status(403).json({ error: "Bu işlem için yetkiniz yok" });
        }

        await comment.destroy();
        res.json({ message: "Yorum silindi" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateComment = async (req, res) => {
    try {
        const { text } = req.body;
        const comment = await Comment.findByPk(req.params.id);
        
        if (!comment) return res.status(404).json({ error: "Yorum bulunamadı" });

        // Sadece yorum sahibi güncelleyebilir
        if (comment.userId !== req.user.id) {
            return res.status(403).json({ error: "Bu işlem için yetkiniz yok" });
        }

        comment.text = text || comment.text;
        await comment.save();

        res.json(comment);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};