const mongoose = require("mongoose");

const practiceSetSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    level: { type: String, enum: ["Beginner", "Intermediate", "Advanced"], default: "Beginner" },
    category: { type: String, default: "Interview Prep" },
    problemIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Problem" }],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    isFeatured: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PracticeSet", practiceSetSchema);
