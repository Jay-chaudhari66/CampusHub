
import { Router } from "express";

import facultyMessageController from "../controllers/faculty-message.controller.js";

import protect from "../../../common/middleware/protect.js";
import authorize from "../../../common/middleware/authorize.js";

const router = Router();

// All routes require authenticated faculty access
router.use(protect, authorize("faculty"));

// Create a message and notify matching students
router.post(
  "/",
  facultyMessageController.createMessage,
);

// Get messages created by the logged-in faculty
router.get(
  "/",
  facultyMessageController.getMyMessages,
);

export default router;
