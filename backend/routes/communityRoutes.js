const express = require("express");
const router = express.Router();
const communityController = require("../controllers/communityController");
const { protect } = require("../middleware/authMiddleware");

// User Dashboard & Profile
router.get("/users/dashboard", protect, communityController.getDashboard);
router.put("/users/profile", protect, communityController.updateProfile);
router.get("/users/achievements", protect, communityController.getAchievements);

// AI Code Mentor
router.post("/mentor/analyze", protect, communityController.analyzeWithMentor);
router.post("/mentor/generate-practice", protect, communityController.generateMentorPractice);

// Discussions
router.get("/discussions", communityController.getDiscussions);
router.post("/discussions", protect, communityController.createDiscussion);
router.post("/discussions/:id/upvote", protect, communityController.toggleUpvote);
router.post("/discussions/:id/reply", protect, communityController.addReply);

// Notifications
router.get("/notifications", protect, communityController.getNotifications);
router.put("/notifications/read-all", protect, communityController.markAllNotificationsRead);
router.put("/notifications/:id/read", protect, communityController.markNotificationRead);

module.exports = router;
