const Album = require("../models/Album");
const GalleryImage = require("../models/GalleryImage");
const { generateUniqueSlug } = require("../utils/slugify");

// List all public albums
exports.listPublic = async (req, res) => {
    try {
        const albums = await Album.findAll({
            where: { isPublic: true },
            include: [{
                model: GalleryImage,
                limit: 1, // Fetch cover image or first image
                attributes: ['imageUrl']
            }],
            order: [["createdAt", "DESC"]],
        });
        res.json(albums);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// List all albums (Admin/Editor)
exports.listAll = async (req, res) => {
    try {
        const albums = await Album.findAll({
            order: [["createdAt", "DESC"]],
        });
        res.json(albums);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get single album by slug (with images)
exports.getBySlug = async (req, res) => {
    try {
        const { slug } = req.params;
        const album = await Album.findOne({
            where: { slug },
            include: [{ model: GalleryImage }]
        });

        if (!album) {
            return res.status(404).json({ message: "Albüm bulunamadı" });
        }

        // Privacy check
        if (!album.isPublic && (!req.user || (req.user.role !== 'admin' && req.user.role !== 'editor'))) {
            return res.status(403).json({ message: "Bu albümü görüntüleme yetkiniz yok" });
        }

        res.json(album);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Create Album (Admin/Editor)
exports.create = async (req, res) => {
    try {
        const { title, description, isPublic = true } = req.body;

        if (!title) {
            return res.status(400).json({ message: "Albüm başlığı zorunludur" });
        }

        const slug = await generateUniqueSlug(Album, title);

        const album = await Album.create({
            title,
            slug,
            description,
            isPublic: isPublic === 'true' || isPublic === true,
            createdById: req.user.id
        });

        res.status(201).json(album);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update Album
exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, isPublic } = req.body;

        const album = await Album.findByPk(id);
        if (!album) return res.status(404).json({ message: "Album not found" });

        const updateData = {};
        if (title) updateData.title = title;
        if (description) updateData.description = description;
        if (isPublic !== undefined) updateData.isPublic = isPublic;

        await album.update(updateData);
        res.json(album);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// Delete Album
exports.delete = async (req, res) => {
    try {
        const album = await Album.findByPk(req.params.id);
        if (!album) return res.status(404).json({ message: "Albüm bulunamadı" });

        await album.destroy();
        res.json({ message: "Albüm silindi" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
