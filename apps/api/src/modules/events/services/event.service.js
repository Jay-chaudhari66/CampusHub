import eventRepository from "../repositories/event.repository.js";

import userRepository from "../../users/repositories/user.repository.js";

import notificationService from "../../notifications/services/notification.service.js";

import ApiError from "../../../common/errors/ApiError.js";

import {
  USER_ROLES,
} from "../../users/constants/user.constants.js";

import {
  NOTIFICATION_TYPES,
  NOTIFICATION_PRIORITY,
} from "../../notifications/constants/notification.constants.js";

class EventService {
  async createEvent(eventData, userId) {
    const event =
      await eventRepository.create({
        ...eventData,
        organizer: userId,
      });

    // Find all students
    const students =
      await userRepository.findAll({
        role: USER_ROLES.STUDENT,
      });

    // Create notification for every student
    await Promise.all(
      students.map((student) =>
        notificationService.createNotification({
          recipient: student._id,
          title: "New Campus Event",
          message: `${event.title} has been added to the campus calendar.`,
          type: NOTIFICATION_TYPES.EVENT,
          priority:
            NOTIFICATION_PRIORITY.NORMAL,
          relatedId: event._id,
          relatedModel: "Event",
        }),
      ),
    );

    return event;
  }

  async getEventById(id) {
    const event =
      await eventRepository.findById(id);

    if (!event) {
      throw new ApiError(
        404,
        "Event not found",
      );
    }

    return event;
  }

  async getAllEvents(filter = {}) {
    return eventRepository.findAll(filter);
  }

  async updateEvent(
    id,
    updateData,
    userId,
    userRole,
  ) {
    const event =
      await eventRepository.findById(id);

    if (!event) {
      throw new ApiError(
        404,
        "Event not found",
      );
    }

    const isSuperAdmin =
      userRole === "super_admin";

    const isOrganizer =
      event.organizer?._id?.toString() ===
      userId.toString();

    if (!isSuperAdmin && !isOrganizer) {
      throw new ApiError(
        403,
        "You do not have permission to update this event",
      );
    }

    const allowedUpdates = {
      title: updateData.title,
      description: updateData.description,
      date: updateData.date,
      startTime: updateData.startTime,
      endTime: updateData.endTime,
      location: updateData.location,
      category: updateData.category,
      status: updateData.status,
    };

    return eventRepository.updateById(
      id,
      allowedUpdates,
    );
  }

  async deleteEvent(
    id,
    userId,
    userRole,
  ) {
    const event =
      await eventRepository.findById(id);

    if (!event) {
      throw new ApiError(
        404,
        "Event not found",
      );
    }

    const isSuperAdmin =
      userRole === "super_admin";

    const isOrganizer =
      event.organizer?._id?.toString() ===
      userId.toString();

    if (!isSuperAdmin && !isOrganizer) {
      throw new ApiError(
        403,
        "You do not have permission to delete this event",
      );
    }

    return eventRepository.deleteById(id);
  }
}

export default new EventService();