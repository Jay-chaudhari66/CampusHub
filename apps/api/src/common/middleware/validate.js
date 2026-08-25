import { validationResult } from "express-validator";
import ApiError from "../errors/ApiError.js";

const validate = (req, res, next) => {
  const validationErrors = validationResult(req);

  if (validationErrors.isEmpty()) {
    return next();
  }

  const errors = validationErrors.array().map((error) => ({
    field: error.path,
    message: error.msg,
  }));

  return next(
    new ApiError(
      422,
      "Validation failed",
      errors,
    ),
  );
};

export default validate;