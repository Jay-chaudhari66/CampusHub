import Grade from "../models/grade.model.js";

class GradeRepository {
  async create(gradeData) {
    return Grade.create(gradeData);
  }

  async findById(id) {
    return Grade.findById(id)
      .populate(
        "student",
        "fullName email role academic",
      )
      .populate(
        "course",
        "courseCode courseName department degree semester",
      );
  }

  async findByStudent(studentId) {
    return Grade.find({
      student: studentId,
    })
      .populate(
        "course",
        "courseCode courseName department degree semester",
      )
      .sort({
        createdAt: -1,
      });
  }

  async findByCourse(courseId) {
    return Grade.find({
      course: courseId,
    })
      .populate(
        "student",
        "fullName email role academic",
      )
      .sort({
        "student.fullName": 1,
      });
  }

  async findByStudentAndCourse(
    studentId,
    courseId,
  ) {
    return Grade.findOne({
      student: studentId,
      course: courseId,
    });
  }

  async updateById(id, updateData) {
    return Grade.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      },
    )
      .populate(
        "student",
        "fullName email role academic",
      )
      .populate(
        "course",
        "courseCode courseName department degree semester",
      );
  }

  async deleteById(id) {
    return Grade.findByIdAndDelete(id);
  }
}

export default new GradeRepository();