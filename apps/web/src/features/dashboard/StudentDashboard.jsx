import {
  ArrowUpRight,
  Bell,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Clock3,
  GraduationCap,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react'

import { useCallback, useEffect, useState } from 'react'

import { useAuth } from '../../store/AuthContext'

import { getEvents } from '../../services/eventService'

function StudentDashboard() {
  const {
    user,
    accessToken,
    refreshSession,
    notifications,
  } = useAuth()

  const [events, setEvents] = useState([])
  const [eventsLoading, setEventsLoading] =
    useState(true)

  const [eventsError, setEventsError] =
    useState('')

  const studentName =
    user?.fullName || 'Student'

  const academic =
    user?.academic || {}

  const unreadNotifications =
    notifications?.filter(
      (notification) =>
        !notification.isRead,
    ).length || 0

  /*
   * =========================
   * LOAD EVENTS
   * =========================
   */

  const loadEvents = useCallback(
    async () => {
      try {
        setEventsError('')

        const eventData =
          await getEvents({
            accessToken,
            refreshSession,
          })

        const eventList =
          Array.isArray(eventData)
            ? eventData
            : []

        /*
         * Backend already sorts events
         * by createdAt descending.
         *
         * Newest event will therefore
         * appear first.
         */
        setEvents(eventList)
      } catch (error) {
        console.error(
          'Failed to load dashboard events:',
          error,
        )

        setEventsError(
          error?.message ||
            'Unable to load events.',
        )
      } finally {
        setEventsLoading(false)
      }
    },
    [
      accessToken,
      refreshSession,
    ],
  )

  /*
   * =========================
   * INITIAL LOAD + REALTIME
   * =========================
   */

  useEffect(() => {
    if (!accessToken) {
      setEvents([])
      setEventsLoading(false)
      return
    }

    loadEvents()

    /*
     * Check for newly created events
     * every 10 seconds.
     */
    const interval = setInterval(() => {
      loadEvents()
    }, 10000)

    return () => {
      clearInterval(interval)
    }
  }, [
    accessToken,
    loadEvents,
  ])

  /*
   * =========================
   * EVENT HELPERS
   * =========================
   */

  function formatEventDate(date) {
    if (!date) {
      return {
        day: '--',
        month: '---',
      }
    }

    const eventDate =
      new Date(date)

    if (
      Number.isNaN(
        eventDate.getTime(),
      )
    ) {
      return {
        day: '--',
        month: '---',
      }
    }

    return {
      day: eventDate
        .getDate()
        .toString()
        .padStart(2, '0'),

      month: eventDate
        .toLocaleString(
          'en-US',
          {
            month: 'short',
          },
        )
        .toUpperCase(),
    }
  }

  function formatTime(time) {
    if (!time) {
      return 'Time not specified'
    }

    return time
  }

  /*
   * Show only the latest 3 events.
   *
   * Backend returns newest-created
   * events first.
   */
  const latestEvents =
    events.slice(0, 3)

  return (
    <div className="min-h-screen pb-10 text-zinc-950 dark:text-white">
      {/* =========================
          HEADER
      ========================= */}

      <div className="mb-6 flex flex-col gap-2 sm:mb-8">
        <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
          <Sparkles
            size={16}
            className="text-indigo-400"
          />

          <span>
            Student Dashboard
          </span>
        </div>

        <div>
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Good morning,{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              {studentName.split(' ')[0]}
            </span>{' '}
            👋
          </h1>

          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Here&apos;s what&apos;s happening around your campus today.
          </p>
        </div>
      </div>

      {/* =========================
          HERO + STATS
      ========================= */}

      <div className="grid gap-4 xl:grid-cols-[1.45fr_1fr]">
        {/* HERO */}

        <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-950">
          <div className="absolute -right-24 -top-24 size-64 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="absolute -bottom-28 left-1/3 size-64 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="relative">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500 to-violet-600 text-xl font-bold text-white shadow-xl shadow-indigo-500/20">
                  {user?.avatar ? (
                    <img
                      src={user.avatar}
                      alt={studentName}
                      className="size-full object-cover"
                    />
                  ) : (
                    studentName
                      .charAt(0)
                      .toUpperCase()
                  )}
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Your Campus Profile
                  </p>

                  <h2 className="mt-1 text-xl font-bold">
                    {studentName}
                  </h2>
                </div>
              </div>

              <div className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-400">
                Student
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
                <div className="mb-2 flex items-center gap-2 text-zinc-400">
                  <GraduationCap size={15} />

                  <span className="text-xs">
                    Program
                  </span>
                </div>

                <p className="text-sm font-semibold">
                  {academic.degree ||
                    'M.Sc IT'}
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
                <div className="mb-2 flex items-center gap-2 text-zinc-400">
                  <BookOpen size={15} />

                  <span className="text-xs">
                    Semester
                  </span>
                </div>

                <p className="text-sm font-semibold">
                  {academic.semester
                    ? `Semester ${academic.semester}`
                    : 'Not specified'}
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-900/50 sm:col-span-2">
                <div className="mb-2 flex items-center gap-2 text-zinc-400">
                  <GraduationCap size={15} />

                  <span className="text-xs">
                    Department
                  </span>
                </div>

                <p className="text-sm font-semibold">
                  {academic.department ||
                    'Information Communication Technology'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* STATS */}

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-3xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-950">
            <div className="mb-5 grid size-10 place-items-center rounded-xl bg-indigo-500/10 text-indigo-400">
              <CalendarDays size={19} />
            </div>

            <p className="text-3xl font-bold">
              {events.length}
            </p>

            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Upcoming Events
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-950">
            <div className="mb-5 grid size-10 place-items-center rounded-xl bg-violet-500/10 text-violet-400">
              <Bell size={19} />
            </div>

            <p className="text-3xl font-bold">
              {unreadNotifications}
            </p>

            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Unread Notifications
            </p>
          </div>

          <div className="col-span-2 rounded-3xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-950">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  College
                </p>

                <p className="mt-1 truncate text-sm font-semibold">
                  {academic.college ||
                    'J.P. Dawar Institute of Information and Technology'}
                </p>
              </div>

              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <Users size={18} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================
          EVENTS + SCHEDULE
      ========================= */}

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.55fr_1fr]">
        {/* EVENTS */}

        <section className="overflow-hidden rounded-3xl border border-zinc-200 bg-white dark:border-zinc-800/80 dark:bg-zinc-950">
          <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                Campus
              </p>

              <h2 className="mt-1 text-lg font-bold">
                Latest Events
              </h2>
            </div>

            <a
              href="/events"
              className="flex items-center gap-1 text-xs font-semibold text-indigo-400 transition-colors hover:text-indigo-300"
            >
              View all
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* EVENT LOADING */}

          {eventsLoading && (
            <div className="space-y-0">
              {[1, 2, 3].map(
                (item) => (
                  <div
                    key={item}
                    className="flex animate-pulse items-center gap-4 border-b border-zinc-200 p-4 last:border-b-0 dark:border-zinc-800"
                  >
                    <div className="size-14 shrink-0 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />

                    <div className="flex-1">
                      <div className="h-4 w-48 rounded bg-zinc-200 dark:bg-zinc-800" />

                      <div className="mt-3 h-3 w-64 rounded bg-zinc-200 dark:bg-zinc-800" />
                    </div>
                  </div>
                ),
              )}
            </div>
          )}

          {/* EVENT ERROR */}

          {!eventsLoading &&
            eventsError && (
              <div className="p-8 text-center">
                <CalendarDays
                  size={28}
                  className="mx-auto text-zinc-500"
                />

                <p className="mt-3 text-sm font-medium">
                  {eventsError}
                </p>

                <button
                  type="button"
                  onClick={loadEvents}
                  className="mt-4 rounded-xl bg-indigo-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-400"
                >
                  Try Again
                </button>
              </div>
            )}

          {/* NO EVENTS */}

          {!eventsLoading &&
            !eventsError &&
            latestEvents.length === 0 && (
              <div className="p-10 text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-indigo-500/10 text-indigo-400">
                  <CalendarDays size={22} />
                </div>

                <p className="mt-4 text-sm font-semibold">
                  No events yet
                </p>

                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  New campus events will appear here.
                </p>
              </div>
            )}

          {/* REAL EVENTS */}

          {!eventsLoading &&
            !eventsError &&
            latestEvents.length > 0 && (
              <div>
                {latestEvents.map(
                  (event) => {
                    const eventDate =
                      formatEventDate(
                        event.date,
                      )

                    return (
                      <a
                        href={`/events/${event._id}`}
                        key={event._id}
                        className="group flex items-center gap-4 border-b border-zinc-200 p-4 transition-colors last:border-b-0 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900/50"
                      >
                        {/* DATE */}

                        <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500/15 to-violet-500/15 text-center">
                          <span className="text-sm font-bold text-indigo-400">
                            {eventDate.day}{' '}
                            {eventDate.month}
                          </span>
                        </div>

                        {/* EVENT INFO */}

                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-sm font-semibold">
                            {event.title ||
                              'Campus Event'}
                          </h3>

                          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                            <span className="flex items-center gap-1">
                              <Clock3
                                size={13}
                              />

                              {formatTime(
                                event.startTime,
                              )}
                            </span>

                            <span className="flex items-center gap-1">
                              <MapPin
                                size={13}
                              />

                              {event.location ||
                                'Location not specified'}
                            </span>
                          </div>
                        </div>

                        {/* ARROW */}

                        <ChevronRight
                          size={18}
                          className="shrink-0 text-zinc-400 transition-transform group-hover:translate-x-1"
                        />
                      </a>
                    )
                  },
                )}
              </div>
            )}
        </section>

        {/* TODAY'S SCHEDULE */}

        <section className="rounded-3xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-950">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">
              Today
            </p>

            <h2 className="mt-1 text-lg font-bold">
              Your Schedule
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-16 pt-1 text-xs font-medium text-zinc-500">
                09:00
              </div>

              <div className="flex-1 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4">
                <p className="text-sm font-semibold">
                  Classes
                </p>

                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  Academic session
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-16 pt-1 text-xs font-medium text-zinc-500">
                12:30
              </div>

              <div className="flex-1 rounded-2xl border border-violet-500/20 bg-violet-500/5 p-4">
                <p className="text-sm font-semibold">
                  Campus Break
                </p>

                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  Lunch &amp; activities
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-16 pt-1 text-xs font-medium text-zinc-500">
                03:00
              </div>

              <div className="flex-1 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
                <p className="text-sm font-semibold">
                  Free Time
                </p>

                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  Study or club activities
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* =========================
          NOTIFICATIONS + ACTIONS
      ========================= */}

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        {/* NOTIFICATIONS */}

        <section className="rounded-3xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-950">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                Updates
              </p>

              <h2 className="mt-1 text-lg font-bold">
                Latest Notifications
              </h2>
            </div>

            <Bell
              size={19}
              className="text-zinc-400"
            />
          </div>

          {notifications?.length > 0 ? (
            <div className="space-y-2">
              {notifications
                .slice(0, 4)
                .map(
                  (
                    notification,
                  ) => (
                    <div
                      key={
                        notification._id
                      }
                      className="flex items-center gap-3 rounded-2xl border border-zinc-200 p-3 dark:border-zinc-800"
                    >
                      <div className="size-2 shrink-0 rounded-full bg-indigo-500" />

                      <p className="line-clamp-1 flex-1 text-sm text-zinc-600 dark:text-zinc-300">
                        {notification.title ||
                          notification.message ||
                          'New CampusHub notification'}
                      </p>

                      {!notification.isRead && (
                        <span className="text-[10px] font-semibold text-indigo-400">
                          NEW
                        </span>
                      )}
                    </div>
                  ),
                )}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-zinc-300 p-6 text-center dark:border-zinc-800">
              <Bell
                size={24}
                className="mx-auto text-zinc-500"
              />

              <p className="mt-2 text-sm font-medium">
                No new notifications
              </p>

              <p className="mt-1 text-xs text-zinc-500">
                You&apos;re all caught up.
              </p>
            </div>
          )}
        </section>

        {/* QUICK ACTIONS */}

        <section className="rounded-3xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-950">
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">
              Shortcuts
            </p>

            <h2 className="mt-1 text-lg font-bold">
              Quick Actions
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <a
              href="/events"
              className="group rounded-2xl border border-zinc-200 p-4 transition-all hover:-translate-y-0.5 hover:border-indigo-500/30 hover:bg-indigo-500/5 dark:border-zinc-800"
            >
              <CalendarDays
                size={20}
                className="text-indigo-400"
              />

              <p className="mt-3 text-sm font-semibold">
                Events
              </p>

              <p className="mt-1 text-xs text-zinc-500">
                Explore campus events
              </p>
            </a>

            <a
              href="/academics"
              className="group rounded-2xl border border-zinc-200 p-4 transition-all hover:-translate-y-0.5 hover:border-violet-500/30 hover:bg-violet-500/5 dark:border-zinc-800"
            >
              <BookOpen
                size={20}
                className="text-violet-400"
              />

              <p className="mt-3 text-sm font-semibold">
                Academics
              </p>

              <p className="mt-1 text-xs text-zinc-500">
                View academics
              </p>
            </a>

            <a
              href="/notifications"
              className="group rounded-2xl border border-zinc-200 p-4 transition-all hover:-translate-y-0.5 hover:border-emerald-500/30 hover:bg-emerald-500/5 dark:border-zinc-800"
            >
              <Bell
                size={20}
                className="text-emerald-400"
              />

              <p className="mt-3 text-sm font-semibold">
                Notifications
              </p>

              <p className="mt-1 text-xs text-zinc-500">
                Check updates
              </p>
            </a>

            <a
              href="/profile"
              className="group rounded-2xl border border-zinc-200 p-4 transition-all hover:-translate-y-0.5 hover:border-pink-500/30 hover:bg-pink-500/5 dark:border-zinc-800"
            >
              <Users
                size={20}
                className="text-pink-400"
              />

              <p className="mt-3 text-sm font-semibold">
                Profile
              </p>

              <p className="mt-1 text-xs text-zinc-500">
                Manage profile
              </p>
            </a>
          </div>
        </section>
      </div>

      {/* =========================
          BOTTOM BANNER
      ========================= */}

      <div className="relative mt-4 overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 via-violet-500/5 to-transparent p-6">
        <div className="absolute -right-20 -top-20 size-48 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles
                size={16}
                className="text-indigo-400"
              />

              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                CampusHub
              </span>
            </div>

            <h2 className="mt-2 text-xl font-bold">
              Stay connected with your campus.
            </h2>

            <p className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">
              Discover events, stay updated, and connect with the CampusHub community.
            </p>
          </div>

          <a
            href="/events"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:bg-indigo-400"
          >
            Explore Campus
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard