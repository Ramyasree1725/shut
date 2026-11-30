const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.use(protect);
router.get("/analytics", authorizeRoles("admin", "trainer"), adminController.getPlatformAnalytics);
router.get("/submissions", authorizeRoles("admin", "trainer"), adminController.getRecentSubmissionsAdmin);
router.get("/users", authorizeRoles("admin"), adminController.getAllUsers);
router.put("/trainers/:id/approve", authorizeRoles("admin"), adminController.approveTrainer);
router.put("/users/:id", authorizeRoles("admin"), adminController.updateUserRoleOrStatus);

module.exports = router;
