import userRepository from "../../modules/users/repositories/user.repository.js";
import { verifyAccessToken } from "../../modules/auth/utils/jwt.js";
import sanitizeUser from "../utils/sanitizeUser.js";
import sendResponse from "../utils/sendResponse.js";
import catchAsync from "../utils/catchAsync.js";

const unauthorized = (res, message) => {
  return sendResponse(res, {
    statusCode: 401,
    success: false,
    message,
  });
};

const protect = catchAsync(async (req, res, next) => {
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader) {
    return unauthorized(res, "Authorization token is required");
  }

  const [scheme, token, ...extraParts] = authorizationHeader.trim().split(/\s+/);

  if (
    scheme?.toLowerCase() !== "bearer" ||
    !token ||
    extraParts.length > 0
  ) {
    return unauthorized(res, "Invalid authorization header");
  }

  let payload;

  try {
    payload = verifyAccessToken(token);
  } catch {
    return unauthorized(res, "Invalid or expired access token");
  }

  if (!payload?.id) {
    return unauthorized(res, "Invalid or expired access token");
  }

  const user = await userRepository.findById(payload.id);

  if (!user) {
    return unauthorized(res, "Invalid or expired access token");
  }

  req.user = sanitizeUser(user);

  return next();
});

export default protect;
