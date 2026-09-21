import {
  useCallback,
  useEffect,
  useState,
} from 'react'
import {
  CalendarDays,
  Clock3,
  MapPin,
  RefreshCw,
  Plus,
  X,
  Loader2,
  FileText,
  Tag,
  ArrowRight,
  ChevronRight,
} from 'lucide-react'
import { useSearchParams } from 'react-router-dom'

import { useAuth } from '../../store/AuthContext'
import {
  getEvents,
  createEvent,
} from '../../services/eventService'

function Events() {
  const {
    accessToken,
    refreshSession,
  } = useAuth()

  const [searchParams, setSearchParams] =
    useSearchParams()

  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [showCreateForm, setShowCreateForm] =
    useState(false)

  const [showDetails, setShowDetails] =
    useState(false)

  const [selectedEvent, setSelectedEvent] =
    useState(null)

  const [isCreating, setIsCreating] =
    useState(false)

  const [createError, setCreateError] =
    useState('')

  const [createSuccess, setCreateSuccess] =
    useState('')

  const [currentTime, setCurrentTime] =
    useState(new Date())

  const [formData, setFormData] =
    useState({
      title: '',
      description: '',
      date: '',
      startTime: '',
      endTime: '',
      location: '',
      category: 'other',
    })

  /* ==================================================
     LIVE CLOCK
  ================================================== */

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 30000)

    return () => {
      clearInterval(timer)
    }
  }, [])

  /* ==================================================
     LOAD EVENTS
  ================================================== */

  const loadEvents = useCallback(
    async () => {
      if (!accessToken) {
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

        setEvents(
          Array.isArray(eventData)
            ? eventData
            : [],
        )
      } catch (loadError) {
        setError(
          loadError?.message ||
            'Unable to load events. Please try again.',
        )
      } finally {
        setLoading(false)
      }
    },
    [accessToken, refreshSession],
  )

  useEffect(() => {
    loadEvents()
  }, [loadEvents])

  /* ==================================================
     OPEN EVENT FROM NOTIFICATION
  ================================================== */

  useEffect(() => {
    const eventId =
      searchParams.get('event')

    if (
      !eventId ||
      loading ||
      events.length === 0
    ) {
      return
    }

    const matchingEvent =
      events.find(
        (event) =>
          event._id === eventId,
      )

    if (!matchingEvent) {
      return
    }

    setSelectedEvent(matchingEvent)
    setShowDetails(true)

    setSearchParams(
      {},
      {
        replace: true,
      },
    )
  }, [
    events,
    loading,
    searchParams,
    setSearchParams,
  ])

  /* ==================================================
     SAFE DATE FORMAT
  ================================================== */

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

  function formatDate(date) {
    const eventDate = getValidDate(date)

    if (!eventDate) {
      return 'Date unavailable'
    }

    return new Intl.DateTimeFormat(
      'en-IN',
      {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      },
    ).format(eventDate)
  }

  function getDateParts(date) {
    const eventDate = getValidDate(date)

    if (!eventDate) {
      return {
        day: '--',
        month: 'DATE',
      }
    }

    return {
      day: new Intl.DateTimeFormat(
        'en-IN',
        {
          day: '2-digit',
        },
      ).format(eventDate),

      month: new Intl.DateTimeFormat(
        'en-IN',
        {
          month: 'short',
        },
      )
        .format(eventDate)
        .toUpperCase(),
    }
  }

  /* ==================================================
     SAFE TIME FORMAT
  ================================================== */

  function formatTime(time) {
    if (
      time === null ||
      time === undefined ||
      time === ''
    ) {
      return 'Time unavailable'
    }

    const value = String(time).trim()

    if (!value) {
      return 'Time unavailable'
    }

    if (
      /^\d{1,2}:\d{2}\s?(AM|PM)$/i.test(
        value,
      )
    ) {
      return value
        .replace(/\s+/g, ' ')
        .toUpperCase()
    }

    const timeMatch =
      value.match(
        /^(\d{1,2}):(\d{2})$/,
      )

    if (timeMatch) {
      const hours =
        Number(timeMatch[1])

      const minutes =
        Number(timeMatch[2])

      if (
        !Number.isInteger(hours) ||
        !Number.isInteger(minutes) ||
        hours < 0 ||
        hours > 23 ||
        minutes < 0 ||
        minutes > 59
      ) {
        return value
      }

      const period =
        hours >= 12
          ? 'PM'
          : 'AM'

      const displayHour =
        hours % 12 || 12

      return `${displayHour}:${String(
        minutes,
      ).padStart(2, '0')} ${period}`
    }

    return value
  }

  /* ==================================================
     EVENT STATUS
  ================================================== */

  function getEventDateTime(
    date,
    time,
  ) {
    if (!date || !time) {
      return null
    }

    const dateValue =
      String(date).split('T')[0]

    const timeValue =
      String(time).trim()

    let normalizedTime =
      timeValue

    /*
      Convert 12-hour time such as:
      6:30 PM
      into:
      18:30
    */
    const twelveHourMatch =
      timeValue.match(
        /^(\d{1,2}):(\d{2})\s?(AM|PM)$/i,
      )

    if (twelveHourMatch) {
      let hours =
        Number(twelveHourMatch[1])

      const minutes =
        twelveHourMatch[2]

      const period =
        twelveHourMatch[3].toUpperCase()

      if (period === 'PM' && hours !== 12) {
        hours += 12
      }

      if (period === 'AM' && hours === 12) {
        hours = 0
      }

      normalizedTime = `${String(
        hours,
      ).padStart(2, '0')}:${minutes}`
    }

    const eventDateTime = new Date(
      `${dateValue}T${normalizedTime}:00`,
    )

    if (
      Number.isNaN(
        eventDateTime.getTime(),
      )
    ) {
      return null
    }

    return eventDateTime
  }

  function getEventStatus(event) {
    const startDateTime =
      getEventDateTime(
        event.date,
        event.startTime,
      )

    const endDateTime =
      getEventDateTime(
        event.date,
        event.endTime,
      )

    if (!startDateTime) {
      return 'UPCOMING'
    }

    /*
      If there is no valid end time,
      use the start time to determine
      whether the event has passed.
    */
    if (!endDateTime) {
      if (
        currentTime.getTime() >=
        startDateTime.getTime()
      ) {
        return 'COMPLETED'
      }

      return 'UPCOMING'
    }

    if (
      currentTime.getTime() <
      startDateTime.getTime()
    ) {
      return 'UPCOMING'
    }

    if (
      currentTime.getTime() <
      endDateTime.getTime()
    ) {
      return 'ONGOING'
    }

    return 'COMPLETED'
  }

  function getStatusStyle(status) {
    switch (status) {
      case 'ONGOING':
        return 'border-blue-500/10 bg-blue-500/10 text-blue-400'

      case 'COMPLETED':
        return 'border-zinc-500/10 bg-zinc-500/10 text-zinc-400'

      default:
        return 'border-emerald-500/10 bg-emerald-500/10 text-emerald-400'
    }
  }

  /* ==================================================
     CATEGORY STYLES
  ================================================== */

  function getCategoryStyle(category) {
    switch (category) {
      case 'technical':
        return {
          badge:
            'bg-violet-500/10 text-violet-400 border-violet-500/10',
          glow:
            'from-violet-500/20 via-indigo-500/10 to-transparent',
          accent:
            'from-violet-500 to-indigo-500',
        }

      case 'sports':
        return {
          badge:
            'bg-emerald-500/10 text-emerald-400 border-emerald-500/10',
          glow:
            'from-emerald-500/20 via-teal-500/10 to-transparent',
          accent:
            'from-emerald-500 to-teal-500',
        }

      case 'cultural':
        return {
          badge:
            'bg-pink-500/10 text-pink-400 border-pink-500/10',
          glow:
            'from-pink-500/20 via-rose-500/10 to-transparent',
          accent:
            'from-pink-500 to-rose-500',
        }

      case 'academic':
        return {
          badge:
            'bg-blue-500/10 text-blue-400 border-blue-500/10',
          glow:
            'from-blue-500/20 via-cyan-500/10 to-transparent',
          accent:
            'from-blue-500 to-cyan-500',
        }

      case 'career':
        return {
          badge:
            'bg-amber-500/10 text-amber-400 border-amber-500/10',
          glow:
            'from-amber-500/20 via-orange-500/10 to-transparent',
          accent:
            'from-amber-500 to-orange-500',
        }

      case 'club':
        return {
          badge:
            'bg-indigo-500/10 text-indigo-400 border-indigo-500/10',
          glow:
            'from-indigo-500/20 via-blue-500/10 to-transparent',
          accent:
            'from-indigo-500 to-blue-500',
        }

      default:
        return {
          badge:
            'bg-zinc-500/10 text-zinc-400 border-zinc-500/10',
          glow:
            'from-zinc-500/20 via-zinc-500/5 to-transparent',
          accent:
            'from-zinc-500 to-zinc-400',
        }
    }
  }

  /* ==================================================
     FORM INPUT
  ================================================== */

  function handleInputChange(event) {
    const {
      name,
      value,
    } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))

    setCreateError('')
    setCreateSuccess('')
  }

  /* ==================================================
     CREATE MODAL
  ================================================== */

  function handleOpenCreate() {
    setFormData({
      title: '',
      description: '',
      date: '',
      startTime: '',
      endTime: '',
      location: '',
      category: 'other',
    })

    setCreateError('')
    setCreateSuccess('')
    setShowCreateForm(true)
  }

  function handleCloseCreate() {
    if (isCreating) {
      return
    }

    setShowCreateForm(false)
    setCreateError('')
  }

  /* ==================================================
     DETAILS MODAL
  ================================================== */

  function handleOpenDetails(event) {
    setSelectedEvent(event)
    setShowDetails(true)
  }

  function handleCloseDetails() {
    setSelectedEvent(null)
    setShowDetails(false)
  }

  /* ==================================================
     CREATE EVENT
  ================================================== */

  async function handleCreateEvent(event) {
    event.preventDefault()

    setCreateError('')
    setCreateSuccess('')

    const title =
      formData.title.trim()

    const description =
      formData.description.trim()

    const location =
      formData.location.trim()

    if (title.length < 3) {
      setCreateError(
        'Event title must be at least 3 characters.',
      )
      return
    }

    if (title.length > 150) {
      setCreateError(
        'Event title must not exceed 150 characters.',
      )
      return
    }

    if (description.length < 10) {
      setCreateError(
        'Description must be at least 10 characters.',
      )
      return
    }

    if (description.length > 2000) {
      setCreateError(
        'Description must not exceed 2000 characters.',
      )
      return
    }

    if (!formData.date) {
      setCreateError(
        'Event date is required.',
      )
      return
    }

    if (!formData.startTime) {
      setCreateError(
        'Start time is required.',
      )
      return
    }

    if (!formData.endTime) {
      setCreateError(
        'End time is required.',
      )
      return
    }

    if (
      formData.endTime <=
      formData.startTime
    ) {
      setCreateError(
        'End time must be later than start time.',
      )
      return
    }

    if (!location) {
      setCreateError(
        'Location is required.',
      )
      return
    }

    if (location.length > 200) {
      setCreateError(
        'Location must not exceed 200 characters.',
      )
      return
    }

    setIsCreating(true)

    try {
      await createEvent(
        {
          title,
          description,
          date: formData.date,
          startTime:
            formData.startTime,
          endTime:
            formData.endTime,
          location,
          category:
            formData.category,
        },
        {
          accessToken,
          refreshSession,
        },
      )

      await loadEvents()

      setCreateSuccess(
        'Event created successfully.',
      )

      setFormData({
        title: '',
        description: '',
        date: '',
        startTime: '',
        endTime: '',
        location: '',
        category: 'other',
      })

      setShowCreateForm(false)
    } catch (createEventError) {
      setCreateError(
        createEventError?.message ||
          'Unable to create the event. Please try again.',
      )
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <div className="mx-auto w-full max-w-7xl">

      {/* ==================================================
          PAGE HEADER
      ================================================== */}

      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

        <div>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-500">
            CampusHub
          </p>

          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white">
            Events
          </h1>

          <p className="mt-2 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">
            Discover upcoming events happening across campus.
          </p>

        </div>

        <div className="flex items-center gap-2">

          <button
            type="button"
            onClick={loadEvents}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-2.5 text-sm font-semibold text-zinc-300 transition-all hover:border-zinc-700 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={
                loading
                  ? 'animate-spin'
                  : ''
              }
            />

            Refresh
          </button>

          <button
            type="button"
            onClick={handleOpenCreate}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:-translate-y-px hover:shadow-indigo-500/30"
          >
            <Plus size={17} />

            Create Event
          </button>

        </div>
      </div>

      {/* ==================================================
          SUCCESS
      ================================================== */}

      {createSuccess && (
        <div className="mb-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 text-sm text-emerald-400">
          {createSuccess}
        </div>
      )}

      {/* ==================================================
          ERROR
      ================================================== */}

      {error && (
        <div className="mb-6 rounded-2xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* ==================================================
          LOADING
      ================================================== */}

      {loading ? (

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-[390px] animate-pulse rounded-3xl border border-zinc-800 bg-zinc-900/70"
            />
          ))}

        </div>

      ) : events.length === 0 ? (

        <div className="rounded-3xl border border-zinc-800 bg-zinc-900/50 px-6 py-20 text-center">

          <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-indigo-500/10 text-indigo-400">
            <CalendarDays size={28} />
          </div>

          <h2 className="mt-5 font-heading text-xl font-bold text-white">
            No events found
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">
            There are currently no events available on CampusHub.
          </p>

          <button
            type="button"
            onClick={handleOpenCreate}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Plus size={17} />

            Create your first event
          </button>

        </div>

      ) : (

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

          {events.map((event) => {

            const dateParts =
              getDateParts(event.date)

            const categoryStyle =
              getCategoryStyle(
                event.category,
              )

            const eventStatus =
              getEventStatus(event)

            return (
              <article
                key={event._id}
                className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/70 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700 hover:bg-zinc-900 hover:shadow-2xl hover:shadow-indigo-500/5"
              >

                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${categoryStyle.glow} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative p-6">

                  <div className="flex items-center justify-between gap-3">

                    <span
                      className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider ${categoryStyle.badge}`}
                    >
                      {event.category || 'Other'}
                    </span>

                    <span
                      className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider ${getStatusStyle(
                        eventStatus,
                      )}`}
                    >
                      {eventStatus}
                    </span>

                  </div>

                  <div className="mt-7">

                    <div className="flex items-end gap-2">

                      <span className="font-heading text-5xl font-bold leading-none tracking-tight text-white">
                        {dateParts.day}
                      </span>

                      <span className="mb-1 text-sm font-bold tracking-[0.15em] text-indigo-400">
                        {dateParts.month}
                      </span>

                    </div>

                  </div>

                  <h2 className="mt-5 line-clamp-2 font-heading text-xl font-bold leading-tight text-white">
                    {event.title}
                  </h2>

                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-zinc-500">
                    {event.description}
                  </p>

                  <div className="my-5 h-px bg-zinc-800" />

                  <div className="space-y-3">

                    <div className="flex items-center gap-3 text-sm text-zinc-300">

                      <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-violet-500/10 text-violet-400">
                        <Clock3 size={15} />
                      </div>

                      <span>
                        {formatTime(
                          event.startTime,
                        )}{' '}
                        –{' '}
                        {formatTime(
                          event.endTime,
                        )}
                      </span>

                    </div>

                    <div className="flex items-center gap-3 text-sm text-zinc-300">

                      <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-500/10 text-blue-400">
                        <MapPin size={15} />
                      </div>

                      <span className="truncate">
                        {event.location ||
                          'Location unavailable'}
                      </span>

                    </div>

                  </div>

                  {event.organizer && (

                    <div className="mt-5 flex items-center gap-3 border-t border-zinc-800 pt-5">

                      {event.organizer.avatar ? (

                        <img
                          src={
                            event.organizer.avatar
                          }
                          alt={
                            event.organizer.fullName ||
                            'Organizer'
                          }
                          className="size-9 rounded-xl object-cover"
                        />

                      ) : (

                        <div
                          className={`grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${categoryStyle.accent} text-sm font-bold text-white`}
                        >
                          {event.organizer.fullName
                            ?.charAt(0)
                            .toUpperCase() ||
                            'U'}
                        </div>

                      )}

                      <div className="min-w-0">

                        <p className="text-[11px] text-zinc-500">
                          Organized by
                        </p>

                        <p className="truncate text-sm font-semibold text-zinc-200">
                          {event.organizer.fullName ||
                            'Unknown organizer'}
                        </p>

                      </div>

                    </div>

                  )}

                  <button
                    type="button"
                    onClick={() =>
                      handleOpenDetails(event)
                    }
                    className="group/details mt-6 flex w-full items-center justify-end gap-1.5 text-sm font-semibold text-indigo-400 transition-colors hover:text-indigo-300"
                  >
                    View Details

                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover/details:translate-x-1"
                    />
                  </button>

                </div>

                <div
                  className={`h-1 bg-gradient-to-r ${categoryStyle.accent} opacity-60`}
                />

              </article>
            )
          })}

        </div>
      )}

      {/* ==================================================
          EVENT DETAILS MODAL
      ================================================== */}

      {showDetails &&
        selectedEvent && (

          <div
            className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
            onClick={handleCloseDetails}
          >

            <div
              className="relative z-[9999] max-h-[90vh] w-full max-w-2xl overflow-y-auto overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 shadow-2xl"
              onClick={(event) =>
                event.stopPropagation()
              }
            >

              {(() => {

                const categoryStyle =
                  getCategoryStyle(
                    selectedEvent.category,
                  )

                const dateParts =
                  getDateParts(
                    selectedEvent.date,
                  )

                const eventStatus =
                  getEventStatus(
                    selectedEvent,
                  )

                return (
                  <>
                    <div
                      className={`relative overflow-hidden bg-gradient-to-br ${categoryStyle.glow} p-7`}
                    >

                      <div className="flex items-start justify-between">

                        <div>

                          <span
                            className={`inline-flex rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider ${categoryStyle.badge}`}
                          >
                            {selectedEvent.category ||
                              'Other'}
                          </span>

                          <div className="mt-5 flex items-end gap-2">

                            <span className="font-heading text-6xl font-bold leading-none text-white">
                              {dateParts.day}
                            </span>

                            <span className="mb-1 text-sm font-bold tracking-[0.15em] text-indigo-400">
                              {dateParts.month}
                            </span>

                          </div>

                        </div>

                        <button
                          type="button"
                          onClick={
                            handleCloseDetails
                          }
                          className="grid size-10 place-items-center rounded-xl border border-zinc-800 bg-zinc-900/70 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                        >
                          <X size={19} />
                        </button>

                      </div>

                    </div>

                    <div className="p-7">

                      <div className="flex items-center justify-between gap-3">

                        <span
                          className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider ${getStatusStyle(
                            eventStatus,
                          )}`}
                        >
                          {eventStatus}
                        </span>

                        <span className="text-sm text-zinc-500">
                          {formatDate(
                            selectedEvent.date,
                          )}
                        </span>

                      </div>

                      <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white">
                        {selectedEvent.title}
                      </h2>

                      <p className="mt-4 text-sm leading-7 text-zinc-400">
                        {selectedEvent.description}
                      </p>

                      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">

                        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">

                          <div className="flex items-center gap-3">

                            <div className="grid size-10 place-items-center rounded-xl bg-violet-500/10 text-violet-400">
                              <Clock3 size={18} />
                            </div>

                            <div>

                              <p className="text-xs text-zinc-500">
                                Time
                              </p>

                              <p className="mt-1 text-sm font-semibold text-zinc-200">
                                {formatTime(
                                  selectedEvent.startTime,
                                )}{' '}
                                –{' '}
                                {formatTime(
                                  selectedEvent.endTime,
                                )}
                              </p>

                            </div>

                          </div>

                        </div>

                        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">

                          <div className="flex items-center gap-3">

                            <div className="grid size-10 place-items-center rounded-xl bg-blue-500/10 text-blue-400">
                              <MapPin size={18} />
                            </div>

                            <div className="min-w-0">

                              <p className="text-xs text-zinc-500">
                                Location
                              </p>

                              <p className="mt-1 truncate text-sm font-semibold text-zinc-200">
                                {selectedEvent.location ||
                                  'Location unavailable'}
                              </p>

                            </div>

                          </div>

                        </div>

                      </div>

                      {selectedEvent.organizer && (

                        <div className="mt-5 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">

                          <div className="flex items-center gap-3">

                            {selectedEvent.organizer.avatar ? (

                              <img
                                src={
                                  selectedEvent
                                    .organizer
                                    .avatar
                                }
                                alt={
                                  selectedEvent
                                    .organizer
                                    .fullName ||
                                  'Organizer'
                                }
                                className="size-11 rounded-xl object-cover"
                              />

                            ) : (

                              <div
                                className={`grid size-11 place-items-center rounded-xl bg-gradient-to-br ${categoryStyle.accent} font-bold text-white`}
                              >
                                {selectedEvent
                                  .organizer
                                  .fullName
                                  ?.charAt(0)
                                  .toUpperCase() ||
                                  'U'}
                              </div>

                            )}

                            <div>

                              <p className="text-xs text-zinc-500">
                                Organized by
                              </p>

                              <p className="mt-1 text-sm font-semibold text-zinc-200">
                                {selectedEvent
                                  .organizer
                                  .fullName ||
                                  'Unknown organizer'}
                              </p>

                            </div>

                          </div>

                        </div>

                      )}

                      <button
                        type="button"
                        onClick={
                          handleCloseDetails
                        }
                        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:-translate-y-px"
                      >
                        Close

                        <ChevronRight
                          size={16}
                        />
                      </button>

                    </div>
                  </>
                )
              })()}

            </div>

          </div>
        )}

      {/* ==================================================
          CREATE EVENT MODAL
      ================================================== */}

      {showCreateForm && (

        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          onClick={handleCloseCreate}
        >

          <div
            className="relative z-[10000] max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-zinc-800 bg-zinc-950 shadow-2xl"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="flex items-start justify-between border-b border-zinc-800 p-6">

              <div>

                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-indigo-500">
                  CampusHub
                </p>

                <h2 className="mt-2 font-heading text-2xl font-bold text-white">
                  Create Event
                </h2>

                <p className="mt-1 text-sm text-zinc-500">
                  Add a new event for the CampusHub community.
                </p>

              </div>

              <button
                type="button"
                onClick={
                  handleCloseCreate
                }
                disabled={isCreating}
                className="grid size-9 place-items-center rounded-xl text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <X size={19} />
              </button>

            </div>

            <form
              onSubmit={handleCreateEvent}
              className="p-6"
            >

              {createError && (

                <div className="mb-5 rounded-2xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-400">
                  {createError}
                </div>

              )}

              <div className="space-y-5">

                <div>

                  <label
                    htmlFor="event-title"
                    className="mb-2 block text-sm font-semibold text-zinc-200"
                  >
                    Event title
                  </label>

                  <div className="relative">

                    <CalendarDays
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
                    />

                    <input
                      id="event-title"
                      name="title"
                      type="text"
                      value={
                        formData.title
                      }
                      onChange={
                        handleInputChange
                      }
                      maxLength={150}
                      disabled={isCreating}
                      placeholder="Enter event title"
                      className="h-11 w-full rounded-xl border border-zinc-800 bg-zinc-900 pl-10 pr-4 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                    />

                  </div>

                </div>

                <div>

                  <label
                    htmlFor="event-description"
                    className="mb-2 block text-sm font-semibold text-zinc-200"
                  >
                    Description
                  </label>

                  <div className="relative">

                    <FileText
                      size={17}
                      className="absolute left-3.5 top-3.5 text-zinc-500"
                    />

                    <textarea
                      id="event-description"
                      name="description"
                      value={
                        formData.description
                      }
                      onChange={
                        handleInputChange
                      }
                      maxLength={2000}
                      rows={4}
                      disabled={isCreating}
                      placeholder="Describe the event..."
                      className="w-full resize-none rounded-xl border border-zinc-800 bg-zinc-900 py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                    />

                  </div>

                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>

                    <label
                      htmlFor="event-date"
                      className="mb-2 block text-sm font-semibold text-zinc-200"
                    >
                      Date
                    </label>

                    <input
                      id="event-date"
                      name="date"
                      type="date"
                      value={
                        formData.date
                      }
                      onChange={
                        handleInputChange
                      }
                      disabled={isCreating}
                      className="h-11 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 text-sm text-white outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                    />

                  </div>

                  <div>

                    <label
                      htmlFor="event-category"
                      className="mb-2 block text-sm font-semibold text-zinc-200"
                    >
                      Category
                    </label>

                    <div className="relative">

                      <Tag
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
                      />

                      <select
                        id="event-category"
                        name="category"
                        value={
                          formData.category
                        }
                        onChange={
                          handleInputChange
                        }
                        disabled={isCreating}
                        className="h-11 w-full appearance-none rounded-xl border border-zinc-800 bg-zinc-900 pl-10 pr-4 text-sm text-white outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                      >

                        <option value="academic">
                          Academic
                        </option>

                        <option value="cultural">
                          Cultural
                        </option>

                        <option value="sports">
                          Sports
                        </option>

                        <option value="technical">
                          Technical
                        </option>

                        <option value="career">
                          Career
                        </option>

                        <option value="club">
                          Club
                        </option>

                        <option value="other">
                          Other
                        </option>

                      </select>

                    </div>

                  </div>

                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>

                    <label
                      htmlFor="event-start-time"
                      className="mb-2 block text-sm font-semibold text-zinc-200"
                    >
                      Start time
                    </label>

                    <div className="relative">

                      <Clock3
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
                      />

                      <input
                        id="event-start-time"
                        name="startTime"
                        type="time"
                        value={
                          formData.startTime
                        }
                        onChange={
                          handleInputChange
                        }
                        disabled={isCreating}
                        className="h-11 w-full rounded-xl border border-zinc-800 bg-zinc-900 pl-10 pr-4 text-sm text-white outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                      />

                    </div>

                  </div>

                  <div>

                    <label
                      htmlFor="event-end-time"
                      className="mb-2 block text-sm font-semibold text-zinc-200"
                    >
                      End time
                    </label>

                    <div className="relative">

                      <Clock3
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
                      />

                      <input
                        id="event-end-time"
                        name="endTime"
                        type="time"
                        value={
                          formData.endTime
                        }
                        onChange={
                          handleInputChange
                        }
                        disabled={isCreating}
                        className="h-11 w-full rounded-xl border border-zinc-800 bg-zinc-900 pl-10 pr-4 text-sm text-white outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                      />

                    </div>

                  </div>

                </div>

                <div>

                  <label
                    htmlFor="event-location"
                    className="mb-2 block text-sm font-semibold text-zinc-200"
                  >
                    Location
                  </label>

                  <div className="relative">

                    <MapPin
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
                    />

                    <input
                      id="event-location"
                      name="location"
                      type="text"
                      value={
                        formData.location
                      }
                      onChange={
                        handleInputChange
                      }
                      maxLength={200}
                      disabled={isCreating}
                      placeholder="Main Auditorium"
                      className="h-11 w-full rounded-xl border border-zinc-800 bg-zinc-900 pl-10 pr-4 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                    />

                  </div>

                </div>

              </div>

              <div className="mt-7 flex flex-col-reverse gap-3 border-t border-zinc-800 pt-5 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={
                    handleCloseCreate
                  }
                  disabled={isCreating}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-zinc-300 transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <X size={16} />

                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isCreating}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
                >

                  {isCreating ? (
                    <>
                      <Loader2
                        size={16}
                        className="animate-spin"
                      />

                      Creating...
                    </>
                  ) : (
                    <>
                      <Plus size={16} />

                      Create Event
                    </>
                  )}

                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  )
}

export default Events