import {
  Bell,
  Check,
  CheckCheck,
  Clock,
  Info,
  Trash2,
} from 'lucide-react'
import { useState } from 'react'

import { useAuth } from '../../store/AuthContext'

function Notifications() {
  const {
    notifications,
    unreadNotificationCount,
    markNotificationRead,
    markAllRead,
    deleteNotification,
  } = useAuth()

  const [
    actionLoading,
    setActionLoading,
  ] = useState(false)

  const [error, setError] =
    useState('')

  const loading = false

  async function handleMarkAsRead(
    notificationId,
  ) {
    setError('')

    try {
      await markNotificationRead(
        notificationId,
      )
    } catch (notificationError) {
      console.error(
        'Failed to mark notification as read:',
        notificationError,
      )

      setError(
        notificationError?.message ||
          'Unable to mark notification as read.',
      )
    }
  }

  async function handleMarkAllAsRead() {
    setActionLoading(true)
    setError('')

    try {
      await markAllRead()
    } catch (notificationError) {
      console.error(
        'Failed to mark all notifications as read:',
        notificationError,
      )

      setError(
        notificationError?.message ||
          'Unable to mark all notifications as read.',
      )
    } finally {
      setActionLoading(false)
    }
  }

  async function handleDelete(
    notificationId,
  ) {
    setError('')

    try {
      await deleteNotification(
        notificationId,
      )
    } catch (notificationError) {
      console.error(
        'Failed to delete notification:',
        notificationError,
      )

      setError(
        notificationError?.message ||
          'Unable to delete notification.',
      )
    }
  }

  function formatDate(date) {
    if (!date) {
      return ''
    }

    return new Date(
      date,
    ).toLocaleString(
      undefined,
      {
        dateStyle: 'medium',
        timeStyle: 'short',
      },
    )
  }

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* Header */}

      <header className="mb-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-200/70 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-400">
              <Bell size={13} />
              CampusHub notifications
            </div>

            <h1 className="font-heading text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Notifications
            </h1>

            <p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
              Stay updated with everything
              happening around your campus.
            </p>
          </div>

          {notifications.length > 0 && (
            <button
              type="button"
              onClick={
                handleMarkAllAsRead
              }
              disabled={
                actionLoading ||
                unreadNotificationCount ===
                  0
              }
              className="flex h-10 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 text-xs font-semibold text-zinc-700 shadow-sm transition-all hover:-translate-y-px hover:border-indigo-200 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-500/30 dark:hover:text-indigo-400"
            >
              <CheckCheck size={16} />

              {actionLoading
                ? 'Updating...'
                : 'Mark all as read'}
            </button>
          )}
        </div>

        {/* Stats */}

        {!loading &&
          notifications.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              <div className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900">
                {notifications.length}{' '}
                {notifications.length === 1
                  ? 'notification'
                  : 'notifications'}
              </div>

              {unreadNotificationCount >
                0 && (
                <div className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-400">
                  {unreadNotificationCount}{' '}
                  unread
                </div>
              )}
            </div>
          )}
      </header>

      {/* Error */}

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400"
        >
          {error}
        </div>
      )}

      {/* Empty */}

      {!loading &&
        notifications.length === 0 && (
          <section className="rounded-[28px] border border-zinc-200 bg-white px-6 py-16 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-indigo-500/10 text-indigo-500">
              <Bell size={24} />
            </div>

            <h2 className="mt-5 font-heading text-xl font-bold text-zinc-950 dark:text-white">
              You're all caught up
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500 dark:text-zinc-400">
              You don't have any
              notifications right now.
              We'll let you know when
              something important happens.
            </p>
          </section>
        )}

      {/* Notifications */}

      {!loading &&
        notifications.length > 0 && (
          <section className="space-y-3">
            {notifications.map(
              (notification) => (
                <article
                  key={
                    notification._id
                  }
                  className={[
                    'group relative rounded-3xl border p-5 shadow-sm transition-all duration-200',
                    notification.isRead
                      ? 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900'
                      : 'border-indigo-200/70 bg-indigo-50/40 shadow-indigo-500/5 dark:border-indigo-500/20 dark:bg-indigo-500/5',
                  ].join(' ')}
                >
                  <div className="flex gap-4">
                    {/* Icon */}

                    <div
                      className={[
                        'grid size-11 shrink-0 place-items-center rounded-2xl',
                        notification.isRead
                          ? 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                          : 'bg-indigo-500/10 text-indigo-500',
                      ].join(' ')}
                    >
                      {notification.isRead ? (
                        <Check size={19} />
                      ) : (
                        <Info size={19} />
                      )}
                    </div>

                    {/* Content */}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h2 className="truncate text-sm font-bold text-zinc-950 dark:text-white">
                              {
                                notification.title
                              }
                            </h2>

                            {!notification.isRead && (
                              <span className="size-2 shrink-0 rounded-full bg-indigo-500" />
                            )}
                          </div>

                          <p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                            {
                              notification.message
                            }
                          </p>
                        </div>

                        <span className="flex shrink-0 items-center gap-1 text-[11px] font-medium text-zinc-400">
                          <Clock size={12} />

                          {formatDate(
                            notification.createdAt,
                          )}
                        </span>
                      </div>

                      {/* Actions */}

                      <div className="mt-4 flex items-center gap-2">
                        {!notification.isRead && (
                          <button
                            type="button"
                            onClick={() =>
                              handleMarkAsRead(
                                notification._id,
                              )
                            }
                            className="flex items-center gap-1.5 rounded-lg bg-indigo-500 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-indigo-600"
                          >
                            <Check size={13} />
                            Mark as read
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(
                              notification._id,
                            )
                          }
                          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold text-zinc-400 transition-colors hover:bg-red-500/10 hover:text-red-500"
                        >
                          <Trash2 size={13} />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ),
            )}
          </section>
        )}
    </div>
  )
}

export default Notifications