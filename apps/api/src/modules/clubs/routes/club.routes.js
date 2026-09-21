import { Router } from "express";

import clubController from "../controllers/club.controller.js";

import protect from "../../../common/middleware/protect.js";
import authorize from "../../../common/middleware/authorize.js";
import validate from "../../../common/middleware/validate.js";

import {
  createClubValidation,
  updateClubValidation,
  clubIdValidation,
} from "../validations/club.validation.js";

const router = Router();

/* =========================
   PUBLIC CLUB ROUTES
========================= */

router.get(
  "/",
  clubController.getAllClubs,
);

/* =========================
   STUDENT CLUB ROUTES
========================= */

router.get(
  "/my-clubs",
  protect,
  authorize("student"),
  clubController.getMyClubs,
);

router.post(
  "/:id/join",
  protect,
  authorize("student"),
  clubIdValidation,
  validate,
  clubController.joinClub,
);

router.post(
  "/:id/leave",
  protect,
  authorize("student"),
  clubIdValidation,
  validate,
  clubController.leaveClub,
);

/* =========================
   CLUB DETAILS
========================= */

router.get(
  "/:id",
  clubIdValidation,
  validate,
  clubController.getClubById,
);

/* =========================
   ADMIN CLUB ROUTES
========================= */

router.post(
  "/",
  protect,
  authorize("super_admin"),
  createClubValidation,
  validate,
  clubController.createClub,
);

router.patch(
  "/:id",
  protect,
  authorize("super_admin"),
  updateClubValidation,
  validate,
  clubController.updateClub,
);

router.delete(
  "/:id",
  protect,
  authorize("super_admin"),
  clubIdValidation,
  validate,
  clubController.deleteClub,
);

export default router;