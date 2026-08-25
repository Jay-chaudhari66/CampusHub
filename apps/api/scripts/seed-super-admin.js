/**
 * Super Admin Seed Script
 *
 * Usage:
 *   node scripts/seed-super-admin.js
 *
 * Creates a super_admin user for development/testing.
 * The user is created with isEmailVerified: true so they can log in immediately.
 * If the email already exists, the script skips creation.
 */

import mongoose from "mongoose";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: resolve(__dirname, "../.env") });

import User from "../src/modules/users/models/user.model.js";

const SUPER_ADMIN = {
  fullName: "Super Admin",
  email: "admin@campushub.com",
  password: "Admin@1234",
  role: "super_admin",
  isEmailVerified: true,
};

async function seedSuperAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    const existing = await User.findOne({ email: SUPER_ADMIN.email });

    if (existing) {
      console.log(`⚠️  Super admin already exists: ${SUPER_ADMIN.email}`);
      console.log(`   Role: ${existing.role}`);
    } else {
      const user = await User.create(SUPER_ADMIN);

      console.log("✅ Super admin created successfully");
      console.log(`   Email:    ${user.email}`);
      console.log(`   Password: ${SUPER_ADMIN.password}`);
      console.log(`   Role:     ${user.role}`);
    }
  } catch (error) {
    console.error("❌ Seed failed:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  }
}

seedSuperAdmin();
