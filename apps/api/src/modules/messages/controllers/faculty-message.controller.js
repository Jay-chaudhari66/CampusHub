
import catchAsync from "../../../common/utils/catchAsync.js";
import sendResponse from "../../../common/utils/sendResponse.js";

import facultyMessageService from "../services/faculty-message.service.js";

const createMessage = catchAsync(async (req, res) => {
  const message = await facultyMessageService.createMessage(
    req.body,
    req.user._id,
  );

  sendResponse(res, {
    statusCode: 201,
    message: "Message sent successfully",
    data: message,
  });
});

const getMyMessages = catchAsync(async (req, res) => {
  const messages = await facultyMessageService.getMyMessages(
    req.user._id,
  );

  sendResponse(res, {
    message: "Messages retrieved successfully",
    data: messages,
  });
});

export default {
  createMessage,
  getMyMessages,
};
