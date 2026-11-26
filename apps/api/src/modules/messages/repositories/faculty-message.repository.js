
import FacultyMessage from "../models/faculty-message.model.js";

class FacultyMessageRepository {
  async create(messageData) {
    return FacultyMessage.create(messageData);
  }

  async findById(id) {
    return FacultyMessage.findById(id).populate(
      "faculty",
      "fullName email avatar",
    );
  }

  async findByFaculty(facultyId) {
    return FacultyMessage.find({
      faculty: facultyId,
    })
      .populate("faculty", "fullName email avatar")
      .sort({ createdAt: -1 });
  }

  async deleteById(id) {
    return FacultyMessage.findByIdAndDelete(id);
  }
}

export default new FacultyMessageRepository();
