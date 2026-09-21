import courseRepository from "../repositories/course.repository.js";

import userRepository from "../../users/repositories/user.repository.js";

import ApiError from "../../../common/errors/ApiError.js";

class CourseService {
  async createCourse(courseData) {
    const course =
      await courseRepository.create(
        courseData,
      );

    return course;
  }

  async getCourseById(id) {
    const course =
      await courseRepository.findById(id);

    if (!course) {
      throw new ApiError(
        404,
        "Course not found",
      );
    }

    return course;
  }

  async getAllCourses(filter = {}) {
    return courseRepository.findAll(filter);
  }

  async getStudentCourses(userId) {
    const user =
      await userRepository.findById(
        userId,
      );

    if (!user) {
      throw new ApiError(
        404,
        "User not found",
      );
    }

    if (user.role !== "student") {
      throw new ApiError(
        403,
        "Only students can view their courses",
      );
    }

    const academic =
      user.academic;

    if (
      !academic?.university ||
      !academic?.college ||
      !academic?.department ||
      !academic?.degree ||
      !academic?.semester
    ) {
      return [];
    }

    return courseRepository.findByAcademic(
      academic,
    );
  }

  async getFacultyCourses(userId) {
    const user =
      await userRepository.findById(
        userId,
      );

    if (!user) {
      throw new ApiError(
        404,
        "User not found",
      );
    }

    if (user.role !== "faculty") {
      throw new ApiError(
        403,
        "Only faculty can view their courses",
      );
    }

    return courseRepository.findByFaculty(
      userId,
    );
  }

  async updateCourse(
    id,
    updateData,
  ) {
    const course =
      await courseRepository.findById(id);

    if (!course) {
      throw new ApiError(
        404,
        "Course not found",
      );
    }

    const allowedUpdates = {
      courseCode:
        updateData.courseCode,

      courseName:
        updateData.courseName,

      description:
        updateData.description,

      credits:
        updateData.credits,

      university:
        updateData.university,

      college:
        updateData.college,

      department:
        updateData.department,

      degree:
        updateData.degree,

      semester:
        updateData.semester,

      faculty:
        updateData.faculty,
    };

    Object.keys(
      allowedUpdates,
    ).forEach((key) => {
      if (
        allowedUpdates[key] ===
        undefined
      ) {
        delete allowedUpdates[key];
      }
    });

    return courseRepository.updateById(
      id,
      allowedUpdates,
    );
  }

  async deleteCourse(id) {
    const course =
      await courseRepository.findById(id);

    if (!course) {
      throw new ApiError(
        404,
        "Course not found",
      );
    }

    return courseRepository.deleteById(
      id,
    );
  }
}

export default new CourseService();