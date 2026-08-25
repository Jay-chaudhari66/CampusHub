import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

import {
  clearAuthSession,
  getAccessToken,
  getRefreshToken,
  getStoredUser,
  saveAuthSession,
  updateAccessToken,
} from '../services/authStorage'

import {
  changePassword as changePasswordRequest,
  getCurrentUser,
  loginUser,
  refreshAccessToken,
  updateCurrentUser,
} from '../services/authService'

import {
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification as deleteNotificationRequest,
} from '../services/notificationService'

const AuthContext = createContext(null)

function extractUser(response) {
  const data = response?.data

  if (data?.user) {
    return data.user
  }

  if (data?.data?.user) {
    return data.data.user
  }

  if (data?.data) {
    return data.data
  }

  return data || null
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() =>
    getStoredUser(),
  )

  const [accessToken, setAccessToken] =
    useState(() => getAccessToken())

  const [loading, setLoading] =
    useState(true)

  /*
   * =========================
   * NOTIFICATIONS
   * =========================
   */

  const [notifications, setNotifications] =
    useState([])

  const [
    unreadNotificationCount,
    setUnreadNotificationCount,
  ] = useState(0)

  const isAuthenticated =
    Boolean(accessToken)

  /*
   * =========================
   * REFRESH SESSION
   * =========================
   */

  const refreshSession = useCallback(
    async () => {
      const refreshToken =
        getRefreshToken()

      if (!refreshToken) {
        clearAuthSession()
        setAccessToken(null)
        setUser(null)

        throw new Error(
          'Your session has expired. Please log in again.',
        )
      }

      try {
        const result =
          await refreshAccessToken(
            refreshToken,
          )

        const newAccessToken =
          result?.accessToken

        if (!newAccessToken) {
          throw new Error(
            'Unable to refresh your session.',
          )
        }

        updateAccessToken(
          newAccessToken,
        )

        setAccessToken(
          newAccessToken,
        )

        return newAccessToken
      } catch (error) {
        clearAuthSession()
        setAccessToken(null)
        setUser(null)

        throw new Error(
          'Your session has expired. Please log in again.',
        )
      }
    },
    [],
  )

  /*
   * =========================
   * LOAD CURRENT USER
   * =========================
   */

  const loadCurrentUser =
    useCallback(async () => {
      if (!accessToken) {
        setLoading(false)
        return
      }

      try {
        const response =
          await getCurrentUser(
            accessToken,
            refreshSession,
          )

        const currentUser =
          extractUser(response)

        if (!currentUser) {
          throw new Error(
            'Unable to retrieve current user.',
          )
        }

        setUser(currentUser)

        saveAuthSession({
          accessToken:
            getAccessToken(),
          refreshToken:
            getRefreshToken(),
          user: currentUser,
        })
      } catch (error) {
        console.error(
          'Failed to load current user:',
          error,
        )

        /*
         * If the request failed after
         * refresh handling, clear the
         * invalid authentication state.
         */
        if (
          error?.message ===
          'Your session has expired. Please log in again.'
        ) {
          clearAuthSession()
          setAccessToken(null)
          setUser(null)
        }
      } finally {
        setLoading(false)
      }
    }, [
      accessToken,
      refreshSession,
    ])

  /*
   * =========================
   * LOAD NOTIFICATIONS
   * =========================
   */

  const loadNotifications =
    useCallback(async () => {
      if (!accessToken) {
        setNotifications([])
        setUnreadNotificationCount(0)
        return
      }

      try {
        const notificationData =
          await getNotifications({
            accessToken,
            refreshSession,
          })

        const notificationList =
          Array.isArray(notificationData)
            ? notificationData
            : []

        setNotifications(
          notificationList,
        )

        const unreadCount =
          notificationList.filter(
            (notification) =>
              !notification.isRead,
          ).length

        setUnreadNotificationCount(
          unreadCount,
        )
      } catch (error) {
        console.error(
          'Failed to load notifications:',
          error,
        )

        /*
         * Never allow the notification
         * state to become undefined.
         */
        setNotifications([])
        setUnreadNotificationCount(0)
      }
    }, [
      accessToken,
      refreshSession,
    ])

  /*
   * =========================
   * MARK ONE AS READ
   * =========================
   */

  const markNotificationRead =
    useCallback(
      async (notificationId) => {
        const updatedNotification =
          await markNotificationAsRead(
            notificationId,
            {
              accessToken,
              refreshSession,
            },
          )

        setNotifications(
          (currentNotifications) =>
            currentNotifications.map(
              (notification) =>
                notification._id ===
                notificationId
                  ? {
                      ...notification,
                      ...(updatedNotification ||
                        {}),
                      isRead: true,
                    }
                  : notification,
            ),
        )

        setUnreadNotificationCount(
          (count) =>
            Math.max(0, count - 1),
        )

        return updatedNotification
      },
      [
        accessToken,
        refreshSession,
      ],
    )

  /*
   * =========================
   * MARK ALL AS READ
   * =========================
   */

  const markAllRead =
    useCallback(async () => {
      await markAllNotificationsAsRead({
        accessToken,
        refreshSession,
      })

      setNotifications(
        (currentNotifications) =>
          currentNotifications.map(
            (notification) => ({
              ...notification,
              isRead: true,
            }),
          ),
      )

      setUnreadNotificationCount(0)
    }, [
      accessToken,
      refreshSession,
    ])

  /*
   * =========================
   * DELETE NOTIFICATION
   * =========================
   */

  const deleteNotification =
    useCallback(
      async (notificationId) => {
        await deleteNotificationRequest(
          notificationId,
          {
            accessToken,
            refreshSession,
          },
        )

        setNotifications(
          (currentNotifications) =>
            currentNotifications.filter(
              (notification) =>
                notification._id !==
                notificationId,
            ),
        )

        /*
         * Only decrease unread count
         * if the deleted notification
         * was unread.
         */
        setUnreadNotificationCount(
          (count) => {
            const deletedNotification =
              notifications.find(
                (notification) =>
                  notification._id ===
                  notificationId,
              )

            if (
              deletedNotification &&
              !deletedNotification.isRead
            ) {
              return Math.max(
                0,
                count - 1,
              )
            }

            return count
          },
        )
      },
      [
        accessToken,
        refreshSession,
        notifications,
      ],
    )

  /*
   * =========================
   * INITIAL USER LOAD
   * =========================
   */

  useEffect(() => {
    loadCurrentUser()
  }, [loadCurrentUser])

  /*
   * =========================
   * LOAD NOTIFICATIONS
   * =========================
   */

  useEffect(() => {
    if (!loading && accessToken) {
      loadNotifications()
    }

    if (!accessToken) {
      setNotifications([])
      setUnreadNotificationCount(0)
    }
  }, [
    loading,
    accessToken,
    loadNotifications,
  ])

  /*
   * =========================
   * LOGIN
   * =========================
   */

  async function login(credentials) {
    setLoading(true)

    try {
      const response =
        await loginUser(credentials)

      const authData =
        response?.data

      if (!authData?.accessToken) {
        throw new Error(
          'Login succeeded, but no access token was returned.',
        )
      }

      const loggedInUser =
        authData.user ||
        authData.data?.user ||
        null

      saveAuthSession({
        accessToken:
          authData.accessToken,

        refreshToken:
          authData.refreshToken,

        user: loggedInUser,
      })

      setAccessToken(
        authData.accessToken,
      )

      setUser(loggedInUser)

      /*
       * Load notifications after
       * successful login.
       */
      try {
        const notificationData =
          await getNotifications({
            accessToken:
              authData.accessToken,
            refreshSession,
          })

        const notificationList =
          Array.isArray(notificationData)
            ? notificationData
            : []

        setNotifications(
          notificationList,
        )

        setUnreadNotificationCount(
          notificationList.filter(
            (notification) =>
              !notification.isRead,
          ).length,
        )
      } catch (notificationError) {
        console.error(
          'Failed to load notifications after login:',
          notificationError,
        )

        setNotifications([])
        setUnreadNotificationCount(0)
      }

      return authData
    } finally {
      setLoading(false)
    }
  }

  /*
   * =========================
   * UPDATE PROFILE
   * =========================
   */

  async function updateProfile(
    profileData,
  ) {
    if (!accessToken) {
      throw new Error(
        'You must be logged in to update your profile.',
      )
    }

    const response =
      await updateCurrentUser(
        accessToken,
        profileData,
        refreshSession,
      )

    const updatedUser =
      extractUser(response)

    if (!updatedUser) {
      throw new Error(
        'Profile was updated, but updated user data was not returned.',
      )
    }

    const currentAccessToken =
      getAccessToken()

    setAccessToken(
      currentAccessToken,
    )

    setUser(updatedUser)

    saveAuthSession({
      accessToken:
        currentAccessToken,

      refreshToken:
        getRefreshToken(),

      user: updatedUser,
    })

    return updatedUser
  }

  /*
   * =========================
   * CHANGE PASSWORD
   * =========================
   */

  async function changePassword(
    passwordData,
  ) {
    if (!accessToken) {
      throw new Error(
        'You must be logged in to change your password.',
      )
    }

    return changePasswordRequest(
      accessToken,
      passwordData,
      refreshSession,
    )
  }

  /*
   * =========================
   * LOGOUT
   * =========================
   */

  function logout() {
    clearAuthSession()

    setAccessToken(null)
    setUser(null)

    setNotifications([])
    setUnreadNotificationCount(0)
  }

  /*
   * =========================
   * CONTEXT VALUE
   * =========================
   */

  const value = useMemo(
    () => ({
      user,
      accessToken,
      isAuthenticated,
      loading,

      login,
      logout,

      updateProfile,
      changePassword,

      refreshSession,

      notifications,
      unreadNotificationCount,

      loadNotifications,
      markNotificationRead,
      markAllRead,
      deleteNotification,
    }),
    [
      user,
      accessToken,
      isAuthenticated,
      loading,

      notifications,
      unreadNotificationCount,

      loadNotifications,
      markNotificationRead,
      markAllRead,
      deleteNotification,

      refreshSession,
    ],
  )

  return (
    <AuthContext.Provider
      value={value}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context =
    useContext(AuthContext)

  if (!context) {
    throw new Error(
      'useAuth must be used inside an AuthProvider.',
    )
  }

  return context
}