import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
} from 'lucide-react'

import useDashboardEvents from '../hooks/useDashboardEvents'

const categoryStyles = {
  technical: {
    dot: 'bg-violet-500',
    text: 'text-violet-500',
    bg: 'bg-violet-500/10',
  },

  sports: {
    dot: 'bg-emerald-500',
    text: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
  },

  cultural: {
    dot: 'bg-pink-500',
    text: 'text-pink-500',
    bg: 'bg-pink-500/10',
  },

  academic: {
    dot: 'bg-blue-500',
    text: 'text-blue-500',
    bg: 'bg-blue-500/10',
  },

  career: {
    dot: 'bg-amber-500',
    text: 'text-amber-500',
    bg: 'bg-amber-500/10',
  },

  club: {
    dot: 'bg-indigo-500',
    text: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
  },

  other: {
    dot: 'bg-zinc-500',
    text: 'text-zinc-500',
    bg: 'bg-zinc-500/10',
  },
}

function getCategoryStyle(category) {
  return (
    categoryStyles[
      String(category || 'other').toLowerCase()
    ] || categoryStyles.other
  )
}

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

function formatEventDate(date) {
  const eventDate = getValidDate(date)

  if (!eventDate) {
    return 'Date unavailable'
  }

  const today = new Date()

  const todayStart = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  )

  const eventStart = new Date(
    eventDate.getFullYear(),
    eventDate.getMonth(),
    eventDate.getDate(),
  )

  const difference =
    eventStart.getTime() -
    todayStart.getTime()

  const oneDay =
    1000 * 60 * 60 * 24

  if (difference === 0) {
    return 'Today'
  }

  if (difference === oneDay) {
    return 'Tomorrow'
  }

  if (
    difference > 0 &&
    difference <= oneDay * 7
  ) {
    return new Intl.DateTimeFormat(
      'en-IN',
      {
        weekday: 'long',
      },
    ).format(eventDate)
  }

  return new Intl.DateTimeFormat(
    'en-IN',
    {
      day: 'numeric',
      month: 'short',
    },
  ).format(eventDate)
}

function formatTime(time) {
  if (!time) {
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

  const match = value.match(
    /^(\d{1,2}):(\d{2})$/,
  )

  if (match) {
    const hours = Number(match[1])
    const minutes = Number(match[2])

    if (
      hours >= 0 &&
      hours <= 23 &&
      minutes >= 0 &&
      minutes <= 59
    ) {
      const period =
        hours >= 12 ? 'PM' : 'AM'

      const displayHour =
        hours % 12 || 12

      return `${displayHour}:${String(
        minutes,
      ).padStart(2, '0')} ${period}`
    }
  }

  return value
}

function UpcomingEvents() {
  const {
    events,
    loading,
    error,
  } = useDashboardEvents(3)

  return (
    <section className="group rounded-[28px] border border-zinc-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-zinc-900/5 sm:p-6 dark:border-zinc-800/80 dark:bg-zinc-900 dark:hover:shadow-black/20">

      {/* =========================
          HEADER
      ========================== */}

      <div className="flex items-start justify-between gap-4">

        <div className="flex items-center gap-3">

          <div className="grid size-9 place-items-center rounded-xl bg-indigo-500/10 text-indigo-500">
            <CalendarDays
              size={17}
              strokeWidth={1.8}
            />
          </div>

          <div>

            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-400">
              Campus calendar
            </p>

            <h2 className="mt-0.5 font-heading text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Upcoming events
            </h2>

          </div>

        </div>

        <button
          type="button"
          aria-label="View all events"
          className="grid size-9 shrink-0 place-items-center rounded-xl border border-zinc-200 text-zinc-400 transition-all duration-200 hover:-translate-y-px hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-white"
        >
          <ArrowUpRight
            size={17}
            strokeWidth={1.8}
          />
        </button>

      </div>

      {/* =========================
          LOADING
      ========================== */}

      {loading && (
        <div className="mt-6 space-y-3">

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex animate-pulse items-center gap-4 rounded-2xl p-3"
            >

              <div className="size-3 rounded-full bg-zinc-200 dark:bg-zinc-800" />

              <div className="flex-1">

                <div className="h-4 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />

                <div className="mt-2 h-3 w-1/2 rounded bg-zinc-100 dark:bg-zinc-800/70" />

              </div>

            </div>
          ))}

        </div>
      )}

      {/* =========================
          ERROR
      ========================== */}

      {!loading && error && (
        <div className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/5 px-4 py-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* =========================
          EMPTY
      ========================== */}

      {!loading &&
        !error &&
        events.length === 0 && (
          <div className="mt-6 rounded-2xl border border-dashed border-zinc-200 px-4 py-8 text-center dark:border-zinc-800">

            <CalendarDays
              size={24}
              className="mx-auto text-zinc-400"
            />

            <p className="mt-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              No upcoming events
            </p>

            <p className="mt-1 text-xs text-zinc-400">
              New campus events will appear here.
            </p>

          </div>
        )}

      {/* =========================
          EVENTS
      ========================== */}

      {!loading &&
        !error &&
        events.length > 0 && (
          <div className="mt-6 space-y-2">

            {events.map((event) => {

              const style =
                getCategoryStyle(
                  event.category,
                )

              return (
                <button
                  key={event._id}
                  type="button"
                  className="group/event flex w-full items-center gap-4 rounded-2xl border border-transparent p-3 text-left transition-all duration-200 hover:border-zinc-200 hover:bg-zinc-50 dark:hover:border-zinc-800 dark:hover:bg-zinc-800/50"
                >

                  {/* Event indicator */}

                  <div className="flex shrink-0 items-center justify-center">

                    <div
                      className={`size-2.5 rounded-full ${style.dot} ring-4 ring-zinc-50 dark:ring-zinc-900`}
                    />

                  </div>

                  {/* Event information */}

                  <div className="min-w-0 flex-1">

                    <div className="flex items-start justify-between gap-3">

                      <h3 className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                        {event.title}
                      </h3>

                      <span
                        className={`hidden shrink-0 rounded-full px-2 py-1 text-[9px] font-bold uppercase tracking-wider sm:block ${style.bg} ${style.text}`}
                      >
                        {event.category || 'Other'}
                      </span>

                    </div>

                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-zinc-400">

                      <span
                        className={`font-semibold ${style.text}`}
                      >
                        {formatEventDate(
                          event.date,
                        )}
                      </span>

                      <span className="flex items-center gap-1">
                        <Clock3 size={12} />

                        {formatTime(
                          event.startTime,
                        )}
                      </span>

                      <span className="flex min-w-0 items-center gap-1">

                        <MapPin size={12} />

                        <span className="truncate">
                          {event.location ||
                            'Location unavailable'}
                        </span>

                      </span>

                    </div>

                  </div>

                  {/* Arrow */}

                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-zinc-300 opacity-0 transition-all duration-200 group-hover/event:-translate-y-0.5 group-hover/event:translate-x-0.5 group-hover/event:opacity-100 dark:text-zinc-600"
                  />

                </button>
              )
            })}

          </div>
        )}

      {/* =========================
          FOOTER
      ========================== */}

      <button
        type="button"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 py-2.5 text-xs font-semibold text-zinc-500 transition-all duration-200 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 dark:border-zinc-800 dark:hover:border-indigo-500/20 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-400"
      >
        View all events

        <ArrowUpRight
          size={14}
          strokeWidth={1.8}
        />
      </button>

    </section>
  )
}

export default UpcomingEvents