const Announcement = require("../models/Announcement");


const { generateUniqueSlug } = require("../utils/slugify");

// Public List (Published only, Pinned first)
exports.listPublic = async (req, res) => {
  try {
    const announcements = await Announcement.findAll({
      where: { status: 'published' },
      order: [
        ["pinned", "DESC"],
        ["publishedAt", "DESC"],
        ["createdAt", "DESC"]
      ],
      attributes: ['id', 'title', 'slug', 'imageUrl', 'pinned', 'publishedAt', 'content', 'createdAt', 'status']
    });

    res.json(announcements);
  } catch (err) {
    // console.error('[AnnouncementController] listPublic error:', err);
    res.status(500).json({ error: err.message });
  }
};

// Public Get by Slug (Published only)
exports.getPublicBySlug = async (req, res) => {
  try {
    const announcement = await Announcement.findOne({
      where: { slug: req.params.slug, status: 'published' },
    });

    if (!announcement) {
      return res.status(404).json({ message: "Duyuru bulunamadı" });
    }

    res.json(announcement);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Admin List (All)
exports.listAdmin = async (req, res) => {
  try {
    const announcements = await Announcement.findAll({
      order: [["createdAt", "DESC"]],
    });
    res.json(announcements);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Admin Get by ID
exports.getById = async (req, res) => {
  try {
    const announcement = await Announcement.findByPk(req.params.id);
    if (!announcement) {
      return res.status(404).json({ message: "Duyuru bulunamadı" });
    }
    res.json(announcement);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create (Admin Only)
exports.create = async (req, res) => {
  try {
    const { title, content, status = 'draft', pinned = false } = req.body;



    if (!title || !content) {
      return res.status(400).json({ message: "Başlık ve içerik zorunludur" });
    }

    const slug = await generateUniqueSlug(Announcement, title);

    // Status'ü doğru formata çevir
    let finalStatus = status || 'draft';
    if (finalStatus === 'published') {
      finalStatus = 'published';
    } else if (finalStatus === 'draft') {
      finalStatus = 'draft';
    } else {
      finalStatus = 'draft'; // Default
    }

    const announcement = await Announcement.create({
      title,
      content,
      slug,
      pinned: pinned === 'true' || pinned === true || pinned === 'true',
      imageUrl: req.file ? `/uploads/${req.file.filename}` : null,
      status: finalStatus, // Admin can set status directly
      userId: req.user.id,
      publishedAt: finalStatus === 'published' ? new Date() : null
    });



    res.status(201).json(announcement);
  } catch (err) {
    // console.error('[AnnouncementController] Error creating announcement:', err);
    res.status(500).json({ error: err.message });
  }
};

// Update (Admin Only)
exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, status, pinned } = req.body;

    const announcement = await Announcement.findByPk(id);
    if (!announcement) {
      return res.status(404).json({ message: "Duyuru bulunamadı" });
    }

    const updateData = {};
    if (title) updateData.title = title;
    if (content) updateData.content = content;
    if (status) updateData.status = status;
    if (pinned !== undefined) updateData.pinned = pinned === 'true' || pinned === true;

    if (status === 'published' && announcement.status !== 'published') {
      updateData.publishedAt = new Date();
    }

    if (req.file) {
      updateData.imageUrl = `/uploads/${req.file.filename}`;
    }

    await announcement.update(updateData);
    res.json(announcement);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Remove (Admin Only)
exports.remove = async (req, res) => {
  try {
    const announcement = await Announcement.findByPk(req.params.id);
    if (!announcement) {
      return res.status(404).json({ message: "Duyuru bulunamadı" });
    }

    await announcement.destroy();
    res.json({ message: "Duyuru silindi" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
