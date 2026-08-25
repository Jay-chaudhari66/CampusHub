import { useState } from 'react'
import {
  Search,
  Bell,
  Plus,
  Menu,
  LogOut,
  User,
  ChevronDown,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../store/AuthContext'
import { useRolePreview } from '../../store/RolePreviewContext'

function Navbar({ onMenuClick }) {
  const navigate = useNavigate()

  const { user, logout } = useAuth()
  const { previewRole, setPreviewRole } = useRolePreview()

  const [profileOpen, setProfileOpen] = useState(false)
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false)

  function handleLogout() {
    logout()
    setProfileOpen(false)

    navigate('/login', {
      replace: true,
    })
  }

  const userName =
    user?.name ||
    user?.fullName ||
    user?.username ||
    'Student'

  const userInitial =
    userName?.charAt(0)?.toUpperCase() || 'J'

  const roles = [
    {
      id: 'student',
      label: 'Student',
      description: 'Student portal',
    },
    {
      id: 'faculty',
      label: 'Faculty',
      description: 'Faculty portal',
    },
    {
      id: 'super_admin',
      label: 'Super Admin',
      description: 'System administration',
    },
  ]

  return (
    <header className="relative z-[100] flex h-[72px] items-center gap-3 border-b border-zinc-800/80 bg-zinc-950/90 px-4 backdrop-blur-2xl sm:px-6">

      {/* Mobile Menu */}
      <button
        type="button"
        aria-label="Open navigation menu"
        onClick={onMenuClick}
        className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition-all duration-200 hover:bg-white/10 hover:text-white lg:hidden"
      >
        <Menu size={19} />
      </button>

      {/* Search */}
      <div className="flex h-10 w-full max-w-md items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 text-zinc-500 backdrop-blur-xl transition-all duration-200 focus-within:border-indigo-500/40 focus-within:bg-white/[0.07]">

        <Search
          size={17}
          strokeWidth={1.8}
        />

        <input
          type="search"
          placeholder="Search CampusHub..."
          aria-label="Search CampusHub"
          className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
        />

        <kbd className="hidden rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] text-zinc-500 sm:block">
          ⌘ K
        </kbd>
      </div>

      {/* Right Side */}
      <div className="ml-auto flex shrink-0 items-center gap-2">

        {/* Role Preview */}
        <div className="relative z-[120] hidden sm:block">

          <button
            type="button"
            onClick={() =>
              setRoleDropdownOpen((open) => !open)
            }
            className="group flex h-10 items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 text-sm font-medium text-indigo-300 shadow-sm transition-all duration-300 hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:shadow-lg hover:shadow-indigo-500/10"
          >
            <span className="size-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]" />

            <span>
              Preview:
              <span className="ml-1 font-semibold capitalize">
                {previewRole.replace('_', ' ')}
              </span>
            </span>

            <ChevronDown
              size={15}
              className={`text-indigo-300 transition-transform duration-200 ${
                roleDropdownOpen
                  ? 'rotate-180'
                  : ''
              }`}
            />
          </button>

          {roleDropdownOpen && (
            <>
              {/* Backdrop */}
              <div
                className="fixed inset-0 z-[110]"
                onClick={() =>
                  setRoleDropdownOpen(false)
                }
              />

              {/* Dropdown */}
              <div className="absolute right-0 top-12 z-[120] w-60 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/95 p-1.5 shadow-2xl shadow-black/50 backdrop-blur-2xl">

                {/* Header */}
                <div className="px-3 pb-2 pt-2">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                    Development Preview
                  </p>
                </div>

                {/* Roles */}
                {roles.map((role) => {
                  const active =
                    previewRole === role.id

                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => {
                        setPreviewRole(role.id)
                        setRoleDropdownOpen(false)
                      }}
                      className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all duration-200 ${
                        active
                          ? 'bg-indigo-500/15 text-white'
                          : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {/* Icon */}
                      <span
                        className={`grid size-8 shrink-0 place-items-center rounded-lg text-xs font-bold ${
                          active
                            ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                            : 'bg-zinc-800 text-zinc-400 group-hover:bg-zinc-700'
                        }`}
                      >
                        {role.label.charAt(0)}
                      </span>

                      {/* Text */}
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold">
                          {role.label}
                        </span>

                        <span className="block text-[11px] text-zinc-500">
                          {role.description}
                        </span>
                      </span>

                      {/* Active Indicator */}
                      {active && (
                        <span className="size-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.9)]" />
                      )}
                    </button>
                  )
                })}
              </div>
            </>
          )}
        </div>

        {/* Create */}
        <button
          type="button"
          className="group flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-500 bg-[length:200%_100%] px-3 text-xs font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[position:100%_0] hover:shadow-xl hover:shadow-indigo-500/30 sm:px-4"
        >
          <Plus
            size={17}
            className="transition-transform duration-300 group-hover:rotate-90"
          />

          <span className="hidden sm:inline">
            Create
          </span>
        </button>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative grid size-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 transition-all duration-200 hover:bg-white/10 hover:text-white"
        >
          <Bell
            size={18}
            strokeWidth={1.8}
          />

          <span className="absolute right-2 top-2 size-1.5 rounded-full bg-red-500 ring-2 ring-zinc-950" />
        </button>

        {/* Profile */}
        <div className="relative z-[120]">

          <button
            type="button"
            aria-label="Open profile menu"
            aria-expanded={profileOpen}
            onClick={() =>
              setProfileOpen((open) => !open)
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

          {/* Profile Dropdown */}
          {profileOpen && (
            <div className="absolute right-0 top-12 z-[200] w-72 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/95 shadow-2xl shadow-black/50 backdrop-blur-2xl">

              {/* User Information */}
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

              {/* Menu */}
              <div className="p-2">

                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false)
                    navigate('/profile')
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-zinc-400 transition-all duration-200 hover:bg-white/5 hover:text-white"
                >
                  <User size={18} />
                  <span>Profile</span>
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-red-400 transition-all duration-200 hover:bg-red-500/10 hover:text-red-300"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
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