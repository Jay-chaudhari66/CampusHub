import classmateRepository from "../repositories/classmate.repository.js";

import userRepository from "../../users/repositories/user.repository.js";

import ApiError from "../../../common/errors/ApiError.js";

class ClassmateService {
  async getClassmates(userId) {
    const user =
      await userRepository.findById(
        userId,
      );

    if (!user) {
      throw new ApiError(
        404,
        "User not found",
      );
    }

    if (user.role !== "student") {
      throw new ApiError(
        403,
        "Only students can view classmates",
      );
    }

    const academic =
      user.academic;

    if (
      !academic?.university ||
      !academic?.college ||
      !academic?.department ||
      !academic?.degree ||
      !academic?.semester
    ) {
      return [];
    }

    return classmateRepository.findClassmates(
      academic,
      userId,
    );
  }
}

export default new ClassmateService();