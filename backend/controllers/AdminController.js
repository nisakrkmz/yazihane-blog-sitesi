const { User, Post, Comment, Announcement, Community, GalleryImage, PostLike } = require("../models");
const { Sequelize } = require("sequelize");
const Op = Sequelize.Op;

// Dashboard istatistikleri
exports.getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalPosts,
      totalComments,
      totalAnnouncements,
      totalCommunities,
      totalGalleryImages,
      totalLikes,
      recentPosts,
      recentUsers,
      pendingAnnouncements,
    ] = await Promise.all([
      User.count(),
      Post.count(),
      Comment.count(),
      Announcement.count({ where: { status: "published" } }),
      Community.count(),
      GalleryImage.count(),
      PostLike.count(),
      Post.findAll({
        limit: 5,
        order: [["createdAt", "DESC"]],
        include: [{ model: User, attributes: ["id", "username"] }],
      }),
      User.findAll({
        limit: 5,
        order: [["createdAt", "DESC"]],
        attributes: ["id", "username", "email", "role", "createdAt"],
      }),
      Announcement.count({ where: { status: "pending_review" } }),
    ]);

    // Rol bazlı kullanıcı sayıları
    const usersByRole = await User.findAll({
      attributes: [
        "role",
        [Sequelize.fn("COUNT", Sequelize.col("id")), "count"],
      ],
      group: ["role"],
      raw: true,
    });

    const roleStats = {
      admin: 0,
      editor: 0,
      user: 0,
    };

    usersByRole.forEach((item) => {
      roleStats[item.role] = parseInt(item.count);
    });

    res.json({
      stats: {
        totalUsers,
        totalPosts,
        totalComments,
        totalAnnouncements,
        totalCommunities,
        totalGalleryImages,
        totalLikes,
        pendingAnnouncements,
        usersByRole: roleStats,
      },
      recentPosts,
      recentUsers,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, role, search } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    const where = {};
    if (role) where.role = role;
    if (search) {
      where[Op.or] = [
        { username: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
      ];
    }

    const { count, rows: users } = await User.findAndCountAll({
      where,
      attributes: ["id", "username", "email", "role", "createdAt"],
      limit: parseInt(limit),
      offset,
      order: [["createdAt", "DESC"]],
    });

    res.json({
      users,
      total: count,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(count / parseInt(limit)),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Kullanıcı rolünü güncelle
exports.updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!["user", "editor", "admin"].includes(role)) {
      return res.status(400).json({ error: "Geçersiz rol" });
    }

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ error: "Kullanıcı bulunamadı" });
    }

    // Kendi rolünü değiştiremez
    if (user.id === req.user.id) {
      return res.status(400).json({ error: "Kendi rolünüzü değiştiremezsiniz" });
    }

    user.role = role;
    await user.save();

    res.json({
      message: "Kullanıcı rolü güncellendi",
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Kullanıcıyı sil
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ error: "Kullanıcı bulunamadı" });
    }

    // Kendi hesabını silemez
    if (user.id === req.user.id) {
      return res.status(400).json({ error: "Kendi hesabınızı silemezsiniz" });
    }

    await user.destroy();

    res.json({ message: "Kullanıcı silindi" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Kullanıcı detayını getir
exports.getUserDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const CommunityMember = require("../models/CommunityMember");

    const user = await User.findByPk(id, {
      attributes: ["id", "username", "email", "role", "createdAt", "updatedAt"],
      include: [
        {
          model: Post,
          attributes: ["id", "title", "slug", "status", "createdAt", "viewsCount"],
          limit: 50,
          order: [["createdAt", "DESC"]],
        },
        {
          model: Community,
          through: {
            model: CommunityMember,
            attributes: ["role"],
          },
          attributes: ["id", "name", "slug", "description", "imageUrl"],
        },
      ],
    });

    if (!user) {
      return res.status(404).json({ error: "Kullanıcı bulunamadı" });
    }

    // İstatistikler
    const [postsCount, commentsCount, communitiesCount] = await Promise.all([
      Post.count({ where: { userId: id } }),
      Comment.count({ where: { userId: id } }),
      CommunityMember.count({ where: { userId: id } }),
    ]);

    res.json({
      user,
      stats: {
        postsCount,
        commentsCount,
        communitiesCount,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

