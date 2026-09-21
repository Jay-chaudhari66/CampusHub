import { Router } from "express";

import courseController from "../controllers/course.controller.js";

import protect from "../../../common/middleware/protect.js";
import authorize from "../../../common/middleware/authorize.js";
import validate from "../../../common/middleware/validate.js";

import {
  createCourseValidation,
  updateCourseValidation,
  courseIdValidation,
} from "../validations/course.validation.js";

const router = Router();

/* ------------------- Public course routes ------------------- */

router.get(
  "/",
  courseController.getAllCourses,
);

/* ------------------- Student course routes ------------------- */

router.get(
  "/my-courses",
  protect,
  authorize("student"),
  courseController.getStudentCourses,
);

/* ------------------- Faculty course routes ------------------- */

router.get(
  "/faculty-courses",
  protect,
  authorize("faculty"),
  courseController.getFacultyCourses,
);

/* ------------------- Public course details ------------------- */

router.get(
  "/:id",
  courseIdValidation,
  validate,
  courseController.getCourseById,
);

/* ------------------- Admin course routes ------------------- */

router.post(
  "/",
  protect,
  authorize("super_admin"),
  createCourseValidation,
  validate,
  courseController.createCourse,
);

router.patch(
  "/:id",
  protect,
  authorize("super_admin"),
  updateCourseValidation,
  validate,
  courseController.updateCourse,
);

router.delete(
  "/:id",
  protect,
  authorize("super_admin"),
  courseIdValidation,
  validate,
  courseController.deleteCourse,
);

export default router;