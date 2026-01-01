const { Community, CommunityMember, User } = require("../models");
const { slugify } = require("../utils/slugify");
const fs = require('fs');
const path = require('path');
const { Sequelize, Op } = require("sequelize");

// Public: Get all approved communities
exports.getAllCommunities = async (req, res) => {
    try {
        const communities = await Community.findAll({
            where: { status: 'approved' },
            attributes: {
                include: [
                    [
                        Sequelize.literal(`(
                            SELECT COUNT(*)
                            FROM CommunityMembers AS CommunityMember
                            WHERE CommunityMember.communityId = Community.id
                        )`),
                        "membersCount",
                    ],
                ],
            },
        });
        res.json(communities);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Admin: Get communities by status (pending, approved, rejected)
exports.getCommunitiesByStatus = async (req, res) => {
    try {
        const { status } = req.query;
        const where = {};
        if (status && ['pending', 'approved', 'rejected'].includes(status)) {
            where.status = status;
        }

        const communities = await Community.findAll({
            where,
            include: [{ model: User, as: 'creator', attributes: ['id', 'username'] }]
        });
        res.json(communities);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// User: Request to create a new community
exports.requestCommunity = async (req, res) => {

    try {
        const { name, description } = req.body;
        const creatorId = req.user.id;

        let imageUrl = null;
        if (req.file) {
            imageUrl = `/uploads/${req.file.filename}`;
        }

        const newCommunity = await Community.create({
            name,
            slug: slugify(name),
            description,
            imageUrl,
            creatorId,
            status: 'pending' // Default status
        });

        res.status(201).json({ message: "Topluluk oluşturma talebiniz alındı.", community: newCommunity });
    } catch (err) {
        if (err.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({ error: 'Bu isimde bir topluluk zaten mevcut.' });
        }
        res.status(500).json({ error: err.message });
    }
};

// Admin: Approve a community request
exports.approveCommunity = async (req, res) => {
    try {
        const { id } = req.params;
        const community = await Community.findByPk(id);

        if (!community) {
            return res.status(404).json({ message: "Topluluk bulunamadı" });
        }

        if (community.status !== 'pending') {
            return res.status(400).json({ message: "Sadece beklemedeki topluluklar onaylanabilir." });
        }

        community.status = 'approved';
        await community.save();

        // Automatically make the creator an admin of the community
        await CommunityMember.create({
            communityId: community.id,
            userId: community.creatorId,
            role: "admin",
        });

        res.json({ message: "Topluluk onaylandı.", community });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Admin: Reject a community request
exports.rejectCommunity = async (req, res) => {
    try {
        const { id } = req.params;
        const community = await Community.findByPk(id);

        if (!community) {
            return res.status(404).json({ message: "Topluluk bulunamadı" });
        }

        if (community.status !== 'pending') {
            return res.status(400).json({ message: "Sadece beklemedeki topluluklar reddedilebilir." });
        }

        community.status = 'rejected';
        await community.save();

        res.json({ message: "Topluluk reddedildi.", community });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.deleteCommunity = async (req, res) => {
    try {
        const { id } = req.params;
        const community = await Community.findByPk(id);

        if (!community) {
            return res.status(404).json({ message: "Topluluk bulunamadı" });
        }

        if (community.imageUrl) {
            const filename = community.imageUrl.split('/uploads/')[1];
            if (filename) {
                const filePath = path.join(__dirname, '..', 'uploads', filename);
                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                }
            }
        }

        await community.destroy();
        res.json({ message: "Topluluk kalıcı olarak silindi" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Join an approved community
exports.joinCommunity = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const community = await Community.findOne({ where: { id, status: 'approved' } });
        if (!community) {
            return res.status(404).json({ error: "Onaylanmış böyle bir topluluk bulunamadı." });
        }

        const existingMember = await CommunityMember.findOne({
            where: { communityId: id, userId },
        });

        if (existingMember) {
            return res.status(400).json({ error: "Zaten bu topluluğun üyesisiniz" });
        }

        await CommunityMember.create({
            communityId: id,
            userId,
            role: "member",
        });

        res.json({ message: "Topluluğa katıldınız" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Leave a community
exports.leaveCommunity = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const member = await CommunityMember.findOne({
            where: { communityId: id, userId },
        });

        if (!member) {
            return res.status(400).json({ error: "Bu topluluğun üyesi değilsiniz" });
        }

        if (member.role === "admin") {
            const adminCount = await CommunityMember.count({
                where: { communityId: id, role: "admin" },
            });
            if (adminCount === 1) {
                return res.status(400).json({ error: "Topluluğun tek admin'i olduğunuz için ayrılamazsınız. Önce başka bir üyeyi admin yapın." });
            }
        }

        await member.destroy();
        res.json({ message: "Topluluktan ayrıldınız" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get members of a community
exports.getCommunityMembers = async (req, res) => {
    try {
        const { id } = req.params;
        const members = await CommunityMember.findAll({
            where: { communityId: id },
            include: [{ model: User, attributes: ["id", "username", "email"] }],
            order: [["createdAt", "ASC"]],
        });
        res.json(members);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get user's membership status for a community
exports.getCommunityStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user?.id;

        const community = await Community.findByPk(id);
        if (!community) {
            return res.status(404).json({ error: "Topluluk bulunamadı" });
        }

        let isMember = false;
        let memberRole = null;
        if (userId) {
            const member = await CommunityMember.findOne({
                where: { communityId: id, userId },
            });
            if (member) {
                isMember = true;
                memberRole = member.role;
            }
        }

        const membersCount = await CommunityMember.count({
            where: { communityId: id },
        });

        res.json({
            isMember,
            memberRole,
            membersCount,
            communityStatus: community.status
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};