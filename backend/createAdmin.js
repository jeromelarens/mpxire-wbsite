import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;

if (!email || !password) {
  console.error("Admin credentials not set in environment variables");
  process.exit(1);
}

const existing = await User.findOne({ email });
if (existing) {
  console.log("Admin already exists");
  process.exit();
}

const hashedPassword = await bcrypt.hash(password, 10);

await User.create({
  email,
  password: hashedPassword,
  role: "admin",
});

console.log("Admin user created");
process.exit();