const mongoose = require("mongoose");

const problemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    description: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: [
        "Basic Programming",
        "Arrays",
        "Strings",
        "Mathematics",
        "Data Structures",
        "Algorithms",
        "Trees",
        "Graphs",
        "Dynamic Programming",
        "SQL",
      ],
    },
    difficulty: {
      type: String,
      required: true,
      enum: ["Easy", "Medium", "Hard"],
      default: "Easy",
    },
    points: { type: Number, default: 100 },
    inputFormat: { type: String, default: "Standard input (stdin)" },
    outputFormat: { type: String, default: "Standard output (stdout)" },
    constraints: { type: [String], default: [] },
    examples: [
      {
        input: String,
        output: String,
        explanation: String,
      },
    ],
    hints: { type: [String], default: [] },
    tags: { type: [String], default: [] },
    starterCode: {
      python: { type: String, default: "# Write your Python 3 solution here\n" },
      javascript: { type: String, default: "// Write your JavaScript (Node.js) solution here\n" },
      cpp: { type: String, default: "#include <iostream>\nusing namespace std;\n\nint main() {\n    return 0;\n}\n" },
      java: { type: String, default: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        \n    }\n}\n" },
    },
    timeLimitMs: { type: Number, default: 2500 },
    memoryLimitKb: { type: Number, default: 262144 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    acceptedCount: { type: Number, default: 0 },
    submissionCount: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

problemSchema.pre("validate", function (next) {
  if (!this.slug && this.title) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }
  if (!this.points) {
    this.points = this.difficulty === "Hard" ? 300 : this.difficulty === "Medium" ? 200 : 100;
  }
  next();
});

module.exports = mongoose.model("Problem", problemSchema);
