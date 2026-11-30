const express = require("express");
const router = express.Router();
const contestController = require("../controllers/contestController");
const { protect, optionalProtect, authorizeRoles } = require("../middleware/authMiddleware");
const { validateContest } = require("../validators/requestValidators");

router.get("/", optionalProtect, contestController.getContests);
router.post("/", protect, authorizeRoles("trainer", "admin"), validateContest, contestController.createContest);
router.get("/:id", optionalProtect, contestController.getContestById);
router.post("/:id/register", protect, contestController.registerForContest);
router.get("/:id/leaderboard", contestController.getContestLeaderboard);

module.exports = router;
