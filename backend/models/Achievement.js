const mongoose = require("mongoose");

const achievementSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String, default: "🥉" },
    tier: {
      type: String,
      enum: ["Bronze", "Silver", "Gold", "Diamond"],
      default: "Bronze",
    },
    xpReward: { type: Number, default: 50 },
    requirementType: {
      type: String,
      enum: ["solved_count", "streak", "contest_join", "points", "first_ac"],
      required: true,
    },
    requirementValue: { type: Number, default: 1 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Achievement", achievementSchema);
