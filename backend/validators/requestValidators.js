const ALLOWED_LANGUAGES = ["python", "javascript", "cpp", "java"];
const ALLOWED_DIFFICULTIES = ["Easy", "Medium", "Hard"];
const ALLOWED_CATEGORIES = [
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
];

function validateRegister(req, res, next) {
  const { name, username, email, password } = req.body || {};
  if (!name || String(name).trim().length < 2) {
    return res.status(400).json({ message: "Name must be at least 2 characters." });
  }
  if (!username || !/^[a-zA-Z0-9_]{3,30}$/.test(String(username).trim())) {
    return res
      .status(400)
      .json({ message: "Username must be 3-30 characters (letters, numbers, underscores)." });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    return res.status(400).json({ message: "Please provide a valid email address." });
  }
  if (!password || String(password).length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters." });
  }
  next();
}

function validateSubmission(req, res, next) {
  const { problemId, language, sourceCode } = req.body || {};
  if (!problemId) {
    return res.status(400).json({ message: "problemId is required." });
  }
  if (!ALLOWED_LANGUAGES.includes(language)) {
    return res
      .status(400)
      .json({ message: `Language must be one of: ${ALLOWED_LANGUAGES.join(", ")}` });
  }
  if (typeof sourceCode !== "string" || !sourceCode.trim()) {
    return res.status(400).json({ message: "Source code cannot be empty." });
  }
  if (sourceCode.length > 65536) {
    return res.status(400).json({ message: "Source code exceeds 64 KB limit." });
  }
  next();
}

function validateProblem(req, res, next) {
  const { title, description, category, difficulty } = req.body || {};
  if (!title || String(title).trim().length < 3) {
    return res.status(400).json({ message: "Problem title must be at least 3 characters." });
  }
  if (!description || String(description).trim().length < 10) {
    return res.status(400).json({ message: "Problem description must be at least 10 characters." });
  }
  if (!ALLOWED_CATEGORIES.includes(category)) {
    return res.status(400).json({ message: "Invalid problem category." });
  }
  if (!ALLOWED_DIFFICULTIES.includes(difficulty)) {
    return res.status(400).json({ message: "Difficulty must be Easy, Medium, or Hard." });
  }
  next();
}

function validateContest(req, res, next) {
  const { title, description, startTime, endTime } = req.body || {};
  if (!title || !description || !startTime || !endTime) {
    return res
      .status(400)
      .json({ message: "Title, description, startTime, and endTime are required." });
  }
  if (new Date(endTime) <= new Date(startTime)) {
    return res.status(400).json({ message: "Contest endTime must be after startTime." });
  }
  next();
}

module.exports = {
  validateRegister,
  validateSubmission,
  validateProblem,
  validateContest,
};
