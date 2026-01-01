const express = require("express");
const router = express.Router();
const communityController = require("../controllers/CommunityController");
const uploadImage = require("../middleware/uploadImage");
const auth = require("../middleware/Auth");
const authorizeRoles = require("../middleware/authorizeRoles");

// --- Public Routes ---
// Get all approved communities
router.get("/", communityController.getAllCommunities);
// Get details for a specific community (e.g., membership status)
router.get("/:id/status", auth, communityController.getCommunityStatus);
// Get members of a community
router.get("/:id/members", communityController.getCommunityMembers);

// --- User Routes ---
// Request to create a new community
// User: Request to create a new community
router.post("/request", auth, authorizeRoles("user", "admin", "editor"), uploadImage.single("image"), communityController.requestCommunity);
// Join a community
router.post("/:id/join", auth, authorizeRoles("user", "editor", "admin"), communityController.joinCommunity);
// Leave a community
router.post("/:id/leave", auth, authorizeRoles("user", "editor", "admin"), communityController.leaveCommunity);

// --- Admin Routes ---
// Get all communities by status (pending, approved, rejected)
router.get("/admin/all", auth, authorizeRoles("admin", "editor"), communityController.getCommunitiesByStatus);
// Approve a community request
router.put("/:id/approve", auth, authorizeRoles("admin", "editor"), communityController.approveCommunity);
// Reject a community request
router.put("/:id/reject", auth, authorizeRoles("admin", "editor"), communityController.rejectCommunity);
// Delete a community
router.delete("/:id", auth, authorizeRoles("admin", "editor"), communityController.deleteCommunity);

module.exports = router;