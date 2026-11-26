
import Assignment from "./assignment.model.js";

class AssignmentRepository {
  async create(assignmentData) {
    return Assignment.create(assignmentData);
  }

  async findById(id) {
    return Assignment.findById(id)
      .populate(
        "faculty",
        "fullName email role",
      )
      .populate(
        "course",
        "courseCode courseName department degree semester",
      );
  }

  async findByFaculty(facultyId) {
    return Assignment.find({
      faculty: facultyId,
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
    return Assignment.find({
      course: courseId,
    })
      .populate(
        "faculty",
        "fullName email role",
      )
      .populate(
        "course",
        "courseCode courseName department degree semester",
      )
      .sort({
        dueDate: 1,
      });
  }

  async findByFacultyAndCourse(
    facultyId,
    courseId,
  ) {
    return Assignment.find({
      faculty: facultyId,
      course: courseId,
    })
      .populate(
        "course",
        "courseCode courseName department degree semester",
      )
      .sort({
        createdAt: -1,
      });
  }

  // Get published assignments for student courses
  async findPublishedByCourses(courseIds) {
    return Assignment.find({
      course: {
        $in: courseIds,
      },
      status: "published",
    })
      .populate(
        "faculty",
        "fullName email role",
      )
      .populate(
        "course",
        "courseCode courseName department degree semester",
      )
      .sort({
        dueDate: 1,
      });
  }

  async updateById(id, updateData) {
    return Assignment.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      },
    )
      .populate(
        "faculty",
        "fullName email role",
      )
      .populate(
        "course",
        "courseCode courseName department degree semester",
      );
  }

  async deleteById(id) {
    return Assignment.findByIdAndDelete(id);
  }
}

export default new AssignmentRepository();
