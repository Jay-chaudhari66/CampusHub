import catchAsync from "../../../common/utils/catchAsync.js";
import sendResponse from "../../../common/utils/sendResponse.js";
import gradeService from "../services/grade.service.js";

const createGrade = catchAsync(
  async (req, res) => {
    const grade =
      await gradeService.createGrade(
        req.body,
        req.user._id,
      );

    sendResponse(res, {
      statusCode: 201,
      message: "Grade created successfully",
      data: grade,
    });
  },
);

const getGradeById = catchAsync(
  async (req, res) => {
    const grade =
      await gradeService.getGradeById(
        req.params.id,
      );

    sendResponse(res, {
      message: "Grade retrieved successfully",
      data: grade,
    });
  },
);

const getMyGrades = catchAsync(
  async (req, res) => {
    const grades =
      await gradeService.getStudentGrades(
        req.user._id,
      );

    sendResponse(res, {
      message:
        "Student grades retrieved successfully",
      data: grades,
    });
  },
);

const getCourseGrades = catchAsync(
  async (req, res) => {
    const grades =
      await gradeService.getCourseGrades(
        req.params.courseId,
        req.user._id,
      );

    sendResponse(res, {
      message:
        "Course grades retrieved successfully",
      data: grades,
    });
  },
);

const getCourseStudents = catchAsync(
  async (req, res) => {
    const students =
      await gradeService.getCourseStudents(
        req.user._id,
        req.params.courseId,
      );

    sendResponse(res, {
      message:
        "Course students retrieved successfully",
      data: students,
    });
  },
);

const updateGrade = catchAsync(
  async (req, res) => {
    const grade =
      await gradeService.updateGrade(
        req.params.id,
        req.body,
        req.user._id,
      );

    sendResponse(res, {
      message: "Grade updated successfully",
      data: grade,
    });
  },
);

const deleteGrade = catchAsync(
  async (req, res) => {
    await gradeService.deleteGrade(
      req.params.id,
      req.user._id,
    );

    sendResponse(res, {
      message: "Grade deleted successfully",
    });
  },
);

export default {
  createGrade,
  getGradeById,
  getMyGrades,
  getCourseGrades,
  getCourseStudents,
  updateGrade,
  deleteGrade,
};