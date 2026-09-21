import { Router } from "express";

import eventController from "../controllers/event.controller.js";

import protect from "../../../common/middleware/protect.js";
import validate from "../../../common/middleware/validate.js";

import {
  createEventValidation,
  updateEventValidation,
  eventIdValidation,
} from "../validations/event.validation.js";

const router = Router();

/* ------------------- Public event routes ------------------- */

router.get(
  "/",
  eventController.getAllEvents,
);

router.get(
  "/:id",
  eventIdValidation,
  validate,
  eventController.getEventById,
);

/* ------------------- Authenticated event routes ------------------- */

router.post(
  "/",
  protect,
  createEventValidation,
  validate,
  eventController.createEvent,
);

router.patch(
  "/:id",
  protect,
  updateEventValidation,
  validate,
  eventController.updateEvent,
);

router.delete(
  "/:id",
  protect,
  eventIdValidation,
  validate,
  eventController.deleteEvent,
);

export default router;