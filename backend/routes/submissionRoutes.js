const express = require("express");
const router = express.Router();
const submissionController = require("../controllers/submissionController");
const { protect } = require("../middleware/authMiddleware");
const { validateSubmission } = require("../validators/requestValidators");

router.post("/run", protect, validateSubmission, submissionController.runCode);
router.post("/submit", protect, validateSubmission, submissionController.submitCode);
router.get("/history", protect, submissionController.getSubmissionHistory);
router.get("/:id", protect, submissionController.getSubmissionById);

module.exports = router;
