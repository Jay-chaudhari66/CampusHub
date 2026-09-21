import academicRepository from "../repositories/academic.repository.js";

import ApiError from "../../../common/errors/ApiError.js";

class AcademicService {
  async createAcademic(academicData) {
    if (
      !academicData.university ||
      !academicData.college ||
      !academicData.department ||
      !academicData.degree ||
      !academicData.semesters
    ) {
      throw new ApiError(
        400,
        "University, college, department, degree and semesters are required",
      );
    }

    return academicRepository.create(
      academicData,
    );
  }

  async getAcademicById(id) {
    const academic =
      await academicRepository.findById(id);

    if (!academic) {
      throw new ApiError(
        404,
        "Academic record not found",
      );
    }

    return academic;
  }

  async getAllAcademics() {
    return academicRepository.findAll({
      isActive: true,
    });
  }

  async getByUniversity(university) {
    return academicRepository.findByUniversity(
      university,
    );
  }

  async getByCollege(college) {
    return academicRepository.findByCollege(
      college,
    );
  }

  async getByDepartment(department) {
    return academicRepository.findByDepartment(
      department,
    );
  }

  async updateAcademic(id, updateData) {
    const academic =
      await academicRepository.updateById(
        id,
        updateData,
      );

    if (!academic) {
      throw new ApiError(
        404,
        "Academic record not found",
      );
    }

    return academic;
  }

  async deleteAcademic(id) {
    const academic =
      await academicRepository.deleteById(id);

    if (!academic) {
      throw new ApiError(
        404,
        "Academic record not found",
      );
    }

    return academic;
  }
}

export default new AcademicService();