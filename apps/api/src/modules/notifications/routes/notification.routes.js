import { Router } from 'express'

import notificationController from '../controllers/notification.controller.js'

import protect from '../../../common/middleware/protect.js'

const router = Router()

/*
 * All notification routes require authentication.
 */

router.get(
  '/',
  protect,
  notificationController.getNotifications,
)

router.get(
  '/:id',
  protect,
  notificationController.getNotificationById,
)

router.patch(
  '/read-all',
  protect,
  notificationController.markAllAsRead,
)

router.patch(
  '/:id/read',
  protect,
  notificationController.markAsRead,
)

router.delete(
  '/:id',
  protect,
  notificationController.deleteNotification,
)

export default router