const { Post, Community, Announcement, Album } = require("../models");
const { Op } = require("sequelize");

let sitemapCache = null;
let lastCacheTime = 0;
const CACHE_DURATION = 1000 * 60 * 30; // 30 minutes

exports.getSitemap = async (req, res) => {
    try {
        const now = Date.now();
        if (sitemapCache && (now - lastCacheTime < CACHE_DURATION)) {
            res.header('Content-Type', 'application/xml');
            return res.send(sitemapCache);
        }

        const baseUrl = process.env.BASE_URL || 'http://localhost:5173';

        // Fetch all public data concurrently
        const [posts, communities, announcements, albums] = await Promise.all([
            Post.findAll({
                attributes: ['slug', 'updatedAt'],
                order: [['updatedAt', 'DESC']],
                limit: 1000 // Reasonable limit
            }),
            Community.findAll({
                attributes: ['slug', 'updatedAt'],
                order: [['updatedAt', 'DESC']]
            }),
            Announcement.findAll({
                where: { status: 'published' },
                attributes: ['slug', 'updatedAt'],
                order: [['updatedAt', 'DESC']]
            }),
            Album.findAll({
                where: { isPublic: true },
                attributes: ['slug', 'updatedAt'],
                order: [['updatedAt', 'DESC']]
            })
        ]);

        let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <changefreq>always</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/communities</loc>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/gallery</loc>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`;
        xml += `
  <url>
    <loc>${baseUrl}/site-map</loc>
    <changefreq>weekly</changefreq>
    <priority>0.5</priority>
  </url>`;

        const addUrl = (path, date, priority = '0.5') => {
            xml += `
  <url>
    <loc>${baseUrl}${path}</loc>
    <lastmod>${new Date(date).toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
        };

        posts.forEach(p => addUrl(`/posts/${p.slug}`, p.updatedAt, '0.8'));
        communities.forEach(c => addUrl(`/communities/${c.slug}`, c.updatedAt, '0.7'));
        announcements.forEach(a => addUrl(`/announcements/${a.slug}`, a.updatedAt, '0.6'));
        albums.forEach(a => addUrl(`/gallery/${a.slug}`, a.updatedAt, '0.6'));

        xml += `
</urlset>`;

        sitemapCache = xml;
        lastCacheTime = now;

        res.header('Content-Type', 'application/xml');
        res.send(xml);

    } catch (err) {
        console.error("Sitemap generation error:", err);
        res.status(500).send("Error generating sitemap");
    }
};
