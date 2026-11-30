const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    problemId: { type: mongoose.Schema.Types.ObjectId, ref: "Problem", required: true, index: true },
    contestId: { type: mongoose.Schema.Types.ObjectId, ref: "Contest", default: null },
    language: {
      type: String,
      enum: ["python", "javascript", "cpp", "java"],
      required: true,
    },
    sourceCode: { type: String, required: true },
    status: {
      type: String,
      enum: [
        "Accepted",
        "Wrong Answer",
        "Time Limit Exceeded",
        "Runtime Error",
        "Compilation Error",
        "Output Limit Exceeded",
      ],
      required: true,
    },
    passedCount: { type: Number, default: 0 },
    totalCount: { type: Number, default: 0 },
    executionTimeMs: { type: Number, default: 0 },
    memoryKb: { type: Number, default: 0 },
    compileOutput: { type: String, default: "" },
    results: [
      {
        index: Number,
        status: String,
        passed: Boolean,
        executionTimeMs: Number,
        isSample: Boolean,
      },
    ],
    pointsAwarded: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Submission", submissionSchema);
