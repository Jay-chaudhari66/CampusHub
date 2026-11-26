
import facultyMessageRepository from "../repositories/faculty-message.repository.js";

import courseRepository from "../../courses/repositories/course.repository.js";
import userRepository from "../../users/repositories/user.repository.js";
import notificationService from "../../notifications/services/notification.service.js";

import ApiError from "../../../common/errors/ApiError.js";

import {
  NOTIFICATION_TYPES,
  NOTIFICATION_PRIORITY,
} from "../../notifications/constants/notification.constants.js";

class FacultyMessageService {
  async createMessage(messageData, facultyId) {
    const { title, message } = messageData;

    if (!title || !message) {
      throw new ApiError(
        400,
        "Message title and content are required",
      );
    }

    // Find courses assigned to this faculty
    const courses = await courseRepository.findByFaculty(facultyId);

    if (!courses.length) {
      throw new ApiError(
        400,
        "You do not have any assigned courses",
      );
    }

    // Find students from all assigned courses
    const studentMap = new Map();

    for (const course of courses) {
      const students =
        await userRepository.findStudentsByAcademic(course);

      for (const student of students) {
        studentMap.set(student._id.toString(), student);
      }
    }

    const students = Array.from(studentMap.values());

    if (!students.length) {
      throw new ApiError(
        404,
        "No students found in your assigned courses",
      );
    }

    // Save faculty message
    const facultyMessage =
      await facultyMessageRepository.create({
        faculty: facultyId,
        title,
        message,
        recipientCount: students.length,
      });

    // Create notification for each student
    await Promise.all(
      students.map((student) =>
        notificationService.createNotification({
          recipient: student._id,
          title,
          message,
          type: NOTIFICATION_TYPES.ANNOUNCEMENT,
          priority: NOTIFICATION_PRIORITY.NORMAL,
          relatedId: facultyMessage._id,
          relatedModel: "FacultyMessage",
        }),
      ),
    );

    return facultyMessage;
  }

  async getMyMessages(facultyId) {
    return facultyMessageRepository.findByFaculty(facultyId);
  }
}

export default new FacultyMessageService();
