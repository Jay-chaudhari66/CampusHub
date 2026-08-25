import catchAsync from '../../../common/utils/catchAsync.js'
import sendResponse from '../../../common/utils/sendResponse.js'

import notificationService from '../services/notification.service.js'

const getNotifications = catchAsync(
  async (req, res) => {
    const notifications =
      await notificationService.getUserNotifications(
        req.user._id,
      )

    sendResponse(res, {
      message:
        'Notifications retrieved successfully',
      data: notifications,
    })
  },
)

const getNotificationById = catchAsync(
  async (req, res) => {
    const notification =
      await notificationService.getNotificationById(
        req.params.id,
        req.user._id,
      )

    sendResponse(res, {
      message:
        'Notification retrieved successfully',
      data: notification,
    })
  },
)

const markAsRead = catchAsync(
  async (req, res) => {
    const notification =
      await notificationService.markAsRead(
        req.params.id,
        req.user._id,
      )

    sendResponse(res, {
      message:
        'Notification marked as read',
      data: notification,
    })
  },
)

const markAllAsRead = catchAsync(
  async (req, res) => {
    const result =
      await notificationService.markAllAsRead(
        req.user._id,
      )

    sendResponse(res, {
      message:
        'All notifications marked as read',
      data: result,
    })
  },
)

const deleteNotification = catchAsync(
  async (req, res) => {
    await notificationService.deleteNotification(
      req.params.id,
      req.user._id,
    )

    sendResponse(res, {
      message:
        'Notification deleted successfully',
    })
  },
)

export default {
  getNotifications,
  getNotificationById,
  markAsRead,
  markAllAsRead,
  deleteNotification,
}