const sanitizeUser = (user) => {
  if (!user) {
    return null;
  }

  const userObject =
    typeof user.toObject === "function"
      ? user.toObject()
      : { ...user };

  delete userObject.password;
  delete userObject.__v;

  // Never expose email verification internals
  delete userObject.emailVerificationToken;
  delete userObject.emailVerificationExpiresAt;

  return userObject;
};

export default sanitizeUser;