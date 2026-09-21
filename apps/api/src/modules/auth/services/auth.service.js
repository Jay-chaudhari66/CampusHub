import User from "../../users/models/user.model.js";
import sanitizeUser from "../../../common/utils/sanitizeUser.js";
import ApiError from "../../../common/errors/ApiError.js";
import authRepository from "../repositories/auth.repository.js";

import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt.js";

import {
  generateEmailVerificationToken,
  hashEmailVerificationToken,
} from "../utils/emailVerification.js";

import { sendMail } from "../../../config/mail.js";

class AuthService {
  async sendVerificationEmail(user, token) {
    const verificationUrl =
      `${process.env.CLIENT_URL}/verify-email/${token}`;

    await sendMail({
      to: user.email,
      subject:
        "Verify your CampusHub email address",

      text: `
Welcome to CampusHub!

Hi ${user.fullName},

Please verify your email address by opening this link:

${verificationUrl}

This verification link will expire in 24 hours.

If you did not create a CampusHub account, you can safely ignore this email.
      `.trim(),

      html: `
        <div
          style="
            font-family: Arial, sans-serif;
            max-width: 600px;
            margin: 0 auto;
            padding: 32px;
            color: #18181b;
          "
        >
          <div style="margin-bottom: 24px;">
            <h1 style="margin: 0; color: #4f46e5;">
              Welcome to CampusHub
            </h1>
          </div>

          <p style="font-size: 16px; line-height: 1.6;">
            Hi ${user.fullName},
          </p>

          <p style="font-size: 16px; line-height: 1.6;">
            Thanks for creating your CampusHub account.
            Please verify your email address to continue.
          </p>

          <div style="margin: 32px 0;">
            <a
              href="${verificationUrl}"
              style="
                display: inline-block;
                padding: 14px 22px;
                background: #4f46e5;
                color: #ffffff;
                text-decoration: none;
                border-radius: 10px;
                font-weight: 600;
              "
            >
              Verify Email Address
            </a>
          </div>

          <p
            style="
              font-size: 14px;
              line-height: 1.6;
              color: #71717a;
            "
          >
            This verification link will expire in 24 hours.
          </p>

          <p
            style="
              font-size: 14px;
              line-height: 1.6;
              color: #71717a;
            "
          >
            If you did not create a CampusHub account,
            you can safely ignore this email.
          </p>
        </div>
      `,
    });
  }

  async register(userData) {
    // Check existing email
    const existingUser = await User.findOne({
      email: userData.email,
    });

    if (existingUser) {
      throw new ApiError(
        409,
        "Email already exists",
      );
    }

    // Prepare academic data
    const academic = {
      university: userData.academic?.university || "",
      college: userData.academic?.college || "",
      department: userData.academic?.department || "",
    };

    // Student-specific academic fields
    if (userData.role === "student") {
      academic.degree = userData.academic?.degree || "";
      academic.semester = userData.academic?.semester || null;
    }

    // Create only allowed registration data
    const registrationData = {
      fullName: userData.fullName,
      email: userData.email,
      password: userData.password,
      role: userData.role || "student",
      academic,
    };

    // Create user
    const user = await User.create(registrationData);

    // Generate email verification token
    const {
      token,
      hashedToken,
      expiresAt,
    } = generateEmailVerificationToken();

    user.emailVerificationToken =
      hashedToken;

    user.emailVerificationExpiresAt =
      expiresAt;

    await user.save({
      validateBeforeSave: false,
    });

    // Send verification email
    // Registration should not fail if email sending fails
    try {
      await this.sendVerificationEmail(
        user,
        token,
      );
    } catch (emailError) {
      console.error(
        "Failed to send verification email:",
        emailError.message,
      );
    }

    // JWT payload
    const payload = {
      id: user._id,
      email: user.email,
      role: user.role,
    };

    // Generate tokens
    const accessToken =
      generateAccessToken(payload);

    const refreshToken =
      generateRefreshToken(payload);

    return {
      user: sanitizeUser(user),
      accessToken,
      refreshToken,
    };
  }

  async login({ email, password }) {
    const user =
      await authRepository.findUserByEmailWithPassword(
        email,
      );

    // Check credentials
    if (
      !user ||
      !(await user.comparePassword(password))
    ) {
      throw new ApiError(
        401,
        "Invalid email or password",
      );
    }

    // Email verification is required
    if (!user.isEmailVerified) {
      throw new ApiError(
        403,
        "Please verify your email address before logging in",
      );
    }

    // JWT payload
    const payload = {
      id: user._id,
      email: user.email,
      role: user.role,
    };

    return {
      user: sanitizeUser(user),
      accessToken:
        generateAccessToken(payload),
      refreshToken:
        generateRefreshToken(payload),
    };
  }

  async refreshAccessToken(refreshToken) {
    if (!refreshToken) {
      throw new ApiError(
        401,
        "Refresh token is required",
      );
    }

    let decoded;

    try {
      decoded =
        verifyRefreshToken(refreshToken);
    } catch (error) {
      throw new ApiError(
        401,
        "Invalid or expired refresh token",
      );
    }

    if (!decoded?.id) {
      throw new ApiError(
        401,
        "Invalid refresh token",
      );
    }

    const payload = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role,
    };

    const accessToken =
      generateAccessToken(payload);

    return {
      accessToken,
    };
  }

  async verifyEmail(token) {
    if (!token) {
      throw new ApiError(
        400,
        "Email verification token is required",
      );
    }

    const hashedToken =
      hashEmailVerificationToken(token);

    const user =
      await User.findOne({
        emailVerificationToken: hashedToken,
        emailVerificationExpiresAt: {
          $gt: new Date(),
        },
      }).select(
        "+emailVerificationToken +emailVerificationExpiresAt",
      );

    if (!user) {
      throw new ApiError(
        400,
        "Invalid or expired email verification token",
      );
    }

    if (user.isEmailVerified) {
      throw new ApiError(
        400,
        "Email is already verified",
      );
    }

    // Mark email as verified
    user.isEmailVerified = true;

    // Remove verification token
    user.emailVerificationToken = null;
    user.emailVerificationExpiresAt = null;

    await user.save({
      validateBeforeSave: false,
    });

    return true;
  }

  async resendVerificationEmail(email) {
    const user =
      await User.findOne({ email }).select(
        "+emailVerificationToken +emailVerificationExpiresAt",
      );

    /*
     * Don't reveal whether an email exists.
     * This prevents account/email enumeration.
     */
    if (!user) {
      return true;
    }

    // Already verified
    if (user.isEmailVerified) {
      return true;
    }

    // Generate new verification token
    const {
      token,
      hashedToken,
      expiresAt,
    } = generateEmailVerificationToken();

    user.emailVerificationToken =
      hashedToken;

    user.emailVerificationExpiresAt =
      expiresAt;

    await user.save({
      validateBeforeSave: false,
    });

    // Send new verification email
    await this.sendVerificationEmail(
      user,
      token,
    );

    return true;
  }

  async changePassword(
    userId,
    {
      currentPassword,
      newPassword,
    },
  ) {
    if (
      !currentPassword ||
      !newPassword
    ) {
      throw new ApiError(
        400,
        "Current password and new password are required",
      );
    }

    if (
      currentPassword === newPassword
    ) {
      throw new ApiError(
        400,
        "New password must be different from current password",
      );
    }

    const user =
      await User.findById(userId).select(
        "+password",
      );

    if (!user) {
      throw new ApiError(
        404,
        "User not found",
      );
    }

    const isCurrentPasswordValid =
      await user.comparePassword(
        currentPassword,
      );

    if (!isCurrentPasswordValid) {
      throw new ApiError(
        401,
        "Current password is incorrect",
      );
    }

    user.password = newPassword;

    await user.save();

    return true;
  }
}

export default new AuthService();