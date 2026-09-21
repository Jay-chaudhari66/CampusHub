import catchAsync from "../../../common/utils/catchAsync.js";

import sendResponse from "../../../common/utils/sendResponse.js";

import courseService from "../services/course.service.js";

const createCourse = catchAsync(
  async (req, res) => {
    const course =
      await courseService.createCourse(
        req.body,
      );

    sendResponse(res, {
      statusCode: 201,
      message:
        "Course created successfully",
      data: course,
    });
  },
);

const getCourseById = catchAsync(
  async (req, res) => {
    const course =
      await courseService.getCourseById(
        req.params.id,
      );

    sendResponse(res, {
      message:
        "Course retrieved successfully",
      data: course,
    });
  },
);

const getAllCourses = catchAsync(
  async (req, res) => {
    const courses =
      await courseService.getAllCourses();

    sendResponse(res, {
      message:
        "Courses retrieved successfully",
      data: courses,
    });
  },
);

const getStudentCourses = catchAsync(
  async (req, res) => {
    const courses =
      await courseService.getStudentCourses(
        req.user._id,
      );

    sendResponse(res, {
      message:
        "Student courses retrieved successfully",
      data: courses,
    });
  },
);

const getFacultyCourses = catchAsync(
  async (req, res) => {
    const courses =
      await courseService.getFacultyCourses(
        req.user._id,
      );

    sendResponse(res, {
      message:
        "Faculty courses retrieved successfully",
      data: courses,
    });
  },
);

const updateCourse = catchAsync(
  async (req, res) => {
    const course =
      await courseService.updateCourse(
        req.params.id,
        req.body,
      );

    sendResponse(res, {
      message:
        "Course updated successfully",
      data: course,
    });
  },
);

const deleteCourse = catchAsync(
  async (req, res) => {
    await courseService.deleteCourse(
      req.params.id,
    );

    sendResponse(res, {
      message:
        "Course deleted successfully",
    });
  },
);

export default {
  createCourse,
  getCourseById,
  getAllCourses,
  getStudentCourses,
  getFacultyCourses,
  updateCourse,
  deleteCourse,
};