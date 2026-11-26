
import { Router } from "express";
import userController from "../controllers/user.controller.js";
import protect from "../../../common/middleware/protect.js";
import authorize from "../../../common/middleware/authorize.js";
import validate from "../../../common/middleware/validate.js";
import {
  updateUserValidation,
} from "../validations/user.validation.js";

const router = Router();

// Authenticated user routes
router.get(
  "/me",
  protect,
  userController.getCurrentUser,
);

router.patch(
  "/me",
  protect,
  updateUserValidation,
  validate,
  userController.updateUser,
);

// Faculty routes
router.get(
  "/faculty-students",
  protect,
  authorize("faculty"),
  userController.getFacultyStudents,
);

router.get(
  "/faculty-students/:studentId",
  protect,
  authorize("faculty"),
  userController.getFacultyStudentDetails,
);

// Super Admin: User Management

// Get user statistics
router.get(
  "/admin/stats",
  protect,
  authorize("super_admin"),
  userController.getUserStats,
);

// Get users with search, filters and pagination
router.get(
  "/admin",
  protect,
  authorize("super_admin"),
  userController.getUsersForAdmin,
);

// Update user details
router.patch(
  "/admin/:id",
  protect,
  authorize("super_admin"),
  userController.updateUserByAdmin,
);

// Change user role
router.patch(
  "/admin/:id/role",
  protect,
  authorize("super_admin"),
  userController.updateUserRole,
);

// Change user account status
router.patch(
  "/admin/:id/status",
  protect,
  authorize("super_admin"),
  userController.updateUserStatus,
);

// Delete user
router.delete(
  "/admin/:id",
  protect,
  authorize("super_admin"),
  userController.deleteUser,
);

// Existing Super Admin route
router.get(
  "/",
  protect,
  authorize("super_admin"),
  userController.getAllUsers,
);

export default router;
