import { body, param } from "express-validator";

import {
  CLUB_CATEGORIES,
  CLUB_STATUS,
} from "../constants/club.constants.js";

export const createClubValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Club name is required")
    .isLength({
      min: 3,
      max: 100,
    })
    .withMessage(
      "Club name must be between 3 and 100 characters",
    ),

  body("description")
    .optional()
    .trim()
    .isLength({
      max: 1000,
    })
    .withMessage(
      "Description must not exceed 1000 characters",
    ),

  body("category")
    .trim()
    .notEmpty()
    .withMessage("Club category is required")
    .isIn(CLUB_CATEGORIES)
    .withMessage(
      "Invalid club category",
    ),

  body("logo")
    .optional()
    .trim()
    .isURL()
    .withMessage(
      "Logo must be a valid URL",
    ),

  body("facultyCoordinator")
    .optional({
      nullable: true,
    })
    .isMongoId()
    .withMessage(
      "Faculty coordinator ID must be valid",
    ),
];

export const updateClubValidation = [
  param("id")
    .isMongoId()
    .withMessage("Invalid club ID"),

  body("name")
    .optional()
    .trim()
    .isLength({
      min: 3,
      max: 100,
    })
    .withMessage(
      "Club name must be between 3 and 100 characters",
    ),

  body("description")
    .optional()
    .trim()
    .isLength({
      max: 1000,
    })
    .withMessage(
      "Description must not exceed 1000 characters",
    ),

  body("category")
    .optional()
    .trim()
    .isIn(CLUB_CATEGORIES)
    .withMessage(
      "Invalid club category",
    ),

  body("logo")
    .optional()
    .trim()
    .isURL()
    .withMessage(
      "Logo must be a valid URL",
    ),

  body("facultyCoordinator")
    .optional({
      nullable: true,
    })
    .isMongoId()
    .withMessage(
      "Faculty coordinator ID must be valid",
    ),

  body("status")
    .optional()
    .isIn(
      Object.values(CLUB_STATUS),
    )
    .withMessage(
      "Invalid club status",
    ),
];

export const clubIdValidation = [
  param("id")
    .isMongoId()
    .withMessage("Invalid club ID"),
];