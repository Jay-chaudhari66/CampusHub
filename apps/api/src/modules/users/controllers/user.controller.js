import catchAsync from "../../../common/utils/catchAsync.js";
import sendResponse from "../../../common/utils/sendResponse.js";
import sanitizeUser from "../../../common/utils/sanitizeUser.js";
import userService from "../services/user.service.js";

const createUser = catchAsync(async (req, res) => {
  const user = await userService.createUser(
    req.body,
  );

  sendResponse(res, {
    statusCode: 201,
    message: "User created successfully",
    data: sanitizeUser(user),
  });
});

const getCurrentUser = catchAsync(async (req, res) => {
  const user =
    await userService.getUserById(
      req.user._id,
    );

  sendResponse(res, {
    message: "Current user retrieved successfully",
    data: sanitizeUser(user),
  });
});

const updateUser = catchAsync(async (req, res) => {
  const user =
    await userService.updateUser(
      req.user._id,
      req.body,
    );

  sendResponse(res, {
    message: "Profile updated successfully",
    data: sanitizeUser(user),
  });
});

const getAllUsers = catchAsync(async (req, res) => {
  const users =
    await userService.getAllUsers();

  sendResponse(res, {
    message: "Users retrieved successfully",
    data: users.map(sanitizeUser),
  });
});

const getFacultyStudents = catchAsync(
  async (req, res) => {
    const students =
      await userService.getFacultyStudents(
        req.user._id,
      );

    sendResponse(res, {
      message: "Faculty students retrieved successfully",
      data: students,
    });
  },
);

export default {
  createUser,
  getCurrentUser,
  updateUser,
  getAllUsers,
  getFacultyStudents,
};