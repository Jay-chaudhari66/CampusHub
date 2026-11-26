
import userRepository from "../repositories/user.repository.js";

import courseRepository from "../../courses/repositories/course.repository.js";

import gradeRepository from "../../grades/repositories/grade.repository.js";

import ApiError from "../../../common/errors/ApiError.js";

import { USER_ROLES, USER_STATUS } from "../constants/user.constants.js";

class UserService {
  // Create user
  async createUser(userData) {
    const emailExists = await userRepository.existsByEmail(
      userData.email,
    );

    if (emailExists) {
      throw new ApiError(409, "Email already exists");
    }

    const user = await userRepository.create(userData);

    return user;
  }

  // Get user by ID
  async getUserById(id) {
    const user = await userRepository.findById(id);

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return user;
  }

  // Get user by email
  async getUserByEmail(email) {
    return userRepository.findByEmail(email);
  }

  // Get all users
  async getAllUsers() {
    return userRepository.findAll();
  }

  // Admin: Get users with search, filters and pagination
  async getUsersForAdmin({
    search = "",
    role = "",
    status = "",
    page = 1,
    limit = 10,
  } = {}) {
    const filter = {};

    if (role) {
      filter.role = role;
    }

    if (status) {
      filter.status = status;
    }

    if (search.trim()) {
      const escapedSearch = search.trim().replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&",
      );

      filter.$or = [
        {
          fullName: {
            $regex: escapedSearch,
            $options: "i",
          },
        },
        {
          email: {
            $regex: escapedSearch,
            $options: "i",
          },
        },
      ];
    }

    const currentPage = Math.max(1, Number(page) || 1);

    const perPage = Math.min(
      100,
      Math.max(1, Number(limit) || 10),
    );

    const skip = (currentPage - 1) * perPage;

    const [users, totalUsers] = await Promise.all([
      userRepository.findUsers({
        filter,
        skip,
        limit: perPage,
      }),

      userRepository.countUsers(filter),
    ]);

    return {
      users,
      pagination: {
        currentPage,
        limit: perPage,
        totalUsers,
        totalPages: Math.ceil(totalUsers / perPage),
      },
    };
  }

  // Admin: Get user statistics and registration analytics
  async getUserStats() {
    const now = new Date();

    // Include the current month and previous five months
    const startDate = new Date(
      Date.UTC(
        now.getUTCFullYear(),
        now.getUTCMonth() - 5,
        1,
      ),
    );

    const [
      totalUsers,
      roleStats,
      statusStats,
      registrationStats,
    ] = await Promise.all([
      userRepository.countUsers(),
      userRepository.countByRole(),
      userRepository.countByStatus(),
      userRepository.getMonthlyRegistrations(startDate),
    ]);

    // Convert database results into a lookup map
    const registrationMap = new Map(
      registrationStats.map((item) => [
        item._id,
        item.registrations,
      ]),
    );

    // Create all six months, including months with zero registrations
    const monthlyRegistrations = [];

    for (let i = 5; i >= 0; i--) {
      const date = new Date(
        Date.UTC(
          now.getUTCFullYear(),
          now.getUTCMonth() - i,
          1,
        ),
      );

      const yearMonth = [
        date.getUTCFullYear(),
        String(date.getUTCMonth() + 1).padStart(2, "0"),
      ].join("-");

      const month = date.toLocaleString("en-US", {
        month: "short",
        timeZone: "UTC",
      });

      monthlyRegistrations.push({
        yearMonth,
        month,
        registrations: registrationMap.get(yearMonth) || 0,
      });
    }

    const totalRegistrations = monthlyRegistrations.reduce(
      (sum, item) => sum + item.registrations,
      0,
    );

    return {
      totalUsers,
      roleStats,
      statusStats,
      monthlyRegistrations,
      totalRegistrations,
    };
  }

  // Get students assigned to faculty
  async getFacultyStudents(facultyId) {
    const faculty = await userRepository.findById(facultyId);

    if (!faculty) {
      throw new ApiError(404, "Faculty not found");
    }

    if (faculty.role !== "faculty") {
      throw new ApiError(403, "Only faculty can view students");
    }

    const courses = await courseRepository.findByFaculty(facultyId);

    if (!courses.length) {
      return [];
    }

    const studentMap = new Map();

    for (const course of courses) {
      const students = await userRepository.findStudentsByAcademic({
        university: course.university,
        college: course.college,
        department: course.department,
        degree: course.degree,
        semester: course.semester,
      });

      for (const student of students) {
        const studentId = student._id.toString();

        if (!studentMap.has(studentId)) {
          studentMap.set(studentId, {
            _id: student._id,
            fullName: student.fullName,
            email: student.email,
            avatar: student.avatar,
            academic: student.academic,
            courses: [],
          });
        }

        const existingStudent = studentMap.get(studentId);

        const alreadyAdded = existingStudent.courses.some(
          (item) =>
            item._id.toString() === course._id.toString(),
        );

        if (!alreadyAdded) {
          existingStudent.courses.push({
            _id: course._id,
            courseCode: course.courseCode,
            courseName: course.courseName,
            semester: course.semester,
          });
        }
      }
    }

    return Array.from(studentMap.values()).sort((a, b) =>
      a.fullName.localeCompare(b.fullName),
    );
  }

  // Get faculty student details
  async getFacultyStudentDetails(facultyId, studentId) {
    const faculty = await userRepository.findById(facultyId);

    if (!faculty) {
      throw new ApiError(404, "Faculty not found");
    }

    if (faculty.role !== "faculty") {
      throw new ApiError(
        403,
        "Only faculty can view student details",
      );
    }

    const student = await userRepository.findById(studentId);

    if (!student || student.role !== "student") {
      throw new ApiError(404, "Student not found");
    }

    const facultyCourses = await courseRepository.findByFaculty(
      facultyId,
    );

    const studentCourses = facultyCourses.filter((course) => {
      const academic = student.academic;

      return (
        academic?.university === course.university &&
        academic?.college === course.college &&
        academic?.department === course.department &&
        academic?.degree === course.degree &&
        academic?.semester === course.semester
      );
    });

    if (!studentCourses.length) {
      throw new ApiError(
        403,
        "You are not authorized to view this student's details",
      );
    }

    const allGrades = await gradeRepository.findByStudent(studentId);

    const allowedCourseIds = new Set(
      studentCourses.map((course) => course._id.toString()),
    );

    const grades = allGrades
      .filter(
        (item) =>
          item.course &&
          allowedCourseIds.has(item.course._id.toString()),
      )
      .map((item) => ({
        _id: item._id,
        course: item.course,
        internalMarks: item.internalMarks,
        externalMarks: item.externalMarks,
        totalMarks: item.totalMarks,
        grade: item.grade,
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
      }));

    const gradedSubjects = grades.filter(
      (item) =>
        item.totalMarks !== null &&
        item.totalMarks !== undefined,
    );

    const totalMarks = gradedSubjects.reduce(
      (sum, item) => sum + item.totalMarks,
      0,
    );

    const averageMarks = gradedSubjects.length
      ? Number(
          (totalMarks / gradedSubjects.length).toFixed(2),
        )
      : null;

    const maximumMarks = gradedSubjects.length * 100;

    const percentage = maximumMarks
      ? Number(
          ((totalMarks / maximumMarks) * 100).toFixed(2),
        )
      : null;

    return {
      student: {
        _id: student._id,
        fullName: student.fullName,
        email: student.email,
        avatar: student.avatar,
        academic: student.academic,
      },

      courses: studentCourses,

      performance: {
        totalSubjects: studentCourses.length,
        gradedSubjects: gradedSubjects.length,
        totalMarks,
        maximumMarks,
        averageMarks,
        percentage,
      },

      grades,
    };
  }

  // Update own profile
  async updateUser(id, updateData) {
    const allowedUpdates = {
      fullName: updateData.fullName,
      avatar: updateData.avatar,
      academic: updateData.academic,
    };

    Object.keys(allowedUpdates).forEach((key) => {
      if (allowedUpdates[key] === undefined) {
        delete allowedUpdates[key];
      }
    });

    const user = await userRepository.updateById(
      id,
      allowedUpdates,
    );

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return user;
  }

  // Admin: Update user details
  async updateUserByAdmin(id, updateData) {
    const allowedUpdates = {
      fullName: updateData.fullName,
      avatar: updateData.avatar,
      academic: updateData.academic,
    };

    Object.keys(allowedUpdates).forEach((key) => {
      if (allowedUpdates[key] === undefined) {
        delete allowedUpdates[key];
      }
    });

    const user = await userRepository.updateById(
      id,
      allowedUpdates,
    );

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return user;
  }

  // Admin: Change user role
  async updateUserRole(id, role, adminId) {
    const validRoles = Object.values(USER_ROLES);

    if (!validRoles.includes(role)) {
      throw new ApiError(400, "Invalid user role");
    }

    if (id.toString() === adminId.toString()) {
      throw new ApiError(400, "You cannot change your own role");
    }

    const user = await userRepository.findById(id);

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    if (
      user.role === USER_ROLES.SUPER_ADMIN &&
      role !== USER_ROLES.SUPER_ADMIN
    ) {
      const superAdminCount = await userRepository.countUsers({
        role: USER_ROLES.SUPER_ADMIN,
      });

      if (superAdminCount <= 1) {
        throw new ApiError(
          400,
          "Cannot change the role of the last Super Admin",
        );
      }
    }

    return userRepository.updateById(id, { role });
  }

  // Admin: Update user account status
  async updateUserStatus(id, status, adminId) {
    const validStatuses = Object.values(USER_STATUS);

    if (!validStatuses.includes(status)) {
      throw new ApiError(400, "Invalid user status");
    }

    if (id.toString() === adminId.toString()) {
      throw new ApiError(
        400,
        "You cannot change your own account status",
      );
    }

    const user = await userRepository.findById(id);

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    if (
      user.role === USER_ROLES.SUPER_ADMIN &&
      status !== USER_STATUS.ACTIVE
    ) {
      const activeSuperAdminCount = await userRepository.countUsers({
        role: USER_ROLES.SUPER_ADMIN,
        status: USER_STATUS.ACTIVE,
      });

      if (activeSuperAdminCount <= 1) {
        throw new ApiError(
          400,
          "Cannot deactivate the last active Super Admin",
        );
      }
    }

    return userRepository.updateById(id, { status });
  }

  // Admin: Delete user safely
  async deleteUser(id, adminId) {
    if (id.toString() === adminId.toString()) {
      throw new ApiError(
        400,
        "You cannot delete your own account",
      );
    }

    const user = await userRepository.findById(id);

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    if (user.role === USER_ROLES.SUPER_ADMIN) {
      const superAdminCount = await userRepository.countUsers({
        role: USER_ROLES.SUPER_ADMIN,
      });

      if (superAdminCount <= 1) {
        throw new ApiError(
          400,
          "Cannot delete the last Super Admin",
        );
      }
    }

    return userRepository.deleteById(id);
  }
}

export default new UserService();
