import catchAsync from "../../../common/utils/catchAsync.js";
import sendResponse from "../../../common/utils/sendResponse.js";
import clubService from "../services/club.service.js";

const createClub = catchAsync(
  async (req, res) => {
    const club =
      await clubService.createClub(
        req.body,
        req.user._id,
      );

    sendResponse(res, {
      statusCode: 201,
      message: "Club created successfully",
      data: club,
    });
  },
);

const getAllClubs = catchAsync(
  async (req, res) => {
    const clubs =
      await clubService.getAllClubs();

    sendResponse(res, {
      message:
        "Clubs retrieved successfully",
      data: clubs,
    });
  },
);

const getClubById = catchAsync(
  async (req, res) => {
    const club =
      await clubService.getClubById(
        req.params.id,
      );

    sendResponse(res, {
      message:
        "Club retrieved successfully",
      data: club,
    });
  },
);

const updateClub = catchAsync(
  async (req, res) => {
    const club =
      await clubService.updateClub(
        req.params.id,
        req.body,
      );

    sendResponse(res, {
      message: "Club updated successfully",
      data: club,
    });
  },
);

const deleteClub = catchAsync(
  async (req, res) => {
    await clubService.deleteClub(
      req.params.id,
    );

    sendResponse(res, {
      message: "Club deleted successfully",
    });
  },
);

const joinClub = catchAsync(
  async (req, res) => {
    const club =
      await clubService.joinClub(
        req.params.id,
        req.user._id,
      );

    sendResponse(res, {
      message:
        "You joined the club successfully",
      data: club,
    });
  },
);

const leaveClub = catchAsync(
  async (req, res) => {
    const club =
      await clubService.leaveClub(
        req.params.id,
        req.user._id,
      );

    sendResponse(res, {
      message:
        "You left the club successfully",
      data: club,
    });
  },
);

const getMyClubs = catchAsync(
  async (req, res) => {
    const clubs =
      await clubService.getMyClubs(
        req.user._id,
      );

    sendResponse(res, {
      message:
        "My clubs retrieved successfully",
      data: clubs,
    });
  },
);

export default {
  createClub,
  getAllClubs,
  getClubById,
  updateClub,
  deleteClub,
  joinClub,
  leaveClub,
  getMyClubs,
};