const GalleryImage = require("../models/GalleryImage");
const Post = require("../models/Post");

const normalizeTags = (tagsInput) => {
  if (Array.isArray(tagsInput)) {
    return tagsInput.map((tag) => String(tag).trim()).filter(Boolean).slice(0, 8);
  }
  if (typeof tagsInput === "string" && tagsInput.trim()) {
    return tagsInput
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean)
      .slice(0, 8);
  }
  return [];
};

exports.listImages = async (_req, res) => {
  try {
    const images = await GalleryImage.findAll({
      order: [["createdAt", "DESC"]],
    });
    res.json(images);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createImage = async (req, res) => {
  try {
    const { title, description, tags = [], postId, albumId } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Başlık gerekli" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Görsel yüklemek zorunlu" });
    }

    if (postId) {
      const post = await Post.findByPk(postId);
      if (!post) {
        return res.status(404).json({ message: "İlgili post bulunamadı" });
      }
    }

    const imageUrl = `/uploads/${req.file.filename}`;

    const image = await GalleryImage.create({
      title,
      imageUrl,
      description: description || null,
      tags: normalizeTags(tags),
      postId: postId || null,
      albumId: albumId || null,
      userId: req.user?.id || null,
    });

    res.status(201).json(image);
  } catch (err) {
    const fs = require('fs');
    fs.writeFileSync('debug_gallery_error.txt', err.toString() + '\\n' + err.stack);
    res.status(500).json({ error: err.message });
  }
};

exports.deleteImage = async (req, res) => {
  try {
    const image = await GalleryImage.findByPk(req.params.id);

    if (!image) return res.status(404).json({ message: "Görsel bulunamadı" });

    if (req.user?.role !== "admin" && image.userId && (!req.user || image.userId !== req.user.id)) {
      return res.status(403).json({ message: "Silme yetkiniz yok" });
    }

    await image.destroy();
    res.json({ message: "Gorsel silindi" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
