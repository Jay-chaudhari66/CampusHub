
import { body, param } from "express-validator";

const mongoIdMessage = "Invalid ID";

const assignmentFieldsValidation = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Assignment title is required")
    .isLength({ max: 150 })
    .withMessage("Title must not exceed 150 characters"),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Assignment description is required"),

  body("instructions")
    .optional()
    .trim(),

  body("course")
    .notEmpty()
    .withMessage("Course is required")
    .isMongoId()
    .withMessage(mongoIdMessage),

  body("dueDate")
    .notEmpty()
    .withMessage("Due date is required")
    .isISO8601()
    .withMessage("Invalid due date"),

  body("totalMarks")
    .notEmpty()
    .withMessage("Total marks are required")
    .isFloat({ min: 1 })
    .withMessage("Total marks must be at least 1"),

  body("attachment")
    .optional()
    .isString()
    .withMessage("Attachment must be a valid string"),

  body("status")
    .optional()
    .isIn(["draft", "published", "closed"])
    .withMessage("Invalid assignment status"),
];

export const createAssignmentValidation = [
  ...assignmentFieldsValidation,
];

export const updateAssignmentValidation = [
  param("id")
    .isMongoId()
    .withMessage(mongoIdMessage),

  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Assignment title cannot be empty")
    .isLength({ max: 150 })
    .withMessage("Title must not exceed 150 characters"),

  body("description")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Description cannot be empty"),

  body("instructions")
    .optional()
    .trim(),

  body("dueDate")
    .optional()
    .isISO8601()
    .withMessage("Invalid due date"),

  body("totalMarks")
    .optional()
    .isFloat({ min: 1 })
    .withMessage("Total marks must be at least 1"),

  body("attachment")
    .optional()
    .isString()
    .withMessage("Attachment must be a valid string"),

  body("status")
    .optional()
    .isIn(["draft", "published", "closed"])
    .withMessage("Invalid assignment status"),
];

export const assignmentIdValidation = [
  param("id")
    .isMongoId()
    .withMessage(mongoIdMessage),
];

export const courseIdValidation = [
  param("courseId")
    .isMongoId()
    .withMessage(mongoIdMessage),
];
