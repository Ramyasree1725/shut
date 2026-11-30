require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const { ensureSeedData } = require("./seedData");

async function run() {
  try {
    await connectDB();
    const force = process.argv.includes("--force");
    const result = await ensureSeedData({ force });
    console.log(result.message);
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("Seed failed:", err);
    process.exit(1);
  }
}

run();
