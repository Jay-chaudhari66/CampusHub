import User from "../models/user.model.js";

class UserRepository {
  async create(userData) {
    return User.create(userData);
  }

  async findById(id) {
    return User.findById(id);
  }

  async findByEmail(email) {
    return User.findOne({ email }).select("+password");
  }

  async findAll(filter = {}) {
    return User.find(filter);
  }

  async findStudentsByAcademic(academic) {
    return User.find({
      role: "student",
      "academic.university": academic.university,
      "academic.college": academic.college,
      "academic.department": academic.department,
      "academic.degree": academic.degree,
      "academic.semester": academic.semester,
    })
      .select("_id fullName email avatar academic")
      .sort({ fullName: 1 });
  }

  async updateById(id, updateData) {
    return User.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      },
    );
  }

  async deleteById(id) {
    return User.findByIdAndDelete(id);
  }

  async existsByEmail(email) {
    return User.exists({ email });
  }
}

export default new UserRepository();