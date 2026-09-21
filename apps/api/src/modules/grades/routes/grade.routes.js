import { Router } from "express";

import gradeController from "../controllers/grade.controller.js";

import protect from "../../../common/middleware/protect.js";
import authorize from "../../../common/middleware/authorize.js";
import validate from "../../../common/middleware/validate.js";

import {
  createGradeValidation,
  updateGradeValidation,
  gradeIdValidation,
  courseIdValidation,
} from "../validations/grade.validation.js";

const router = Router();

/*
|--------------------------------------------------------------------------
| Student Routes
|--------------------------------------------------------------------------
*/

// Get grades of logged-in student
router.get(
  "/my-grades",
  protect,
  authorize("student"),
  gradeController.getMyGrades,
);

/*
|--------------------------------------------------------------------------
| Faculty Routes
|--------------------------------------------------------------------------
*/

// Create grade
router.post(
  "/",
  protect,
  authorize("faculty"),
  createGradeValidation,
  validate,
  gradeController.createGrade,
);

// Get students belonging to an assigned course
router.get(
  "/course/:courseId/students",
  protect,
  authorize("faculty"),
  courseIdValidation,
  validate,
  gradeController.getCourseStudents,
);

// Get all grades for an assigned course
router.get(
  "/course/:courseId",
  protect,
  authorize("faculty"),
  courseIdValidation,
  validate,
  gradeController.getCourseGrades,
);

// Update grade
router.patch(
  "/:id",
  protect,
  authorize("faculty"),
  updateGradeValidation,
  validate,
  gradeController.updateGrade,
);

// Delete grade
router.delete(
  "/:id",
  protect,
  authorize("faculty"),
  gradeIdValidation,
  validate,
  gradeController.deleteGrade,
);

/*
|--------------------------------------------------------------------------
| Common Route
|--------------------------------------------------------------------------
*/

// Get single grade
router.get(
  "/:id",
  protect,
  gradeIdValidation,
  validate,
  gradeController.getGradeById,
);

export default router;