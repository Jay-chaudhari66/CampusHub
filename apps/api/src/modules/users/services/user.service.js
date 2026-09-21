import userRepository from "../repositories/user.repository.js";
import courseRepository from "../../courses/repositories/course.repository.js";
import ApiError from "../../../common/errors/ApiError.js";

class UserService {
  async createUser(userData) {
    // Check if email already exists
    const emailExists =
      await userRepository.existsByEmail(
        userData.email,
      );

    if (emailExists) {
      throw new ApiError(
        409,
        "Email already exists",
      );
    }

    // Create user
    const user =
      await userRepository.create(userData);

    return user;
  }

  async getUserById(id) {
    const user =
      await userRepository.findById(id);

    if (!user) {
      throw new ApiError(
        404,
        "User not found",
      );
    }

    return user;
  }

  async getUserByEmail(email) {
    const user =
      await userRepository.findByEmail(email);

    return user;
  }

  async getAllUsers() {
    return userRepository.findAll();
  }

  async getFacultyStudents(facultyId) {
    const faculty =
      await userRepository.findById(facultyId);

    if (!faculty) {
      throw new ApiError(
        404,
        "Faculty not found",
      );
    }

    if (faculty.role !== "faculty") {
      throw new ApiError(
        403,
        "Only faculty can view students",
      );
    }

    const courses =
      await courseRepository.findByFaculty(
        facultyId,
      );

    if (!courses.length) {
      return [];
    }

    const studentMap = new Map();

    for (const course of courses) {
      const students =
        await userRepository.findStudentsByAcademic({
          university: course.university,
          college: course.college,
          department: course.department,
          degree: course.degree,
          semester: course.semester,
        });

      for (const student of students) {
        const studentId =
          student._id.toString();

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

        const existingStudent =
          studentMap.get(studentId);

        const alreadyAdded =
          existingStudent.courses.some(
            (item) =>
              item._id.toString() ===
              course._id.toString(),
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

    return Array.from(studentMap.values()).sort(
      (a, b) =>
        a.fullName.localeCompare(b.fullName),
    );
  }

  async updateUser(id, updateData) {
    const allowedUpdates = {
      fullName: updateData.fullName,
      avatar: updateData.avatar,
      academic: updateData.academic,
    };

    // Remove undefined fields
    Object.keys(allowedUpdates).forEach(
      (key) => {
        if (allowedUpdates[key] === undefined) {
          delete allowedUpdates[key];
        }
      },
    );

    const user =
      await userRepository.updateById(
        id,
        allowedUpdates,
      );

    if (!user) {
      throw new ApiError(
        404,
        "User not found",
      );
    }

    return user;
  }

  async deleteUser(id) {
    const user =
      await userRepository.deleteById(id);

    if (!user) {
      throw new ApiError(
        404,
        "User not found",
      );
    }

    return user;
  }
}

export default new UserService();