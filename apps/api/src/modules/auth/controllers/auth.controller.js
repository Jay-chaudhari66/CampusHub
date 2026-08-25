import catchAsync from "../../../common/utils/catchAsync.js";
import sendResponse from "../../../common/utils/sendResponse.js";
import authService from "../services/auth.service.js";

const register = catchAsync(async (req, res) => {
  const result = await authService.register(req.body);

  sendResponse(res, {
    statusCode: 201,
    message: "Registration successful",
    data: result,
  });
});

const login = catchAsync(async (req, res) => {
  const result = await authService.login(req.body);

  sendResponse(res, {
    message: "Login successful",
    data: result,
  });
});

const refreshToken = catchAsync(async (req, res) => {
  const result =
    await authService.refreshAccessToken(
      req.body.refreshToken,
    );

  sendResponse(res, {
    message: "Access token refreshed successfully",
    data: result,
  });
});

const verifyEmail = catchAsync(async (req, res) => {
  await authService.verifyEmail(
    req.params.token,
  );

  sendResponse(res, {
    message: "Email verified successfully",
  });
});

const resendVerification = catchAsync(
  async (req, res) => {
    await authService.resendVerificationEmail(
      req.body.email,
    );

    sendResponse(res, {
      message:
        "If an unverified account exists for this email, a verification email has been sent.",
    });
  },
);

const changePassword = catchAsync(async (req, res) => {
  await authService.changePassword(
    req.user._id,
    req.body,
  );

  sendResponse(res, {
    message: "Password changed successfully",
  });
});

export default {
  register,
  login,
  refreshToken,
  verifyEmail,
  resendVerification,
  changePassword,
};