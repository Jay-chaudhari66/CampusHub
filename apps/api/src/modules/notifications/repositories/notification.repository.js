import Notification from '../models/notification.model.js'

class NotificationRepository {
  async create(notificationData) {
    return Notification.create(
      notificationData,
    )
  }

  async findById(id) {
    return Notification.findById(id)
  }

  async findByRecipient(recipientId) {
    return Notification.find({
      recipient: recipientId,
    }).sort({
      createdAt: -1,
    })
  }

  async findUnreadByRecipient(recipientId) {
    return Notification.find({
      recipient: recipientId,
      isRead: false,
    }).sort({
      createdAt: -1,
    })
  }

  async markAsRead(id) {
    return Notification.findByIdAndUpdate(
      id,
      {
        isRead: true,
      },
      {
        new: true,
      },
    )
  }

  async markAllAsRead(recipientId) {
    return Notification.updateMany(
      {
        recipient: recipientId,
        isRead: false,
      },
      {
        $set: {
          isRead: true,
        },
      },
    )
  }

  async deleteById(id) {
    return Notification.findByIdAndDelete(id)
  }
}

export default new NotificationRepository()