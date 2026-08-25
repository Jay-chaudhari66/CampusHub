import { body } from "express-validator";

export const registerValidation = [
  body("fullName")
    .trim()
    .notEmpty()
    .withMessage("Full name is required")
    .isLength({ min: 3, max: 100 })
    .withMessage(
      "Full name must be between 3 and 100 characters",
    ),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage(
      "Email must be a valid email address",
    )
    .toLowerCase(),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isString()
    .withMessage("Password must be a string")
    .isLength({ min: 8 })
    .withMessage(
      "Password must be at least 8 characters",
    ),

  body("role")
    .optional()
    .isIn(["student", "faculty"])
    .withMessage(
      "Role must be either student or faculty",
    ),
];

export const loginValidation = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage(
      "Email must be a valid email address",
    )
    .toLowerCase(),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isString()
    .withMessage("Password must be a string"),
];

export const changePasswordValidation = [
  body("currentPassword")
    .notEmpty()
    .withMessage("Current password is required")
    .isString()
    .withMessage(
      "Current password must be a string",
    ),

  body("newPassword")
    .notEmpty()
    .withMessage("New password is required")
    .isString()
    .withMessage(
      "New password must be a string",
    )
    .isLength({ min: 8 })
    .withMessage(
      "New password must be at least 8 characters",
    ),

  body("confirmPassword")
    .notEmpty()
    .withMessage("Confirm password is required")
    .isString()
    .withMessage(
      "Confirm password must be a string",
    )
    .custom((value, { req }) => {
      if (value !== req.body.newPassword) {
        throw new Error(
          "Passwords do not match",
        );
      }

      return true;
    }),
];

export const resendVerificationValidation = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage(
      "Email must be a valid email address",
    )
    .toLowerCase(),
];