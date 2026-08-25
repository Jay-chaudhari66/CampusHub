import sendResponse from "../utils/sendResponse.js";

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return sendResponse(res, {
        statusCode: 401,
        success: false,
        message: "Authentication is required",
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return sendResponse(res, {
        statusCode: 403,
        success: false,
        message: "You do not have permission to access this resource",
      });
    }

    next();
  };
};

export default authorize;