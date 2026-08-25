import { useCallback, useEffect, useState } from 'react'

import { getEvents } from '../../../services/eventService'
import { useAuth } from '../../../store/AuthContext'

function getValidDate(date) {
  if (!date) {
    return null
  }

  const value = new Date(date)

  if (Number.isNaN(value.getTime())) {
    return null
  }

  return value
}

function useDashboardEvents(limit = 3) {
  const {
    accessToken,
    refreshSession,
  } = useAuth()

  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadEvents = useCallback(async () => {
    if (!accessToken) {
      setEvents([])
      setLoading(false)
      return
    }

    setLoading(true)
    setError('')

    try {
      const eventData = await getEvents({
        accessToken,
        refreshSession,
      })

      const eventList = Array.isArray(eventData)
        ? eventData
        : []

      const now = new Date()

      const upcomingEvents = eventList
        .filter((event) => {
          const eventDate = getValidDate(event.date)

          if (!eventDate) {
            return false
          }

          return eventDate >= now
        })
        .sort((a, b) => {
          const dateA = getValidDate(a.date)
          const dateB = getValidDate(b.date)

          return dateA.getTime() - dateB.getTime()
        })
        .slice(0, limit)

      setEvents(upcomingEvents)
    } catch (loadError) {
      console.error(
        'Failed to load dashboard events:',
        loadError,
      )

      setError(
        loadError?.message ||
          'Unable to load upcoming events.',
      )

      setEvents([])
    } finally {
      setLoading(false)
    }
  }, [
    accessToken,
    refreshSession,
    limit,
  ])

  useEffect(() => {
    loadEvents()
  }, [loadEvents])

  return {
    events,
    loading,
    error,
    reloadEvents: loadEvents,
  }
}

export default useDashboardEvents