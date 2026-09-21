import catchAsync from "../../../common/utils/catchAsync.js";

import sendResponse from "../../../common/utils/sendResponse.js";

import academicService from "../services/academic.service.js";

const createAcademic = catchAsync(
  async (req, res) => {
    const academic =
      await academicService.createAcademic(
        req.body,
      );

    sendResponse(res, {
      statusCode: 201,
      message: "Academic record created successfully",
      data: academic,
    });
  },
);

const getAcademicById = catchAsync(
  async (req, res) => {
    const academic =
      await academicService.getAcademicById(
        req.params.id,
      );

    sendResponse(res, {
      message: "Academic record retrieved successfully",
      data: academic,
    });
  },
);

const getAllAcademics = catchAsync(
  async (req, res) => {
    const academics =
      await academicService.getAllAcademics();

    sendResponse(res, {
      message: "Academic records retrieved successfully",
      data: academics,
    });
  },
);

const getByUniversity = catchAsync(
  async (req, res) => {
    const academics =
      await academicService.getByUniversity(
        req.params.university,
      );

    sendResponse(res, {
      message: "Academic records retrieved successfully",
      data: academics,
    });
  },
);

const getByCollege = catchAsync(
  async (req, res) => {
    const academics =
      await academicService.getByCollege(
        req.params.college,
      );

    sendResponse(res, {
      message: "Academic records retrieved successfully",
      data: academics,
    });
  },
);

const getByDepartment = catchAsync(
  async (req, res) => {
    const academics =
      await academicService.getByDepartment(
        req.params.department,
      );

    sendResponse(res, {
      message: "Academic records retrieved successfully",
      data: academics,
    });
  },
);

const updateAcademic = catchAsync(
  async (req, res) => {
    const academic =
      await academicService.updateAcademic(
        req.params.id,
        req.body,
      );

    sendResponse(res, {
      message: "Academic record updated successfully",
      data: academic,
    });
  },
);

const deleteAcademic = catchAsync(
  async (req, res) => {
    await academicService.deleteAcademic(
      req.params.id,
    );

    sendResponse(res, {
      message: "Academic record deleted successfully",
    });
  },
);

export default {
  createAcademic,
  getAcademicById,
  getAllAcademics,
  getByUniversity,
  getByCollege,
  getByDepartment,
  updateAcademic,
  deleteAcademic,
};