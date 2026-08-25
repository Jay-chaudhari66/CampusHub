import { body, param } from "express-validator";

import {
  EVENT_CATEGORIES,
  EVENT_STATUS,
} from "../constants/event.constants.js";

export const createEventValidation = [
  body("title")
    .trim()
    .isLength({ min: 3, max: 150 })
    .withMessage(
      "Title must be between 3 and 150 characters",
    ),

  body("description")
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage(
      "Description must be between 10 and 2000 characters",
    ),

  body("date")
    .notEmpty()
    .withMessage("Event date is required")
    .isISO8601()
    .withMessage("Event date must be valid"),

  body("startTime")
    .trim()
    .notEmpty()
    .withMessage("Start time is required"),

  body("endTime")
    .trim()
    .notEmpty()
    .withMessage("End time is required"),

  body("location")
    .trim()
    .notEmpty()
    .withMessage("Location is required")
    .isLength({ max: 200 })
    .withMessage(
      "Location must not exceed 200 characters",
    ),

  body("category")
    .optional()
    .isIn(Object.values(EVENT_CATEGORIES))
    .withMessage("Invalid event category"),
];

export const updateEventValidation = [
  param("id")
    .isMongoId()
    .withMessage("Invalid event ID"),

  body("title")
    .optional()
    .trim()
    .isLength({ min: 3, max: 150 })
    .withMessage(
      "Title must be between 3 and 150 characters",
    ),

  body("description")
    .optional()
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage(
      "Description must be between 10 and 2000 characters",
    ),

  body("date")
    .optional()
    .isISO8601()
    .withMessage("Event date must be valid"),

  body("startTime")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Start time cannot be empty"),

  body("endTime")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("End time cannot be empty"),

  body("location")
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage(
      "Location must not exceed 200 characters",
    ),

  body("category")
    .optional()
    .isIn(Object.values(EVENT_CATEGORIES))
    .withMessage("Invalid event category"),

  body("status")
    .optional()
    .isIn(Object.values(EVENT_STATUS))
    .withMessage("Invalid event status"),
];

export const eventIdValidation = [
  param("id")
    .isMongoId()
    .withMessage("Invalid event ID"),
];