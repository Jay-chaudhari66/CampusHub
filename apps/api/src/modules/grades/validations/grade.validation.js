import { body, param } from "express-validator";

const mongoIdMessage = "Invalid ID";

const marksValidation = [
  body("internalMarks")
    .optional({ nullable: true })
    .isFloat({ min: 0, max: 20 })
    .withMessage(
      "Internal marks must be between 0 and 20",
    ),

  body("externalMarks")
    .optional({ nullable: true })
    .isFloat({ min: 0, max: 80 })
    .withMessage(
      "External marks must be between 0 and 80",
    ),

  body("totalMarks")
    .optional({ nullable: true })
    .isFloat({ min: 0, max: 100 })
    .withMessage(
      "Total marks must be between 0 and 100",
    ),

  body("grade")
    .optional()
    .trim()
    .isLength({ max: 5 })
    .withMessage(
      "Grade must not exceed 5 characters",
    ),
];

export const createGradeValidation = [
  body("student")
    .notEmpty()
    .withMessage("Student is required")
    .isMongoId()
    .withMessage(mongoIdMessage),

  body("course")
    .notEmpty()
    .withMessage("Course is required")
    .isMongoId()
    .withMessage(mongoIdMessage),

  ...marksValidation,
];

export const updateGradeValidation = [
  param("id")
    .isMongoId()
    .withMessage(mongoIdMessage),

  ...marksValidation,
];

export const gradeIdValidation = [
  param("id")
    .isMongoId()
    .withMessage(mongoIdMessage),
];

export const courseIdValidation = [
  param("courseId")
    .isMongoId()
    .withMessage(mongoIdMessage),
];