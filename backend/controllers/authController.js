const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const User = require("../models/User");

function signToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET || "codearena-dev-jwt-secret-key-2026", {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
}

function sanitizeUser(user) {
  return {
    id: user._id,
    _id: user._id,
    name: user.name,
    username: user.username,
    email: user.email,
    role: user.role,
    trainerStatus: user.trainerStatus,
    avatarUrl: user.avatarUrl,
    bio: user.bio,
    skills: user.skills,
    preferredLanguage: user.preferredLanguage,
    points: user.points,
    xp: user.xp,
    tier: user.tier,
    streak: user.streak,
    longestStreak: user.longestStreak,
    solvedProblems: user.solvedProblems,
    weeklyPoints: user.weeklyPoints,
    monthlyPoints: user.monthlyPoints,
    badges: user.badges,
    isActive: user.isActive,
    createdAt: user.createdAt,
  };
}

exports.register = async (req, res, next) => {
  try {
    const { name, username, email, password, requestedRole } = req.body;
    if (!name || !username || !email || !password) {
      return res.status(400).json({ message: "Name, username, email, and password are required." });
    }

    const exists = await User.findOne({
      $or: [{ email: email.toLowerCase() }, { username: username.toLowerCase() }],
    });
    if (exists) {
      return res.status(409).json({ message: "Email or username is already registered." });
    }

    const wantsTrainer = requestedRole === "trainer";
    const user = await User.create({
      name: name.trim(),
      username: username.trim().toLowerCase(),
      email: email.trim().toLowerCase(),
      password,
      role: "student", // Trainers must be approved by an Admin
      trainerStatus: wantsTrainer ? "pending" : "none",
    });

    const token = signToken(user._id);
    return res.status(201).json({
      token,
      user: sanitizeUser(user),
      message: wantsTrainer
        ? "Account created! Your Trainer access request is pending Admin approval."
        : "Welcome to CodeArena!",
    });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid email or password." });
    }
    if (!user.isActive) {
      return res.status(403).json({ message: "Your account has been suspended by an administrator." });
    }

    const token = signToken(user._id);
    return res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    next(err);
  }
};

exports.logout = async (_req, res) => {
  return res.json({ message: "Logged out successfully." });
};

exports.getMe = async (req, res) => {
  return res.json({ user: sanitizeUser(req.user) });
};

exports.forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required." });
    }
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.json({ message: "If an account exists for that email, a reset code has been generated." });
    }

    const code = crypto.randomInt(100000, 999999).toString();
    user.resetCode = code;
    user.resetCodeExpires = new Date(Date.now() + 15 * 60 * 1000);
    await user.save();

    return res.json({
      message: "Password reset code generated (valid for 15 minutes).",
      demoResetCode: code,
    });
  } catch (err) {
    next(err);
  }
};

exports.resetPassword = async (req, res, next) => {
  try {
    const { email, code, newPassword } = req.body;
    if (!email || !code || !newPassword || newPassword.length < 6) {
      return res.status(400).json({ message: "Email, reset code, and a 6+ character password are required." });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
      resetCode: code,
      resetCodeExpires: { $gt: new Date() },
    }).select("+resetCode +resetCodeExpires +password");

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired reset code." });
    }

    user.password = newPassword;
    user.resetCode = undefined;
    user.resetCodeExpires = undefined;
    await user.save();

    return res.json({ message: "Password updated successfully. You can now sign in." });
  } catch (err) {
    next(err);
  }
};

exports.sanitizeUser = sanitizeUser;
