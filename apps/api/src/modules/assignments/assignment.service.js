
import assignmentRepository from "./assignment.repository.js";
import courseRepository from "../courses/repositories/course.repository.js";
import userRepository from "../users/repositories/user.repository.js";
import ApiError from "../../common/errors/ApiError.js";

class AssignmentService {
  async verifyFacultyCourse(facultyId, courseId) {
    const faculty = await userRepository.findById(facultyId);

    if (!faculty) {
      throw new ApiError(404, "Faculty not found");
    }

    if (faculty.role !== "faculty") {
      throw new ApiError(403, "Only faculty can manage assignments");
    }

    const course = await courseRepository.findById(courseId);

    if (!course) {
      throw new ApiError(404, "Course not found");
    }

    const isAssigned = course.faculty.some(
      (facultyMember) =>
        facultyMember?._id?.toString() === facultyId.toString(),
    );

    if (!isAssigned) {
      throw new ApiError(403, "You are not assigned to this course");
    }

    return course;
  }

  async createAssignment(assignmentData, facultyId) {
    const course = await this.verifyFacultyCourse(
      facultyId,
      assignmentData.course,
    );

    const dueDate = new Date(assignmentData.dueDate);

    if (Number.isNaN(dueDate.getTime())) {
      throw new ApiError(400, "Invalid assignment due date");
    }

    if (dueDate <= new Date()) {
      throw new ApiError(400, "Assignment due date must be in the future");
    }

    return assignmentRepository.create({
      title: assignmentData.title,
      description: assignmentData.description,
      instructions: assignmentData.instructions,
      course: course._id,
      faculty: facultyId,
      dueDate,
      totalMarks: assignmentData.totalMarks,
      attachment: assignmentData.attachment,
      status: assignmentData.status || "published",
    });
  }

  async getFacultyAssignments(facultyId) {
    const faculty = await userRepository.findById(facultyId);

    if (!faculty) {
      throw new ApiError(404, "Faculty not found");
    }

    if (faculty.role !== "faculty") {
      throw new ApiError(403, "Only faculty can view assignments");
    }

    return assignmentRepository.findByFaculty(facultyId);
  }

  // Get published assignments for the logged-in student
  async getStudentAssignments(studentId) {
    const student = await userRepository.findById(studentId);

    if (!student) {
      throw new ApiError(404, "Student not found");
    }

    if (student.role !== "student") {
      throw new ApiError(403, "Only students can view student assignments");
    }

    const academic = student.academic;

    if (
      !academic ||
      !academic.university ||
      !academic.college ||
      !academic.department ||
      !academic.degree ||
      !academic.semester
    ) {
      throw new ApiError(
        400,
        "Complete your academic profile to view assignments",
      );
    }

    const courses = await courseRepository.findByAcademic(academic);

    if (!courses.length) {
      return [];
    }

    const courseIds = courses.map((course) => course._id);

    return assignmentRepository.findPublishedByCourses(courseIds);
  }

  async getCourseAssignments(courseId, facultyId) {
    await this.verifyFacultyCourse(facultyId, courseId);

    return assignmentRepository.findByFacultyAndCourse(
      facultyId,
      courseId,
    );
  }

  async getAssignmentById(id, facultyId) {
    const assignment = await assignmentRepository.findById(id);

    if (!assignment) {
      throw new ApiError(404, "Assignment not found");
    }

    await this.verifyFacultyCourse(
      facultyId,
      assignment.course._id,
    );

    if (assignment.faculty._id.toString() !== facultyId.toString()) {
      throw new ApiError(
        403,
        "You are not authorized to access this assignment",
      );
    }

    return assignment;
  }

  async updateAssignment(id, updateData, facultyId) {
    const assignment = await this.getAssignmentById(id, facultyId);

    const allowedUpdates = {
      title: updateData.title,
      description: updateData.description,
      instructions: updateData.instructions,
      dueDate: updateData.dueDate,
      totalMarks: updateData.totalMarks,
      attachment: updateData.attachment,
      status: updateData.status,
    };

    Object.keys(allowedUpdates).forEach((key) => {
      if (allowedUpdates[key] === undefined) {
        delete allowedUpdates[key];
      }
    });

    if (allowedUpdates.dueDate !== undefined) {
      const dueDate = new Date(allowedUpdates.dueDate);

      if (Number.isNaN(dueDate.getTime())) {
        throw new ApiError(400, "Invalid assignment due date");
      }

      if (dueDate <= new Date() && assignment.status !== "closed") {
        throw new ApiError(
          400,
          "Assignment due date must be in the future",
        );
      }

      allowedUpdates.dueDate = dueDate;
    }

    return assignmentRepository.updateById(id, allowedUpdates);
  }

  async deleteAssignment(id, facultyId) {
    await this.getAssignmentById(id, facultyId);

    return assignmentRepository.deleteById(id);
  }
}

export default new AssignmentService();
