import { apiRequest } from './apiClient'

export async function getEvents({
  accessToken,
  refreshSession,
} = {}) {
  const { response, data } = await apiRequest(
    '/events',
    {
      accessToken,
      refreshSession,
    },
  )

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to retrieve events.',
    )
  }

  return data?.data || []
}

export async function getEventById(
  eventId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/events/${eventId}`,
    {
      accessToken,
      refreshSession,
    },
  )

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to retrieve the event.',
    )
  }

  return data?.data || null
}

export async function createEvent(
  eventData,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    '/events',
    {
      method: 'POST',
      accessToken,
      refreshSession,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(eventData),
    },
  )

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to create the event.',
    )
  }

  return data?.data || null
}

export async function updateEvent(
  eventId,
  eventData,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/events/${eventId}`,
    {
      method: 'PATCH',
      accessToken,
      refreshSession,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(eventData),
    },
  )

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to update the event.',
    )
  }

  return data?.data || null
}

export async function deleteEvent(
  eventId,
  {
    accessToken,
    refreshSession,
  } = {},
) {
  const { response, data } = await apiRequest(
    `/events/${eventId}`,
    {
      method: 'DELETE',
      accessToken,
      refreshSession,
    },
  )

  if (!response.ok) {
    throw new Error(
      data?.message ||
        'Unable to delete the event.',
    )
  }

  return true
}