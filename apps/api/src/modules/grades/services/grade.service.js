import gradeRepository from "../repositories/grade.repository.js";
import courseRepository from "../../courses/repositories/course.repository.js";
import userRepository from "../../users/repositories/user.repository.js";
import ApiError from "../../../common/errors/ApiError.js";

class GradeService {
  async createGrade(gradeData, facultyId) {
    const faculty = await userRepository.findById(facultyId);

    if (!faculty) {
      throw new ApiError(404, "Faculty not found");
    }

    if (faculty.role !== "faculty") {
      throw new ApiError(
        403,
        "Only faculty can create grades",
      );
    }

    const course = await courseRepository.findById(
      gradeData.course,
    );

    if (!course) {
      throw new ApiError(404, "Course not found");
    }

    const isAssigned = course.faculty.some(
      (facultyMember) =>
        facultyMember?._id?.toString() ===
        facultyId.toString(),
    );

    if (!isAssigned) {
      throw new ApiError(
        403,
        "You are not assigned to this course",
      );
    }

    const student = await userRepository.findById(
      gradeData.student,
    );

    if (!student) {
      throw new ApiError(404, "Student not found");
    }

    if (student.role !== "student") {
      throw new ApiError(
        400,
        "Grades can only be assigned to students",
      );
    }

    const existingGrade =
      await gradeRepository.findByStudentAndCourse(
        gradeData.student,
        gradeData.course,
      );

    if (existingGrade) {
      throw new ApiError(
        409,
        "Grade already exists for this student and course",
      );
    }

    const grade = await gradeRepository.create(
      gradeData,
    );

    return grade;
  }

  async getGradeById(id) {
    const grade =
      await gradeRepository.findById(id);

    if (!grade) {
      throw new ApiError(404, "Grade not found");
    }

    return grade;
  }

  async getStudentGrades(studentId) {
    return gradeRepository.findByStudent(
      studentId,
    );
  }

  async getCourseGrades(courseId, facultyId) {
    const faculty = await userRepository.findById(
      facultyId,
    );

    if (!faculty) {
      throw new ApiError(404, "Faculty not found");
    }

    if (faculty.role !== "faculty") {
      throw new ApiError(
        403,
        "Only faculty can view course grades",
      );
    }

    const course =
      await courseRepository.findById(courseId);

    if (!course) {
      throw new ApiError(404, "Course not found");
    }

    const isAssigned = course.faculty.some(
      (facultyMember) =>
        facultyMember?._id?.toString() ===
        facultyId.toString(),
    );

    if (!isAssigned) {
      throw new ApiError(
        403,
        "You are not assigned to this course",
      );
    }

    return gradeRepository.findByCourse(courseId);
  }

  async getCourseStudents(facultyId, courseId) {
    const faculty = await userRepository.findById(
      facultyId,
    );

    if (!faculty) {
      throw new ApiError(404, "Faculty not found");
    }

    if (faculty.role !== "faculty") {
      throw new ApiError(
        403,
        "Only faculty can view course students",
      );
    }

    const course =
      await courseRepository.findById(courseId);

    if (!course) {
      throw new ApiError(404, "Course not found");
    }

    /*
     * course.faculty is populated by the repository,
     * so compare against facultyMember._id.
     */
    const isAssigned = course.faculty.some(
      (facultyMember) =>
        facultyMember?._id?.toString() ===
        facultyId.toString(),
    );

    if (!isAssigned) {
      throw new ApiError(
        403,
        "You are not assigned to this course",
      );
    }

    const students =
      await userRepository.findStudentsByAcademic({
        university: course.university,
        college: course.college,
        department: course.department,
        degree: course.degree,
        semester: course.semester,
      });

    const grades =
      await gradeRepository.findByCourse(courseId);

    const gradeMap = new Map(
      grades.map((grade) => [
        grade.student._id.toString(),
        grade,
      ]),
    );

    return students.map((student) => ({
      student,
      grade:
        gradeMap.get(
          student._id.toString(),
        ) || null,
    }));
  }

  async updateGrade(id, updateData, facultyId) {
    const grade =
      await gradeRepository.findById(id);

    if (!grade) {
      throw new ApiError(404, "Grade not found");
    }

    const course =
      await courseRepository.findById(
        grade.course._id,
      );

    if (!course) {
      throw new ApiError(404, "Course not found");
    }

    const isAssigned = course.faculty.some(
      (facultyMember) =>
        facultyMember?._id?.toString() ===
        facultyId.toString(),
    );

    if (!isAssigned) {
      throw new ApiError(
        403,
        "You are not assigned to this course",
      );
    }

    const allowedUpdates = {
      internalMarks: updateData.internalMarks,
      externalMarks: updateData.externalMarks,
      totalMarks: updateData.totalMarks,
      grade: updateData.grade,
    };

    Object.keys(allowedUpdates).forEach(
      (key) => {
        if (
          allowedUpdates[key] === undefined
        ) {
          delete allowedUpdates[key];
        }
      },
    );

    return gradeRepository.updateById(
      id,
      allowedUpdates,
    );
  }

  async deleteGrade(id, facultyId) {
    const grade =
      await gradeRepository.findById(id);

    if (!grade) {
      throw new ApiError(404, "Grade not found");
    }

    const course =
      await courseRepository.findById(
        grade.course._id,
      );

    if (!course) {
      throw new ApiError(404, "Course not found");
    }

    const isAssigned = course.faculty.some(
      (facultyMember) =>
        facultyMember?._id?.toString() ===
        facultyId.toString(),
    );

    if (!isAssigned) {
      throw new ApiError(
        403,
        "You are not assigned to this course",
      );
    }

    return gradeRepository.deleteById(id);
  }
}

export default new GradeService();