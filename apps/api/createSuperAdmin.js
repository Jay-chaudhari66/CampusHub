import mongoose from "mongoose";

import env from "./src/config/env.js";
import User from "./src/modules/users/models/user.model.js";

const resetSuperAdmin = async () => {
  try {
    await mongoose.connect(env.MONGODB_URI);

    console.log("MongoDB connected");

    const email = "admin@campushub.com";
    const password = "Admin@12345";

    const user = await User.findOne({ email }).select(
      "+password",
    );

    if (!user) {
      console.log(
        "❌ Super Admin account was not found.",
      );

      await mongoose.disconnect();
      return;
    }

    user.password = password;
    user.role = "super_admin";
    user.status = "active";
    user.isEmailVerified = true;

    await user.save();

    console.log(
      "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
    );
    console.log(
      "✅ Super Admin Password Reset Successfully",
    );
    console.log(
      `📧 Email    : ${email}`,
    );
    console.log(
      `🔑 Password : ${password}`,
    );
    console.log(
      "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
    );

    await mongoose.disconnect();
  } catch (error) {
    console.error(
      "❌ Failed to reset Super Admin",
    );
    console.error(error.message);

    await mongoose.disconnect();
    process.exit(1);
  }
};

resetSuperAdmin();