
import assignmentService from "./assignment.service.js";

class AssignmentController {
  createAssignment = async (req, res, next) => {
    try {
      const assignment = await assignmentService.createAssignment(
        req.body,
        req.user._id,
      );

      return res.status(201).json({
        success: true,
        message: "Assignment created successfully",
        data: assignment,
      });
    } catch (error) {
      next(error);
    }
  };

  getFacultyAssignments = async (req, res, next) => {
    try {
      const assignments =
        await assignmentService.getFacultyAssignments(
          req.user._id,
        );

      return res.status(200).json({
        success: true,
        data: assignments,
      });
    } catch (error) {
      next(error);
    }
  };

  // Get assignments for the logged-in student
  getStudentAssignments = async (req, res, next) => {
    try {
      const assignments =
        await assignmentService.getStudentAssignments(
          req.user._id,
        );

      return res.status(200).json({
        success: true,
        message: "Student assignments retrieved successfully",
        data: assignments,
      });
    } catch (error) {
      next(error);
    }
  };

  getCourseAssignments = async (req, res, next) => {
    try {
      const assignments =
        await assignmentService.getCourseAssignments(
          req.params.courseId,
          req.user._id,
        );

      return res.status(200).json({
        success: true,
        data: assignments,
      });
    } catch (error) {
      next(error);
    }
  };

  getAssignmentById = async (req, res, next) => {
    try {
      const assignment =
        await assignmentService.getAssignmentById(
          req.params.id,
          req.user._id,
        );

      return res.status(200).json({
        success: true,
        data: assignment,
      });
    } catch (error) {
      next(error);
    }
  };

  updateAssignment = async (req, res, next) => {
    try {
      const assignment =
        await assignmentService.updateAssignment(
          req.params.id,
          req.body,
          req.user._id,
        );

      return res.status(200).json({
        success: true,
        message: "Assignment updated successfully",
        data: assignment,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteAssignment = async (req, res, next) => {
    try {
      await assignmentService.deleteAssignment(
        req.params.id,
        req.user._id,
      );

      return res.status(200).json({
        success: true,
        message: "Assignment deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  };
}

export default new AssignmentController();
