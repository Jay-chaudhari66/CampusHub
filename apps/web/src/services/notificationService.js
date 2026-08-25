import { apiRequest } from './apiClient'

export async function getNotifications({
  accessToken,
  refreshSession,
} = {}) {
  const { response, data } = await apiRequest(
    '/notifications',
    {
      accessToken,
      refreshSession,
    },
  )

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to retrieve notifications.',
    )
  }

  return data?.data || []
}

export async function getNotificationById(
  notificationId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/notifications/${notificationId}`,
    {
      accessToken,
      refreshSession,
    },
  )

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to retrieve the notification.',
    )
  }

  return data?.data || null
}

export async function markNotificationAsRead(
  notificationId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/notifications/${notificationId}/read`,
    {
      method: 'PATCH',
      accessToken,
      refreshSession,
    },
  )

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to mark the notification as read.',
    )
  }

  return data?.data || null
}

export async function markAllNotificationsAsRead({
  accessToken,
  refreshSession,
} = {}) {
  const { response, data } = await apiRequest(
    '/notifications/read-all',
    {
      method: 'PATCH',
      accessToken,
      refreshSession,
    },
  )

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to mark all notifications as read.',
    )
  }

  return data?.data || null
}

export async function deleteNotification(
  notificationId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/notifications/${notificationId}`,
    {
      method: 'DELETE',
      accessToken,
      refreshSession,
    },
  )

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to delete the notification.',
    )
  }

  return true
}