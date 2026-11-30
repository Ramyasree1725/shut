const express = require("express");
const router = express.Router();
const communityController = require("../controllers/communityController");

router.get("/", (req, res, next) => {
  req.params.period = "global";
  return communityController.getLeaderboard(req, res, next);
});
router.get("/weekly", (req, res, next) => {
  req.params.period = "weekly";
  return communityController.getLeaderboard(req, res, next);
});
router.get("/monthly", (req, res, next) => {
  req.params.period = "monthly";
  return communityController.getLeaderboard(req, res, next);
});

module.exports = router;
