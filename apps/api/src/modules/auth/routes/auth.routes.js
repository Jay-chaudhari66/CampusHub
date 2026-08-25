import { Router } from "express";

import authController from "../controllers/auth.controller.js";

import protect from "../../../common/middleware/protect.js";
import validate from "../../../common/middleware/validate.js";

import {
  registerValidation,
  loginValidation,
  changePasswordValidation,
  resendVerificationValidation,
} from "../validations/auth.validation.js";

const router = Router();

/* =========================
   REGISTER
========================= */

router.post(
  "/register",
  registerValidation,
  validate,
  authController.register,
);

/* =========================
   LOGIN
========================= */

router.post(
  "/login",
  loginValidation,
  validate,
  authController.login,
);

/* =========================
   REFRESH TOKEN
========================= */

router.post(
  "/refresh",
  authController.refreshToken,
);

/* =========================
   RESEND VERIFICATION
========================= */

router.post(
  "/resend-verification",
  resendVerificationValidation,
  validate,
  authController.resendVerification,
);

/* =========================
   VERIFY EMAIL
========================= */

router.get(
  "/verify-email/:token",
  authController.verifyEmail,
);

/* =========================
   CHANGE PASSWORD
========================= */

router.patch(
  "/change-password",
  protect,
  changePasswordValidation,
  validate,
  authController.changePassword,
);

export default router;