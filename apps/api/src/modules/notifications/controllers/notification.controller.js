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

/*
 * =========================
 * TEST NOTIFICATION
 * =========================
 */

const createTestNotification = catchAsync(
  async (req, res) => {
    const notification =
      await notificationService.createNotification({
        recipient: req.user._id,

        title:
          'CampusHub Test Notification',

        message:
          'This is a test notification. If everything is working, you should hear the notification sound.',

        type: 'system',

        priority: 'normal',
      })

    sendResponse(res, {
      message:
        'Test notification created successfully',

      data: notification,
    })
  },
)

export default {
  getNotifications,
  getNotificationById,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  createTestNotification,
}