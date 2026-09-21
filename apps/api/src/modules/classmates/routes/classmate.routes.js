import { Router } from "express";

import classmateController from "../controllers/classmate.controller.js";

import protect from "../../../common/middleware/protect.js";

import authorize from "../../../common/middleware/authorize.js";

const router = Router();

/* =========================
   STUDENT CLASSMATES
========================= */

router.get(
  "/",
  protect,
  authorize("student"),
  classmateController.getClassmates,
);

export default router;