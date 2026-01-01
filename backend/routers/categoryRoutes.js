const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/CategoryController');
const auth = require('../middleware/Auth');
const authorizeRoles = require('../middleware/authorizeRoles');

// Public routes
router.get("/", categoryController.getCategories);
router.get("/:slug", categoryController.getCategory);
router.get("/:slug/posts", categoryController.getPostsByCategory);

// Protected routes (admin/editor only)
router.post("/", auth, authorizeRoles("admin", "editor"), categoryController.createCategory);
router.put("/:slug", auth, authorizeRoles("admin", "editor"), categoryController.updateCategory);
router.delete("/:slug", auth, authorizeRoles("admin", "editor"), categoryController.deleteCategory);

module.exports = router;
