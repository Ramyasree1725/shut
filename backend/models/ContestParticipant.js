const mongoose = require("mongoose");

const contestParticipantSchema = new mongoose.Schema(
  {
    contestId: { type: mongoose.Schema.Types.ObjectId, ref: "Contest", required: true, index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    score: { type: Number, default: 0 },
    solvedProblemIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Problem" }],
    penaltyMinutes: { type: Number, default: 0 },
    registeredAt: { type: Date, default: Date.now },
    lastSubmissionAt: { type: Date, default: null },
  },
  { timestamps: true }
);

contestParticipantSchema.index({ contestId: 1, userId: 1 }, { unique: true });

module.exports = mongoose.model("ContestParticipant", contestParticipantSchema);
