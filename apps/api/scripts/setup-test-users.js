import mongoose from "mongoose";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import User from "../src/modules/users/models/user.model.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: resolve(__dirname, "../.env") });

async function setupTestUsers() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB for testing");

    await User.deleteMany({ email: { $in: ['student@test.com', 'faculty@test.com'] } });

    const student = await User.create({
      fullName: "Test Student",
      email: "student@test.com",
      password: "Password123",
      role: "student",
      isEmailVerified: true
    });

    const faculty = await User.create({
      fullName: "Test Faculty",
      email: "faculty@test.com",
      password: "Password123",
      role: "faculty",
      isEmailVerified: true
    });

    console.log("Test users created");
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.disconnect();
  }
}

setupTestUsers();
