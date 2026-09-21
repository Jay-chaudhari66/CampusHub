import { body, param } from "express-validator";

export const createCourseValidation = [
  body("courseCode")
    .trim()
    .notEmpty()
    .withMessage("Course code is required")
    .isLength({ min: 3, max: 20 })
    .withMessage(
      "Course code must be between 3 and 20 characters",
    ),

  body("courseName")
    .trim()
    .notEmpty()
    .withMessage("Course name is required")
    .isLength({ min: 3, max: 150 })
    .withMessage(
      "Course name must be between 3 and 150 characters",
    ),

  body("description")
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage(
      "Description must not exceed 1000 characters",
    ),

  body("credits")
    .optional()
    .isFloat({ min: 0 })
    .withMessage(
      "Credits must be a valid number",
    ),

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

  body("semester")
    .notEmpty()
    .withMessage("Semester is required")
    .isInt({ min: 1, max: 10 })
    .withMessage(
      "Semester must be between 1 and 10",
    ),

  body("faculty")
    .optional()
    .isArray()
    .withMessage(
      "Faculty must be an array",
    ),

  body("faculty.*")
    .optional()
    .isMongoId()
    .withMessage(
      "Each faculty ID must be valid",
    ),
];

export const updateCourseValidation = [
  param("id")
    .isMongoId()
    .withMessage("Invalid course ID"),

  body("courseCode")
    .optional()
    .trim()
    .isLength({ min: 3, max: 20 })
    .withMessage(
      "Course code must be between 3 and 20 characters",
    ),

  body("courseName")
    .optional()
    .trim()
    .isLength({ min: 3, max: 150 })
    .withMessage(
      "Course name must be between 3 and 150 characters",
    ),

  body("description")
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage(
      "Description must not exceed 1000 characters",
    ),

  body("credits")
    .optional()
    .isFloat({ min: 0 })
    .withMessage(
      "Credits must be a valid number",
    ),

  body("university")
    .optional()
    .trim()
    .notEmpty()
    .withMessage(
      "University cannot be empty",
    ),

  body("college")
    .optional()
    .trim()
    .notEmpty()
    .withMessage(
      "College cannot be empty",
    ),

  body("department")
    .optional()
    .trim()
    .notEmpty()
    .withMessage(
      "Department cannot be empty",
    ),

  body("degree")
    .optional()
    .trim()
    .notEmpty()
    .withMessage(
      "Degree cannot be empty",
    ),

  body("semester")
    .optional()
    .isInt({ min: 1, max: 10 })
    .withMessage(
      "Semester must be between 1 and 10",
    ),

  body("faculty")
    .optional()
    .isArray()
    .withMessage(
      "Faculty must be an array",
    ),

  body("faculty.*")
    .optional()
    .isMongoId()
    .withMessage(
      "Each faculty ID must be valid",
    ),
];

export const courseIdValidation = [
  param("id")
    .isMongoId()
    .withMessage("Invalid course ID"),
];