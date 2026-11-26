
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
import assignmentRoutes from "../modules/assignments/assignment.routes.js";
import facultyMessageRoutes from "../modules/messages/routes/faculty-message.routes.js";

const router = Router();

// Health Check
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CampusHub API is running successfully 🚀",
    version: "1.0.0",
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

// User Routes
router.use("/users", userRoutes);

// Auth Routes
router.use("/auth", authRoutes);

// Event Routes
router.use("/events", eventRoutes);

// Notification Routes
router.use("/notifications", notificationRoutes);

// Academic Routes
router.use("/academics", academicRoutes);

// Classmate Routes
router.use("/classmates", classmateRoutes);

// Course Routes
router.use("/courses", courseRoutes);

// Club Routes
router.use("/clubs", clubRoutes);

// Grade Routes
router.use("/grades", gradeRoutes);

// Assignment Routes
router.use("/assignments", assignmentRoutes);

// Faculty Message Routes
router.use("/messages", facultyMessageRoutes);

export default router;
