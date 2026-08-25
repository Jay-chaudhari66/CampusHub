import { useCallback, useEffect, useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  Users,
} from 'lucide-react'

import { useAuth } from '../../../store/AuthContext'
import { getEvents } from '../../../services/eventService'

const staticStats = [
  {
    label: 'Active Clubs',
    value: '24',
    change: '+4 this month',
    icon: Users,
    color: 'violet',
  },
  {
    label: 'Resources',
    value: '128',
    change: '+12 this week',
    icon: BookOpen,
    color: 'blue',
  },
  {
    label: 'Opportunities',
    value: '18',
    change: '5 new today',
    icon: BriefcaseBusiness,
    color: 'emerald',
  },
]

const colorClasses = {
  indigo: {
    icon: 'bg-indigo-500/10 text-indigo-500',
    glow: 'bg-indigo-500/5',
  },
  violet: {
    icon: 'bg-violet-500/10 text-violet-500',
    glow: 'bg-violet-500/5',
  },
  blue: {
    icon: 'bg-blue-500/10 text-blue-500',
    glow: 'bg-blue-500/5',
  },
  emerald: {
    icon: 'bg-emerald-500/10 text-emerald-500',
    glow: 'bg-emerald-500/5',
  },
}

function getEventDate(event) {
  if (!event?.date) {
    return null
  }

  const date = new Date(event.date)

  if (Number.isNaN(date.getTime())) {
    return null
  }

  return date
}

function getStartOfWeek(date) {
  const result = new Date(date)

  const day = result.getDay()

  const difference =
    day === 0
      ? -6
      : 1 - day

  result.setDate(
    result.getDate() + difference,
  )

  result.setHours(0, 0, 0, 0)

  return result
}

function getEndOfWeek(date) {
  const result = getStartOfWeek(date)

  result.setDate(
    result.getDate() + 6,
  )

  result.setHours(
    23,
    59,
    59,
    999,
  )

  return result
}

function QuickStats() {
  const {
    accessToken,
    refreshSession,
  } = useAuth()

  const [eventStats, setEventStats] =
    useState({
      upcoming: 0,
      thisWeek: 0,
    })

  const [loadingEvents, setLoadingEvents] =
    useState(true)

  const loadEventStats = useCallback(
    async () => {
      if (!accessToken) {
        setLoadingEvents(false)
        return
      }

      try {
        setLoadingEvents(true)

        const eventData =
          await getEvents({
            accessToken,
            refreshSession,
          })

        const events =
          Array.isArray(eventData)
            ? eventData
            : []

        const now = new Date()

        const weekStart =
          getStartOfWeek(now)

        const weekEnd =
          getEndOfWeek(now)

        const upcomingEvents =
          events.filter((event) => {
            const eventDate =
              getEventDate(event)

            if (!eventDate) {
              return false
            }

            return eventDate >= now
          })

        const eventsThisWeek =
          events.filter((event) => {
            const eventDate =
              getEventDate(event)

            if (!eventDate) {
              return false
            }

            return (
              eventDate >= weekStart &&
              eventDate <= weekEnd
            )
          })

        setEventStats({
          upcoming:
            upcomingEvents.length,

          thisWeek:
            eventsThisWeek.length,
        })
      } catch (error) {
        console.error(
          'Failed to load event statistics:',
          error,
        )
      } finally {
        setLoadingEvents(false)
      }
    },
    [
      accessToken,
      refreshSession,
    ],
  )

  useEffect(() => {
    loadEventStats()
  }, [loadEventStats])

  const stats = [
    {
      label: 'Upcoming Events',

      value: loadingEvents
        ? '—'
        : String(eventStats.upcoming),

      change: loadingEvents
        ? 'Loading...'
        : `+${eventStats.thisWeek} this week`,

      icon: CalendarDays,
      color: 'indigo',
    },

    ...staticStats,
  ]

  return (
    <div className="grid h-full grid-cols-2 gap-3">

      {stats.map((stat) => {
        const Icon = stat.icon

        const colors =
          colorClasses[stat.color]

        return (
          <article
            key={stat.label}
            className="group relative min-h-[158px] overflow-hidden rounded-[26px] border border-zinc-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-900/5 sm:p-5 dark:border-zinc-800/80 dark:bg-zinc-900 dark:hover:border-zinc-700 dark:hover:shadow-black/20"
          >

            {/* Background glow */}

            <div
              className={`pointer-events-none absolute -right-10 -top-10 size-28 rounded-full ${colors.glow} opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100`}
            />

            {/* =========================
                TOP
            ========================== */}

            <div className="relative flex items-start justify-between">

              <div
                className={`grid size-10 place-items-center rounded-xl ${colors.icon}`}
              >
                <Icon
                  size={19}
                  strokeWidth={1.8}
                />
              </div>

              <ArrowUpRight
                size={15}
                className="text-zinc-300 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 dark:text-zinc-600"
              />

            </div>

            {/* =========================
                VALUE
            ========================== */}

            <div className="relative mt-6">

              <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                {stat.label}
              </p>

              <div className="mt-1 flex items-end justify-between gap-2">

                <span className="font-heading text-2xl font-bold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-[28px]">
                  {stat.value}
                </span>

                <span
                  className={[
                    'hidden text-[10px] font-semibold sm:block',
                    loadingEvents &&
                    stat.label === 'Upcoming Events'
                      ? 'text-zinc-400'
                      : 'text-emerald-500',
                  ].join(' ')}
                >
                  {stat.change}
                </span>

              </div>

            </div>

          </article>
        )
      })}

    </div>
  )
}

export default QuickStats