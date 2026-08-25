import notificationRepository from '../repositories/notification.repository.js'
import ApiError from '../../../common/errors/ApiError.js'

class NotificationService {
  async createNotification(notificationData) {
    return notificationRepository.create(
      notificationData,
    )
  }

  async getUserNotifications(userId) {
    return notificationRepository.findByRecipient(
      userId,
    )
  }

  async getNotificationById(id, userId) {
    const notification =
      await notificationRepository.findById(id)

    if (!notification) {
      throw new ApiError(
        404,
        'Notification not found',
      )
    }

    if (
      notification.recipient.toString() !==
      userId.toString()
    ) {
      throw new ApiError(
        403,
        'You do not have permission to access this notification',
      )
    }

    return notification
  }

  async markAsRead(id, userId) {
    const notification =
      await this.getNotificationById(
        id,
        userId,
      )

    if (!notification.isRead) {
      return notificationRepository.markAsRead(
        id,
      )
    }

    return notification
  }

  async markAllAsRead(userId) {
    return notificationRepository.markAllAsRead(
      userId,
    )
  }

  async deleteNotification(id, userId) {
    await this.getNotificationById(
      id,
      userId,
    )

    await notificationRepository.deleteById(
      id,
    )
  }
}

export default new NotificationService()