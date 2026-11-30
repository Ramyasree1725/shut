const mongoose = require("mongoose");

const testCaseSchema = new mongoose.Schema(
  {
    problemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Problem",
      required: true,
      index: true,
    },
    input: { type: String, default: "" },
    expectedOutput: { type: String, required: true },
    isSample: { type: Boolean, default: false },
    explanation: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("TestCase", testCaseSchema);
