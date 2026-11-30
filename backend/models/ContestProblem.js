const mongoose = require("mongoose");

const contestProblemSchema = new mongoose.Schema(
  {
    contestId: { type: mongoose.Schema.Types.ObjectId, ref: "Contest", required: true, index: true },
    problemId: { type: mongoose.Schema.Types.ObjectId, ref: "Problem", required: true },
    order: { type: Number, default: 1 },
    maxPoints: { type: Number, default: 100 },
  },
  { timestamps: true }
);

contestProblemSchema.index({ contestId: 1, problemId: 1 }, { unique: true });

module.exports = mongoose.model("ContestProblem", contestProblemSchema);
