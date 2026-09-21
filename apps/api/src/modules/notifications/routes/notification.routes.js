import { Router } from 'express'

import notificationController from '../controllers/notification.controller.js'

import protect from '../../../common/middleware/protect.js'

const router = Router()

/*
 * All notification routes require authentication.
 */

/*
 * Get all notifications
 */
router.get(
  '/',
  protect,
  notificationController.getNotifications,
)

/*
 * Create test notification
 */
router.post(
  '/test',
  protect,
  notificationController.createTestNotification,
)

/*
 * Get notification by ID
 */
router.get(
  '/:id',
  protect,
  notificationController.getNotificationById,
)

/*
 * Mark all notifications as read
 */
router.patch(
  '/read-all',
  protect,
  notificationController.markAllAsRead,
)

/*
 * Mark one notification as read
 */
router.patch(
  '/:id/read',
  protect,
  notificationController.markAsRead,
)

/*
 * Delete notification
 */
router.delete(
  '/:id',
  protect,
  notificationController.deleteNotification,
)

export default router