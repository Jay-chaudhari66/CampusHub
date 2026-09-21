import Academic from "../models/academic.model.js";

class AcademicRepository {
  async create(academicData) {
    return Academic.create(academicData);
  }

  async findById(id) {
    return Academic.findById(id);
  }

  async findAll(filter = {}) {
    return Academic.find(filter).sort({
      university: 1,
      college: 1,
      department: 1,
      degree: 1,
    });
  }

  async findByUniversity(university) {
    return Academic.find({
      university,
      isActive: true,
    }).sort({
      college: 1,
      department: 1,
      degree: 1,
    });
  }

  async findByCollege(college) {
    return Academic.find({
      college,
      isActive: true,
    }).sort({
      department: 1,
      degree: 1,
    });
  }

  async findByDepartment(department) {
    return Academic.find({
      department,
      isActive: true,
    }).sort({
      degree: 1,
    });
  }

  async updateById(id, updateData) {
    return Academic.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      },
    );
  }

  async deleteById(id) {
    return Academic.findByIdAndDelete(id);
  }
}

export default new AcademicRepository();