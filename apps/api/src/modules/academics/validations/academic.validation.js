import { body } from "express-validator";

export const createAcademicValidation = [
  body("university")
    .trim()
    .notEmpty()
    .withMessage("University is required"),

  body("college")
    .trim()
    .notEmpty()
    .withMessage("College is required"),

  body("department")
    .trim()
    .notEmpty()
    .withMessage("Department is required"),

  body("degree")
    .trim()
    .notEmpty()
    .withMessage("Degree is required"),

  body("semesters")
    .notEmpty()
    .withMessage("Number of semesters is required")
    .isInt({ min: 1, max: 12 })
    .withMessage(
      "Number of semesters must be between 1 and 12",
    )
    .toInt(),
];

export const updateAcademicValidation = [
  body("university")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("University cannot be empty"),

  body("college")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("College cannot be empty"),

  body("department")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Department cannot be empty"),

  body("degree")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Degree cannot be empty"),

  body("semesters")
    .optional()
    .isInt({ min: 1, max: 12 })
    .withMessage(
      "Number of semesters must be between 1 and 12",
    )
    .toInt(),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage(
      "isActive must be true or false",
    )
    .toBoolean(),
];