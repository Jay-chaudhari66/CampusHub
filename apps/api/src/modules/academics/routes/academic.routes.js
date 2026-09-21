import { Router } from "express";

import academicController from "../controllers/academic.controller.js";

import protect from "../../../common/middleware/protect.js";

import authorize from "../../../common/middleware/authorize.js";

import validate from "../../../common/middleware/validate.js";

import {
  createAcademicValidation,
  updateAcademicValidation,
} from "../validations/academic.validation.js";

const router = Router();

/* =========================
   PUBLIC ACADEMIC ROUTES
========================= */

// Get all active academic records
router.get(
  "/",
  academicController.getAllAcademics,
);

// Get academic records by university
router.get(
  "/university/:university",
  academicController.getByUniversity,
);

// Get academic records by college
router.get(
  "/college/:college",
  academicController.getByCollege,
);

// Get academic records by department
router.get(
  "/department/:department",
  academicController.getByDepartment,
);

// Get academic record by ID
router.get(
  "/:id",
  academicController.getAcademicById,
);

/* =========================
   SUPER ADMIN ROUTES
========================= */

// Create academic record
router.post(
  "/",
  protect,
  authorize("super_admin"),
  createAcademicValidation,
  validate,
  academicController.createAcademic,
);

// Update academic record
router.patch(
  "/:id",
  protect,
  authorize("super_admin"),
  updateAcademicValidation,
  validate,
  academicController.updateAcademic,
);

// Delete academic record
router.delete(
  "/:id",
  protect,
  authorize("super_admin"),
  academicController.deleteAcademic,
);

export default router;