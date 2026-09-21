import { useState } from 'react'

import {
  Bell,
  Menu,
  LogOut,
  User,
  ChevronDown,
  Sparkles,
} from 'lucide-react'

import {
  useLocation,
  useNavigate,
} from 'react-router-dom'

import { useAuth } from '../../store/AuthContext'

function Navbar({ onMenuClick }) {
  const navigate = useNavigate()
  const location = useLocation()

  const {
    user,
    logout,
    unreadNotificationCount,
  } = useAuth()

  const [profileOpen, setProfileOpen] =
    useState(false)

  /* ==================================================
     PAGE TITLE
  ================================================== */

  function getPageTitle() {
    const path = location.pathname

    if (path === '/student/dashboard') {
      return 'Student Dashboard'
    }

    if (path === '/faculty/dashboard') {
      return 'Faculty Dashboard'
    }

    if (path === '/admin/dashboard') {
      return 'Admin Dashboard'
    }

    if (path === '/academics') {
      return 'Courses'
    }

    if (path === '/events') {
      return 'Events'
    }

    if (path === '/classmates') {
      return 'Classmates'
    }

    if (path === '/clubs') {
      return 'Clubs'
    }

    if (path === '/notifications') {
      return 'Notifications'
    }

    if (path === '/profile') {
      return 'Profile'
    }

    return 'CampusHub'
  }

  const pageTitle = getPageTitle()

  /* ==================================================
     USER INFORMATION
  ================================================== */

  const userName =
    user?.name ||
    user?.fullName ||
    user?.username ||
    'Student'

  const userInitial =
    userName?.charAt(0)?.toUpperCase() ||
    'J'

  /* ==================================================
     LOGOUT
  ================================================== */

  function handleLogout() {
    logout()

    setProfileOpen(false)

    navigate('/login', {
      replace: true,
    })
  }

  /* ==================================================
     NAVBAR
  ================================================== */

  return (
    <header className="relative z-[100] flex h-[72px] items-center gap-3 border-b border-zinc-800/80 bg-zinc-950/90 px-4 backdrop-blur-2xl sm:px-6">

      {/* ==================================================
          MOBILE MENU
      ================================================== */}

      <button
        type="button"
        aria-label="Open navigation menu"
        onClick={onMenuClick}
        className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition-all duration-200 hover:bg-white/10 hover:text-white lg:hidden"
      >
        <Menu
          size={19}
          strokeWidth={1.8}
        />
      </button>

      {/* ==================================================
          PAGE TITLE
      ================================================== */}

      <div className="flex min-w-0 items-center gap-3">

        <div className="hidden size-9 shrink-0 place-items-center rounded-xl bg-indigo-500/10 text-indigo-400 sm:grid">
          <Sparkles
            size={18}
            strokeWidth={1.8}
          />
        </div>

        <h1 className="truncate font-heading text-lg font-semibold tracking-tight text-zinc-200 sm:text-xl">
          {pageTitle}
        </h1>

      </div>

      {/* ==================================================
          RIGHT SIDE
      ================================================== */}

      <div className="ml-auto flex shrink-0 items-center gap-2">

        {/* ==================================================
            NOTIFICATIONS
        ================================================== */}

        <button
          type="button"
          aria-label="Open notifications"
          onClick={() => {
            setProfileOpen(false)

            navigate('/notifications')
          }}
          className="relative grid size-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 transition-all duration-200 hover:bg-white/10 hover:text-white"
        >
          <Bell
            size={18}
            strokeWidth={1.8}
          />

          {unreadNotificationCount > 0 && (
            <>
              <span className="absolute right-2 top-2 size-1.5 rounded-full bg-red-500 ring-2 ring-zinc-950" />

              <span className="sr-only">
                {unreadNotificationCount}{' '}
                unread notifications
              </span>
            </>
          )}
        </button>

        {/* ==================================================
            PROFILE
        ================================================== */}

        <div className="relative z-[120]">

          <button
            type="button"
            aria-label="Open profile menu"
            aria-expanded={profileOpen}
            onClick={() =>
              setProfileOpen(
                (open) => !open,
              )
            }
            className="flex h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-1.5 transition-all duration-200 hover:bg-white/10"
          >

            <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-xs font-bold text-white shadow-lg shadow-indigo-500/20">
              {userInitial}
            </span>

            <ChevronDown
              size={14}
              className={`mr-1 text-zinc-500 transition-transform duration-200 ${
                profileOpen
                  ? 'rotate-180'
                  : ''
              }`}
            />

          </button>

          {/* ==================================================
              PROFILE DROPDOWN
          ================================================== */}

          {profileOpen && (
            <div className="absolute right-0 top-12 z-[200] w-72 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/95 shadow-2xl shadow-black/50 backdrop-blur-2xl">

              <div className="border-b border-white/10 p-4">

                <div className="flex items-center gap-3">

                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white">
                    {userInitial}
                  </span>

                  <div className="min-w-0">

                    <p className="truncate text-sm font-semibold text-white">
                      {userName}
                    </p>

                    <p className="truncate text-xs text-zinc-500">
                      {user?.email ||
                        'CampusHub student'}
                    </p>

                  </div>

                </div>

              </div>

              <div className="p-2">

                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false)

                    navigate('/profile')
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-zinc-400 transition-all duration-200 hover:bg-white/5 hover:text-white"
                >
                  <User
                    size={18}
                    strokeWidth={1.8}
                  />

                  <span>
                    Profile
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-red-400 transition-all duration-200 hover:bg-red-500/10 hover:text-red-300"
                >
                  <LogOut
                    size={18}
                    strokeWidth={1.8}
                  />

                  <span>
                    Logout
                  </span>
                </button>

              </div>

            </div>
          )}

        </div>

      </div>

    </header>
  )
}

export default Navbar