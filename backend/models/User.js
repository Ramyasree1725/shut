const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      minlength: 3,
      maxlength: 30,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: { type: String, required: true, minlength: 6, select: false },
    role: {
      type: String,
      enum: ["student", "trainer", "admin"],
      default: "student",
    },
    trainerStatus: {
      type: String,
      enum: ["none", "pending", "approved", "rejected"],
      default: "none",
    },
    avatarUrl: { type: String, default: "" },
    bio: { type: String, default: "Competitive programmer & problem solver on CodeArena.", maxlength: 400 },
    skills: { type: [String], default: ["Python 3", "JavaScript", "Data Structures"] },
    preferredLanguage: {
      type: String,
      enum: ["python", "javascript", "cpp", "java"],
      default: "python",
    },
    points: { type: Number, default: 0, index: true },
    xp: { type: Number, default: 0 },
    tier: {
      type: String,
      enum: ["Bronze", "Silver", "Gold", "Diamond"],
      default: "Bronze",
    },
    streak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    lastSolvedDate: { type: Date, default: null },
    solvedProblems: [{ type: mongoose.Schema.Types.ObjectId, ref: "Problem" }],
    weeklyPoints: { type: Number, default: 0 },
    monthlyPoints: { type: Number, default: 0 },
    badges: [
      {
        achievementId: { type: mongoose.Schema.Types.ObjectId, ref: "Achievement" },
        key: String,
        title: String,
        tier: String,
        icon: String,
        unlockedAt: { type: Date, default: Date.now },
      },
    ],
    isActive: { type: Boolean, default: true },
    resetCode: { type: String, select: false },
    resetCodeExpires: { type: Date, select: false },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.recalculateTier = function () {
  if (this.xp >= 3000) this.tier = "Diamond";
  else if (this.xp >= 1500) this.tier = "Gold";
  else if (this.xp >= 500) this.tier = "Silver";
  else this.tier = "Bronze";
};

module.exports = mongoose.model("User", userSchema);
