
import { Router } from "express";

import assignmentController from "./assignment.controller.js";

import protect from "../../common/middleware/protect.js";
import authorize from "../../common/middleware/authorize.js";
import validate from "../../common/middleware/validate.js";

import {
  createAssignmentValidation,
  updateAssignmentValidation,
  assignmentIdValidation,
  courseIdValidation,
} from "./validations/assignment.validation.js";

const router = Router();

/* ---------------------------------------
   Faculty Routes
--------------------------------------- */

// Create assignment
router.post(
  "/",
  protect,
  authorize("faculty"),
  createAssignmentValidation,
  validate,
  assignmentController.createAssignment,
);

// Get all assignments created by logged-in faculty
router.get(
  "/",
  protect,
  authorize("faculty"),
  assignmentController.getFacultyAssignments,
);

/* ---------------------------------------
   Student Routes
--------------------------------------- */

// Get published assignments for logged-in student
router.get(
  "/student/my-assignments",
  protect,
  authorize("student"),
  assignmentController.getStudentAssignments,
);

/* ---------------------------------------
   Faculty Course Routes
--------------------------------------- */

// Get assignments for an assigned course
router.get(
  "/course/:courseId",
  protect,
  authorize("faculty"),
  courseIdValidation,
  validate,
  assignmentController.getCourseAssignments,
);

// Get single assignment
router.get(
  "/:id",
  protect,
  authorize("faculty"),
  assignmentIdValidation,
  validate,
  assignmentController.getAssignmentById,
);

// Update assignment
router.patch(
  "/:id",
  protect,
  authorize("faculty"),
  updateAssignmentValidation,
  validate,
  assignmentController.updateAssignment,
);

// Delete assignment
router.delete(
  "/:id",
  protect,
  authorize("faculty"),
  assignmentIdValidation,
  validate,
  assignmentController.deleteAssignment,
);

export default router;
