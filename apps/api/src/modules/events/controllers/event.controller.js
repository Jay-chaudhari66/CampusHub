import catchAsync from "../../../common/utils/catchAsync.js";
import sendResponse from "../../../common/utils/sendResponse.js";
import eventService from "../services/event.service.js";

const createEvent = catchAsync(async (req, res) => {
  const event = await eventService.createEvent(
    req.body,
    req.user._id,
  );

  sendResponse(res, {
    statusCode: 201,
    message: "Event created successfully",
    data: event,
  });
});

const getEventById = catchAsync(async (req, res) => {
  const event =
    await eventService.getEventById(
      req.params.id,
    );

  sendResponse(res, {
    message: "Event retrieved successfully",
    data: event,
  });
});

const getAllEvents = catchAsync(async (req, res) => {
  const events =
    await eventService.getAllEvents();

  sendResponse(res, {
    message: "Events retrieved successfully",
    data: events,
  });
});

const updateEvent = catchAsync(async (req, res) => {
  const event =
    await eventService.updateEvent(
      req.params.id,
      req.body,
      req.user._id,
      req.user.role,
    );

  sendResponse(res, {
    message: "Event updated successfully",
    data: event,
  });
});

const deleteEvent = catchAsync(async (req, res) => {
  await eventService.deleteEvent(
    req.params.id,
    req.user._id,
    req.user.role,
  );

  sendResponse(res, {
    message: "Event deleted successfully",
  });
});

export default {
  createEvent,
  getEventById,
  getAllEvents,
  updateEvent,
  deleteEvent,
};