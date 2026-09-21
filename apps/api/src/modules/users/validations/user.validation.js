import { body } from "express-validator";

export const updateUserValidation = [
  body("fullName")
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage(
      "Full name must be between 3 and 100 characters",
    ),

  body("avatar")
    .optional()
    .trim()
    .custom((value) => {
      if (value === "") {
        return true;
      }

      const urlPattern =
        /^(https?:\/\/)([\w.-]+)(:\d+)?(\/[^\s]*)?$/i;

      if (!urlPattern.test(value)) {
        throw new Error(
          "Avatar must be a valid URL",
        );
      }

      return true;
    }),

  // Academic information
  body("academic")
    .optional()
    .isObject()
    .withMessage(
      "Academic information must be an object",
    ),

  body("academic.university")
    .optional()
    .trim()
    .notEmpty()
    .withMessage(
      "University cannot be empty",
    ),

  body("academic.college")
    .optional()
    .trim()
    .notEmpty()
    .withMessage(
      "College cannot be empty",
    ),

  body("academic.department")
    .optional()
    .trim()
    .notEmpty()
    .withMessage(
      "Department cannot be empty",
    ),

  body("academic.degree")
    .optional()
    .trim()
    .notEmpty()
    .withMessage(
      "Degree cannot be empty",
    ),

  body("academic.semester")
    .optional()
    .isInt({ min: 1, max: 12 })
    .withMessage(
      "Semester must be between 1 and 12",
    )
    .toInt(),
];