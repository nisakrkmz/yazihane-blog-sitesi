const crypto = require('crypto');

/**
 * Creates a URL-friendly slug from a string.
 * Transliterates Turkish characters and removes special chars.
 * @param {string} text - The text to slugify.
 * @returns {string} - The slug.
 */
const slugify = (text) => {
  if (!text) return '';

  const trMap = {
    'ç': 'c', 'Ç': 'c',
    'ð': 'g', 'Ð': 'g',
    'þ': 's', 'Þ': 's',
    'ü': 'u', 'Ü': 'u',
    'ý': 'i', 'Ý': 'i',
    'ö': 'o', 'Ö': 'o'
  };

  return text
    .split('')
    .map(char => trMap[char] || char)
    .join('')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '') // Remove non-word chars
    .replace(/[\s_-]+/g, '-')     // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, '');     // Remove leading/trailing hyphens
};

/**
 * Generates a unique slug for a model.
 * @param {Object} Model - The Sequelize model.
 * @param {string} title - The title to slugify.
 * @param {string} [oldSlug] - The current slug (if updating).
 * @returns {Promise<string>} - A unique slug.
 */
const generateUniqueSlug = async (Model, title, oldSlug = null) => {
  let slug = slugify(title);
  if (oldSlug && slug === oldSlug) return slug; // No change needed

  // Check if slug exists
  let exists = await Model.findOne({ where: { slug } });
  if (!exists) return slug;

  // If exists, append random suffix or increment
  // Simple approach: append -randomString
  // Better approach: increment count (requires regex query usually), keeping it simple for SQLite
  const uniqueSuffix = crypto.randomBytes(3).toString('hex');
  slug = `${slug}-${uniqueSuffix}`;

  // Double check (extremely rare collision)
  exists = await Model.findOne({ where: { slug } });
  if (exists) {
    return generateUniqueSlug(Model, title + " " + uniqueSuffix);
  }

  return slug;
};

module.exports = { slugify, generateUniqueSlug };
