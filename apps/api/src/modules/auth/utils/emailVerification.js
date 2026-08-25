import crypto from "crypto";

const VERIFICATION_TOKEN_EXPIRES_IN = 24 * 60 * 60 * 1000;

export function generateEmailVerificationToken() {
  const token = crypto.randomBytes(32).toString("hex");

  const hashedToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  const expiresAt = new Date(
    Date.now() + VERIFICATION_TOKEN_EXPIRES_IN,
  );

  return {
    token,
    hashedToken,
    expiresAt,
  };
}

export function hashEmailVerificationToken(
  token,
) {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
}