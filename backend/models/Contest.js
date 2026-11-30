const mongoose = require("mongoose");

const contestSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    description: { type: String, required: true },
    type: {
      type: String,
      enum: ["Daily Challenge", "Weekly Contest", "Special Contest"],
      default: "Weekly Contest",
    },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    durationMinutes: { type: Number, default: 90 },
    rules: {
      type: [String],
      default: [
        "All submissions are evaluated automatically against hidden test cases.",
        "Plagiarism or external unauthorized assistance results in disqualification.",
        "Tie-breaking is determined by earliest cumulative solve time.",
      ],
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    isPublished: { type: Boolean, default: true },
    certificateEnabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

contestSchema.pre("validate", function (next) {
  if (!this.slug && this.title) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }
  next();
});

module.exports = mongoose.model("Contest", contestSchema);
