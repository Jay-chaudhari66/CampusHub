import catchAsync from "../../../common/utils/catchAsync.js";

import sendResponse from "../../../common/utils/sendResponse.js";

import classmateService from "../services/classmate.service.js";

const getClassmates = catchAsync(
  async (req, res) => {
    const classmates =
      await classmateService.getClassmates(
        req.user._id,
      );

    sendResponse(res, {
      message:
        "Classmates retrieved successfully",
      data: classmates,
    });
  },
);

export default {
  getClassmates,
};