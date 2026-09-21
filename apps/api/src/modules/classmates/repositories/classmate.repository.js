import User from "../../users/models/user.model.js";

class ClassmateRepository {
  async findClassmates(
    academic,
    currentUserId,
  ) {
    return User.find({
      _id: {
        $ne: currentUserId,
      },

      role: "student",

      "academic.university":
        academic.university,

      "academic.college":
        academic.college,

      "academic.department":
        academic.department,

      "academic.degree":
        academic.degree,

      "academic.semester":
        academic.semester,
    })
      .select(
        "fullName avatar academic",
      )
      .sort({
        fullName: 1,
      });
  }
}

export default new ClassmateRepository();