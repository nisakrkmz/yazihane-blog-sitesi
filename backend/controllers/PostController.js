const Post = require("../models/Post");
const User = require("../models/User");
const PostLike = require("../models/PostLike");
const Comment = require("../models/Comment");
const { slugify } = require("../utils/slugify");
const { Sequelize } = require("sequelize");

// const fs = require('fs');

exports.createPost = async (req, res) => {
  try {
    const { title, content, coverImage, status = "draft" } = req.body;

    // DEBUG LOGGING - REMOVED

    // Kural: Normal kullanıcılar 'pending' veya 'draft' olarak oluşturabilir.
    let initialStatus = status;
    if (req.user.role === "user") {
      // User rolünde isen ve draft istediysen ver, yoksa pending (onay bekleyen) yap
      if (status !== 'draft') {
        initialStatus = "pending";
      }

    } else if (req.user.role === "admin" || req.user.role === "editor") {
      // Admin ve editor direkt published yapabilir
      if (status === "published" || !status || status === "draft") {
        initialStatus = "published";
        // Eğer özellikle draft veya pending istedilerse?
        if (status === 'draft') initialStatus = 'draft';
        if (status === 'pending') initialStatus = 'pending';
      }
    }

    const post = await Post.create({
      title,
      content,
      coverImage,
      slug: slugify(title),
      status: initialStatus,
      publishedAt: initialStatus === "published" ? new Date() : null,
      userId: req.user.id,
    });





    res.status(201).json(post);
  } catch (err) {
    // console.error('[createPost] Error:', err);
    res.status(500).json({ error: err.message });
  }
};

exports.getPosts = async (req, res) => {
  try {
    const { status, sortBy, userId } = req.query;
    const where = {};



    // ÖNCE userId kontrolü yap - eğer userId parametresi varsa ve kullanıcı kendi id'sini sorguluyorsa
    if (userId && req.user) {
      const requestedUserId = parseInt(userId, 10);
      const currentUserId = typeof req.user.id === 'string' ? parseInt(req.user.id, 10) : Number(req.user.id);



      if (requestedUserId === currentUserId && !isNaN(requestedUserId) && !isNaN(currentUserId)) {
        // Kullanıcı kendi yazılarını görüyor - TÜM STATUS'LERİ göster
        where.userId = currentUserId;
        // Status filtresi varsa uygula, yoksa tüm status'leri göster
        if (status) {
          where.status = status;
        }
        // Status filtresi yoksa where.status eklenmez, böylece tüm status'ler gelir

      } else {
        // Başka kullanıcının yazılarını sorguluyor veya eşleşme yok, sadece published göster
        where.status = "published";
        where.userId = requestedUserId;
        // console.log('[getPosts] Viewing other user posts or no match, where:', JSON.stringify(where));
      }
    } else if (!req.user) {
      // Login olmamış kullanıcı sadece published görebilir
      where.status = "published";

    } else {
      // userId parametresi YOK, genel liste görüntüleme
      if (req.user.role === "admin") {
        // Admin hepsini görür, filtre varsa uygula
        if (status) where.status = status;
        // Admin başka kullanıcının yazılarını da görebilir
        if (userId) where.userId = parseInt(userId, 10);
      } else if (req.user.role === "editor") {
        // Editor taslakları görmemeli (başkalarının), ama pending/rejected görmeli
        if (status) {
          where.status = status;
        } else {
          // Editor için default olarak pending, published ve rejected göster
          where.status = { [Sequelize.Op.in]: ["published", "pending", "rejected"] };
        }
        // console.log('[getPosts] Editor role, where:', JSON.stringify(where));
      } else {
        // Normal user sadece published görür (genel listede)
        // CHECKPOINT: Is this where it fails for "User's Own Posts" if they navigate to /me/posts but valid param isn't sent?
        // If frontend calls /posts without userId param, it falls here -> status=published only.
        where.status = "published";
      }
      // console.log('[getPosts] General list view, where:', JSON.stringify(where));
    }



    const order = [];
    if (sortBy === "popular") {
      order.push([Sequelize.literal("likesCount"), "DESC"]);
    } else if (sortBy === "trending") {
      order.push([
        Sequelize.literal("(likesCount + commentsCount)"),
        "DESC",
      ]);
    } else {
      order.push(["createdAt", "DESC"]);
    }

    const posts = await Post.findAll({
      where,
      include: [{ model: User, attributes: ["id", "username"] }],
      attributes: {
        include: [
          [
            Sequelize.literal(`(
              SELECT COUNT(*)
              FROM PostLikes AS PostLike
              WHERE PostLike.postId = Post.id
            )`),
            "likesCount",
          ],
          [
            Sequelize.literal(`(
              SELECT COUNT(*)
              FROM Comments AS Comment
              WHERE Comment.postId = Post.id
            )`),
            "commentsCount",
          ],
        ],
      },
      order,
    });



    res.json(posts);
  } catch (err) {

    res.status(500).json({ error: err.message });
  }
};

exports.getPostBySlug = async (req, res) => {
  try {
    // Paranoid: false gerekebilir mi? Silinenleri göstermek için? 
    // Hayır, silinenleri kimse görmemeli (admin hariç belki ama şu an slug ile erişimde gerek yok)

    let post = await Post.findOne({
      where: { slug: req.params.slug },
      include: [{ model: User, attributes: ["id", "username"] }],
      attributes: {
        include: [
          [
            Sequelize.literal(`(
              SELECT COUNT(*)
              FROM PostLikes AS PostLike
              WHERE PostLike.postId = Post.id
            )`),
            "likesCount",
          ],
          [
            Sequelize.literal(`(
              SELECT COUNT(*)
              FROM Comments AS Comment
              WHERE Comment.postId = Post.id
            )`),
            "commentsCount",
          ],
        ],
      },
    });

    if (!post) return res.status(404).json({ message: "Post bulunamadı" });

    // Erişim Kontrolü
    if (post.status !== "published") {
      const requestUserId = req.user ? Number(req.user.id) : null;
      const isOwner = requestUserId !== null && post.userId === requestUserId;
      const isAdmin = req.user && req.user.role === "admin";
      const isEditor = req.user && req.user.role === "editor";

      if (!isOwner && !isAdmin && !isEditor) {
        return res.status(403).json({ message: "Bu yazıya erişim yetkiniz yok" });
      }
    }

    // Görüntülenme artır
    if (post.status === "published") {
      post.viewsCount = (post.viewsCount || 0) + 1;
      await post.save();
    }

    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const { title, content, coverImage, status } = req.body;
    const post = await Post.findOne({ where: { slug: req.params.slug } });

    if (!post) return res.status(404).json({ message: "Post bulunamadı" });

    const isOwner = post.userId === Number(req.user.id);
    const isEditor = req.user.role === "editor";
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isEditor && !isAdmin) {
      return res.status(403).json({ message: "Bu yazıyı düzenleme yetkiniz yok" });
    }

    // Editör sadece status değiştirebilir (Yayından kaldırma/Onaylama)
    // Ama tam içerik düzenlemeli mi? Kullanıcı isteğine göre:
    // "Kullanıcı (Author) -> Düzenler. Yayın Editörü -> Yayından kaldırabilir. Admin -> Düzenlemez"
    // Bu durumda Editor sadece status alanını güncelleyebilmeli, title/content'i değil.

    if (isEditor && !isOwner && !isAdmin) {
      // Editör sadece durum güncelleyebilir
      if (status) {
        // Eğer yayınlanmışsa -> reject veya pending yapabilir (yayından kaldırma)
        post.status = status;
        if (status === "published" && post.status !== "published") {
          post.publishedAt = new Date();
        }
      }
      // Başka fieldları değiştirmesine izin verme (title, content...)
    } else if (isAdmin && !isOwner) {
      // Admin karışmaz (etik olarak), ama yetkisi var. Kodda bırakalım ama UI'da kısıtlayacağız.
      // İsterse her şeyi değiştirebilir.
      if (title) post.title = title;
      if (content) post.content = content;
      if (coverImage !== undefined) post.coverImage = coverImage;
      if (status) post.status = status;
    } else {
      // Post Sahibi (Owner)
      if (title) post.title = title;
      if (content) post.content = content;
      if (coverImage !== undefined) post.coverImage = coverImage;

      // Sahibi published yapamaz, pending yapabilir.
      if (status) {
        if (status === "published" && req.user.role !== "admin") {
          post.status = "pending"; // Yayına almaya çalışırsa onaya düşer
        } else {
          post.status = status;
        }
      }

      // Eğer içerik değiştiyse ve zaten yayındaysa, tekrar onaya düşmeli mi?
      // Genelde evet -> "pending"
      if ((title || content) && post.status === "published" && req.user.role === "user") {
        post.status = "pending";
      }
    }

    // Slug güncelleme
    if (title && (isOwner || isAdmin)) {
      post.slug = slugify(post.title);
    }

    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findOne({ where: { slug: req.params.slug } });

    if (!post) return res.status(404).json({ message: "Post bulunamadı" });

    const isOwner = post.userId === Number(req.user.id);
    const isAdmin = req.user.role === "admin";
    const isEditor = req.user.role === "editor";

    if (isAdmin) {
      // Admin: Tamamen silebilir (Soft delete already active in model)
      // Eğer hard delete istenirse force: true eklenir. 
      // Kullanıcı isteği: "Yazıyı tamamen kaldırabilir" -> Soft delete is usually enough but allows hiding.
      await post.destroy();
      return res.json({ message: "Post sistemden kaldırıldı (Admin)" });
    }

    if (isOwner) {
      // Kullanıcı kendi yazısını silebilir (Soft delete)
      await post.destroy();
      return res.json({ message: "Post silindi" });
    }

    if (isEditor) {
      // Editör: Silemez, sadece yayından kaldırır (Publication'dan çıkarır)
      post.status = "rejected"; // veya "draft"
      await post.save();
      return res.json({ message: "Post yayından kaldırıldı (Editör)" });
    }

    return res.status(403).json({ message: "Yetkiniz yok" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.uploadCoverImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Görsel yüklemek zorunlu" });
    }
    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({ imageUrl });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
