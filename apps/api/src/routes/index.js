import { Router } from "express";

import userRoutes from "../modules/users/routes/user.routes.js";
import authRoutes from "../modules/auth/routes/auth.routes.js";
import eventRoutes from "../modules/events/routes/event.routes.js";
import notificationRoutes from "../modules/notifications/routes/notification.routes.js";
import academicRoutes from "../modules/academics/routes/academic.routes.js";
import classmateRoutes from "../modules/classmates/routes/classmate.routes.js";
import courseRoutes from "../modules/courses/routes/course.routes.js";
import clubRoutes from "../modules/clubs/routes/club.routes.js";
import gradeRoutes from "../modules/grades/routes/grade.routes.js";

const router = Router();

/**
 * Health Check Route
 * GET /api/v1/health
 */
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message:
      "CampusHub API is running successfully 🚀",
    version: "1.0.0",
    environment: process.env.NODE_ENV,
    timestamp:
      new Date().toISOString(),
  });
});

/**
 * User Routes
 * Base URL: /api/v1/users
 */
router.use(
  "/users",
  userRoutes,
);

/**
 * Auth Routes
 * Base URL: /api/v1/auth
 */
router.use(
  "/auth",
  authRoutes,
);

/**
 * Event Routes
 * Base URL: /api/v1/events
 */
router.use(
  "/events",
  eventRoutes,
);

/**
 * Notification Routes
 * Base URL: /api/v1/notifications
 */
router.use(
  "/notifications",
  notificationRoutes,
);

/**
 * Academic Routes
 * Base URL: /api/v1/academics
 */
router.use(
  "/academics",
  academicRoutes,
);

/**
 * Classmate Routes
 * Base URL: /api/v1/classmates
 */
router.use(
  "/classmates",
  classmateRoutes,
);

/**
 * Course Routes
 * Base URL: /api/v1/courses
 */
router.use(
  "/courses",
  courseRoutes,
);

/**
 * Club Routes
 * Base URL: /api/v1/clubs
 */
router.use(
  "/clubs",
  clubRoutes,
);

/**
 * Grade Routes
 * Base URL: /api/v1/grades
 */
router.use(
  "/grades",
  gradeRoutes,
);

export default router;