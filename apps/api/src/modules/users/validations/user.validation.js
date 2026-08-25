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
        throw new Error("Avatar must be a valid URL");
      }

      return true;
    }),
];