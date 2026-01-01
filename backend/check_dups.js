const { Sequelize } = require('sequelize');
const sequelize = require('./config/database');
const GalleryImage = require('./models/GalleryImage');

async function check() {
    try {
        const images = await GalleryImage.findAll();
        console.log('Total images:', images.length);
        const titles = images.map(i => i.title);
        console.log('Titles:', titles);

        // Check for identical image URLs
        const urls = images.map(i => i.imageUrl);
        const uniqueUrls = new Set(urls);
        if (uniqueUrls.size !== urls.length) {
            console.log('Duplicate URLs found!');
        } else {
            console.log('No duplicate URLs in DB.');
        }

    } catch (err) {
        console.error(err);
    }
}

check();
