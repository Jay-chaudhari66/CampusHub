import { Router } from "express";

import userController from "../controllers/user.controller.js";

import protect from "../../../common/middleware/protect.js";
import authorize from "../../../common/middleware/authorize.js";
import validate from "../../../common/middleware/validate.js";

import {
  updateUserValidation,
} from "../validations/user.validation.js";

const router = Router();

/* ------------------- Authenticated user routes ------------------- */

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

/* ------------------- Faculty routes ------------------- */

router.get(
  "/faculty-students",
  protect,
  authorize("faculty"),
  userController.getFacultyStudents,
);

/* ------------------- Super Admin routes ------------------- */

router.get(
  "/",
  protect,
  authorize("super_admin"),
  userController.getAllUsers,
);

export default router;