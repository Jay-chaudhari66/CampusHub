
import catchAsync from "../../../common/utils/catchAsync.js";
import sendResponse from "../../../common/utils/sendResponse.js";
import sanitizeUser from "../../../common/utils/sanitizeUser.js";
import userService from "../services/user.service.js";

// Create user
const createUser = catchAsync(async (req, res) => {
  const user = await userService.createUser(req.body);

  sendResponse(res, {
    statusCode: 201,
    message: "User created successfully",
    data: sanitizeUser(user),
  });
});

// Get current logged-in user
const getCurrentUser = catchAsync(async (req, res) => {
  const user = await userService.getUserById(req.user._id);

  sendResponse(res, {
    message: "Current user retrieved successfully",
    data: sanitizeUser(user),
  });
});

// Update own profile
const updateUser = catchAsync(async (req, res) => {
  const user = await userService.updateUser(
    req.user._id,
    req.body,
  );

  sendResponse(res, {
    message: "Profile updated successfully",
    data: sanitizeUser(user),
  });
});

// Get all users
const getAllUsers = catchAsync(async (req, res) => {
  const users = await userService.getAllUsers();

  sendResponse(res, {
    message: "Users retrieved successfully",
    data: users.map(sanitizeUser),
  });
});

// Admin: Get users with search, filters and pagination
const getUsersForAdmin = catchAsync(async (req, res) => {
  const result = await userService.getUsersForAdmin(req.query);

  sendResponse(res, {
    message: "Users retrieved successfully",
    data: {
      users: result.users.map(sanitizeUser),
      pagination: result.pagination,
    },
  });
});

// Admin: Get user statistics
const getUserStats = catchAsync(async (req, res) => {
  const stats = await userService.getUserStats();

  sendResponse(res, {
    message: "User statistics retrieved successfully",
    data: stats,
  });
});

// Admin: Update user details
const updateUserByAdmin = catchAsync(async (req, res) => {
  const user = await userService.updateUserByAdmin(
    req.params.id,
    req.body,
  );

  sendResponse(res, {
    message: "User updated successfully",
    data: sanitizeUser(user),
  });
});

// Admin: Change user role
const updateUserRole = catchAsync(async (req, res) => {
  const user = await userService.updateUserRole(
    req.params.id,
    req.body.role,
    req.user._id,
  );

  sendResponse(res, {
    message: "User role updated successfully",
    data: sanitizeUser(user),
  });
});

// Admin: Update user status
const updateUserStatus = catchAsync(async (req, res) => {
  const user = await userService.updateUserStatus(
    req.params.id,
    req.body.status,
    req.user._id,
  );

  sendResponse(res, {
    message: "User status updated successfully",
    data: sanitizeUser(user),
  });
});

// Admin: Delete user
const deleteUser = catchAsync(async (req, res) => {
  await userService.deleteUser(
    req.params.id,
    req.user._id,
  );

  sendResponse(res, {
    message: "User deleted successfully",
    data: null,
  });
});

// Faculty: Get assigned students
const getFacultyStudents = catchAsync(async (req, res) => {
  const students = await userService.getFacultyStudents(
    req.user._id,
  );

  sendResponse(res, {
    message: "Faculty students retrieved successfully",
    data: students,
  });
});

// Faculty: Get student details
const getFacultyStudentDetails = catchAsync(async (req, res) => {
  const student = await userService.getFacultyStudentDetails(
    req.user._id,
    req.params.studentId,
  );

  sendResponse(res, {
    message: "Student details retrieved successfully",
    data: student,
  });
});

export default {
  createUser,
  getCurrentUser,
  updateUser,
  getAllUsers,
  getUsersForAdmin,
  getUserStats,
  updateUserByAdmin,
  updateUserRole,
  updateUserStatus,
  deleteUser,
  getFacultyStudents,
  getFacultyStudentDetails,
};
