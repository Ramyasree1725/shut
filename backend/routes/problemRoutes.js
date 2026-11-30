const express = require("express");
const router = express.Router();
const problemController = require("../controllers/problemController");
const { protect, optionalProtect, authorizeRoles } = require("../middleware/authMiddleware");
const { validateProblem } = require("../validators/requestValidators");

router.get("/", optionalProtect, problemController.getProblems);
router.post("/practice-sets", protect, authorizeRoles("trainer", "admin"), problemController.createPracticeSet);
router.get("/:id", optionalProtect, problemController.getProblemById);
router.post("/", protect, authorizeRoles("trainer", "admin"), validateProblem, problemController.createProblem);
router.put("/:id", protect, authorizeRoles("trainer", "admin"), problemController.updateProblem);
router.delete("/:id", protect, authorizeRoles("trainer", "admin"), problemController.deleteProblem);

module.exports = router;
