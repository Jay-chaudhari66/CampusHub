import Course from "../models/course.model.js";

class CourseRepository {
  async create(courseData) {
    return Course.create(courseData);
  }

  async findById(id) {
    return Course.findById(id).populate(
      "faculty",
      "fullName email role avatar",
    );
  }

  async findAll(filter = {}) {
    return Course.find(filter)
      .populate(
        "faculty",
        "fullName email role avatar",
      )
      .sort({
        semester: 1,
        courseCode: 1,
      });
  }

  async updateById(id, updateData) {
    return Course.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      },
    ).populate(
      "faculty",
      "fullName email role avatar",
    );
  }

  async deleteById(id) {
    return Course.findByIdAndDelete(id);
  }

  async findByAcademic(academic) {
    return Course.find({
      university: academic.university,
      college: academic.college,
      department: academic.department,
      degree: academic.degree,
      semester: academic.semester,
    })
      .populate(
        "faculty",
        "fullName email role avatar",
      )
      .sort({
        courseCode: 1,
      });
  }

  async findByFaculty(facultyId) {
    return Course.find({
      faculty: facultyId,
    })
      .populate(
        "faculty",
        "fullName email role avatar",
      )
      .sort({
        semester: 1,
        courseCode: 1,
      });
  }
}

export default new CourseRepository();