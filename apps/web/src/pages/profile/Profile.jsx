import { useEffect, useState } from 'react'
import {
  BadgeCheck,
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  LockKeyhole,
  Mail,
  Pencil,
  ShieldCheck,
  User,
  X,
} from 'lucide-react'

import { useAuth } from '../../store/AuthContext'

function Profile() {
  const {
    user,
    updateProfile,
    changePassword,
  } = useAuth()

  const [isEditing, setIsEditing] =
    useState(false)

  const [isSaving, setIsSaving] =
    useState(false)

  const [error, setError] =
    useState('')

  const [success, setSuccess] =
    useState('')

  const [passwordError, setPasswordError] =
    useState('')

  const [passwordSuccess, setPasswordSuccess] =
    useState('')

  const [isChangingPassword, setIsChangingPassword] =
    useState(false)

  const [showCurrentPassword, setShowCurrentPassword] =
    useState(false)

  const [showNewPassword, setShowNewPassword] =
    useState(false)

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false)

  const [formData, setFormData] =
    useState({
      fullName: user?.fullName || '',
      avatar: user?.avatar || '',
    })

  const [passwordData, setPasswordData] =
    useState({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    })

  useEffect(() => {
    setFormData({
      fullName: user?.fullName || '',
      avatar: user?.avatar || '',
    })
  }, [user])

  const fullName =
    user?.fullName || 'Student'

  const email =
    user?.email || ''

  const role =
    user?.role || 'student'

  const status =
    user?.status || 'pending'

  const avatar =
    user?.avatar || ''

  const initial =
    fullName.charAt(0).toUpperCase()

  function handleInputChange(event) {
    const {
      name,
      value,
    } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))

    setError('')
    setSuccess('')
  }

  function handlePasswordChange(event) {
    const {
      name,
      value,
    } = event.target

    setPasswordData((current) => ({
      ...current,
      [name]: value,
    }))

    setPasswordError('')
    setPasswordSuccess('')
  }

  function handleEdit() {
    setFormData({
      fullName:
        user?.fullName || '',
      avatar:
        user?.avatar || '',
    })

    setError('')
    setSuccess('')
    setIsEditing(true)
  }

  function handleCancel() {
    setFormData({
      fullName:
        user?.fullName || '',
      avatar:
        user?.avatar || '',
    })

    setError('')
    setSuccess('')
    setIsEditing(false)
  }

  async function handleSubmit(event) {
    event.preventDefault()

    setError('')
    setSuccess('')

    const trimmedName =
      formData.fullName.trim()

    const trimmedAvatar =
      formData.avatar.trim()

    if (trimmedName.length < 3) {
      setError(
        'Full name must be at least 3 characters.',
      )
      return
    }

    if (trimmedName.length > 100) {
      setError(
        'Full name must not exceed 100 characters.',
      )
      return
    }

    if (
      trimmedAvatar &&
      !/^https?:\/\/[\w.-]+(:\d+)?(\/[^\s]*)?$/i.test(
        trimmedAvatar,
      )
    ) {
      setError(
        'Avatar must be a valid URL.',
      )
      return
    }

    setIsSaving(true)

    try {
      await updateProfile({
        fullName: trimmedName,
        avatar: trimmedAvatar,
      })

      setSuccess(
        'Profile updated successfully.',
      )

      setIsEditing(false)
    } catch (updateError) {
      setError(
        updateError?.message ||
          'Unable to update your profile. Please try again.',
      )
    } finally {
      setIsSaving(false)
    }
  }

  async function handlePasswordSubmit(
    event,
  ) {
    event.preventDefault()

    setPasswordError('')
    setPasswordSuccess('')

    const currentPassword =
      passwordData.currentPassword

    const newPassword =
      passwordData.newPassword

    const confirmPassword =
      passwordData.confirmPassword

    if (!currentPassword) {
      setPasswordError(
        'Current password is required.',
      )
      return
    }

    if (newPassword.length < 8) {
      setPasswordError(
        'New password must be at least 8 characters.',
      )
      return
    }

    if (
      newPassword !==
      confirmPassword
    ) {
      setPasswordError(
        'New passwords do not match.',
      )
      return
    }

    if (
      currentPassword ===
      newPassword
    ) {
      setPasswordError(
        'New password must be different from your current password.',
      )
      return
    }

    setIsChangingPassword(true)

    try {
      await changePassword({
        currentPassword,
        newPassword,
        confirmPassword,
      })

      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      })

      setPasswordSuccess(
        'Password changed successfully.',
      )
    } catch (changeError) {
      setPasswordError(
        changeError?.message ||
          'Unable to change your password. Please try again.',
      )
    } finally {
      setIsChangingPassword(false)
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="mb-7">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-500">
          Account
        </p>

        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
          Profile
        </h1>

        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Manage your CampusHub account and personal information.
        </p>
      </div>

      {success && (
        <div className="mb-5 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400">
          <CheckCircle2
            size={18}
            className="shrink-0"
          />

          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="mb-5 flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400">
          <X
            size={18}
            className="shrink-0"
          />

          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <section className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="h-28 bg-gradient-to-br from-indigo-500 via-violet-500 to-blue-500" />

          <div className="relative px-6 pb-6">
            <div className="-mt-14 flex items-end justify-between">
              <div className="relative">
                {avatar ? (
                  <img
                    src={avatar}
                    alt={fullName}
                    className="size-28 rounded-3xl border-4 border-white object-cover shadow-lg dark:border-zinc-900"
                  />
                ) : (
                  <div className="grid size-28 place-items-center rounded-3xl border-4 border-white bg-gradient-to-br from-indigo-500 to-violet-500 font-heading text-4xl font-bold text-white shadow-lg dark:border-zinc-900">
                    {initial}
                  </div>
                )}

                <div className="absolute -bottom-2 -right-2 grid size-9 place-items-center rounded-xl border border-zinc-200 bg-white text-zinc-600 shadow-md dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  <Camera size={16} />
                </div>
              </div>
            </div>

            <div className="mt-5">
              <h2 className="font-heading text-xl font-bold text-zinc-950 dark:text-white">
                {fullName}
              </h2>

              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {email}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold capitalize text-indigo-500">
                <User size={13} />
                {role}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold capitalize text-emerald-500">
                <BadgeCheck size={13} />
                {status}
              </span>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-7 lg:col-span-2">
          {isEditing ? (
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-indigo-500">
                    Edit profile
                  </span>

                  <h2 className="mt-2 font-heading text-xl font-bold text-zinc-950 dark:text-white">
                    Personal information
                  </h2>

                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    Update the information shown on your CampusHub profile.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCancel}
                    disabled={isSaving}
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-sm font-semibold text-zinc-600 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <X size={16} />
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isSaving}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-3.5 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSaving ? (
                      <>
                        <Loader2
                          size={16}
                          className="animate-spin"
                        />
                        Saving...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={16} />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-sm font-semibold text-zinc-800 dark:text-zinc-200"
                  >
                    Full name
                  </label>

                  <div className="relative">
                    <User
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                    />

                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      maxLength={100}
                      disabled={isSaving}
                      className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-10 pr-4 text-sm text-zinc-950 outline-none transition-all placeholder:text-zinc-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-zinc-900"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <p className="mt-2 text-xs text-zinc-400">
                    Your name must be between 3 and 100 characters.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="avatar"
                    className="mb-2 block text-sm font-semibold text-zinc-800 dark:text-zinc-200"
                  >
                    Avatar URL
                  </label>

                  <div className="relative">
                    <Camera
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                    />

                    <input
                      id="avatar"
                      name="avatar"
                      type="url"
                      value={formData.avatar}
                      onChange={handleInputChange}
                      disabled={isSaving}
                      className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-10 pr-4 text-sm text-zinc-950 outline-none transition-all placeholder:text-zinc-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-zinc-900"
                      placeholder="https://example.com/avatar.jpg"
                    />
                  </div>

                  <p className="mt-2 text-xs text-zinc-400">
                    Leave empty if you don't want to use a profile image.
                  </p>
                </div>
              </div>
            </form>
          ) : (
            <>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-indigo-500">
                    Personal information
                  </span>

                  <h2 className="mt-2 font-heading text-xl font-bold text-zinc-950 dark:text-white">
                    Account details
                  </h2>

                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    Your current CampusHub account information.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleEdit}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-sm font-semibold text-zinc-600 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  <Pencil size={15} />
                  Edit
                </button>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="flex items-center gap-3">
                    <div className="grid size-9 place-items-center rounded-xl bg-indigo-500/10 text-indigo-500">
                      <User size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-400">
                        Full name
                      </p>

                      <p className="mt-1 truncate text-sm font-semibold text-zinc-950 dark:text-white">
                        {fullName}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="flex items-center gap-3">
                    <div className="grid size-9 place-items-center rounded-xl bg-blue-500/10 text-blue-500">
                      <Mail size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-400">
                        Email address
                      </p>

                      <p className="mt-1 truncate text-sm font-semibold text-zinc-950 dark:text-white">
                        {email}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="flex items-center gap-3">
                    <div className="grid size-9 place-items-center rounded-xl bg-violet-500/10 text-violet-500">
                      <ShieldCheck size={17} />
                    </div>

                    <div>
                      <p className="text-xs font-medium text-zinc-400">
                        Account status
                      </p>

                      <p className="mt-1 text-sm font-semibold capitalize text-zinc-950 dark:text-white">
                        {status}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="flex items-center gap-3">
                    <div className="grid size-9 place-items-center rounded-xl bg-emerald-500/10 text-emerald-500">
                      <BadgeCheck size={17} />
                    </div>

                    <div>
                      <p className="text-xs font-medium text-zinc-400">
                        Email verification
                      </p>

                      <p className="mt-1 text-sm font-semibold text-zinc-950 dark:text-white">
                        {user?.isEmailVerified
                          ? 'Verified'
                          : 'Not verified'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </section>
      </div>

      <section className="mt-5 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-indigo-500">
              Security
            </span>

            <h2 className="mt-2 flex items-center gap-2 font-heading text-xl font-bold text-zinc-950 dark:text-white">
              <LockKeyhole
                size={21}
                className="text-indigo-500"
              />
              Change password
            </h2>

            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Update your CampusHub account password securely.
            </p>
          </div>

          <div className="hidden size-11 place-items-center rounded-2xl bg-indigo-500/10 text-indigo-500 sm:grid">
            <KeyRound size={20} />
          </div>
        </div>

        {passwordSuccess && (
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400">
            <CheckCircle2
              size={18}
              className="shrink-0"
            />

            <span>{passwordSuccess}</span>
          </div>
        )}

        {passwordError && (
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400">
            <X
              size={18}
              className="shrink-0"
            />

            <span>{passwordError}</span>
          </div>
        )}

        <form
          onSubmit={handlePasswordSubmit}
          className="mt-7"
        >
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div>
              <label
                htmlFor="currentPassword"
                className="mb-2 block text-sm font-semibold text-zinc-800 dark:text-zinc-200"
              >
                Current password
              </label>

              <div className="relative">
                <KeyRound
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                />

                <input
                  id="currentPassword"
                  name="currentPassword"
                  type={
                    showCurrentPassword
                      ? 'text'
                      : 'password'
                  }
                  value={
                    passwordData.currentPassword
                  }
                  onChange={
                    handlePasswordChange
                  }
                  disabled={
                    isChangingPassword
                  }
                  className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-10 pr-11 text-sm text-zinc-950 outline-none transition-all placeholder:text-zinc-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-zinc-900"
                  placeholder="Current password"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowCurrentPassword(
                      (value) => !value,
                    )
                  }
                  disabled={
                    isChangingPassword
                  }
                  aria-label={
                    showCurrentPassword
                      ? 'Hide current password'
                      : 'Show current password'
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  {showCurrentPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="newPassword"
                className="mb-2 block text-sm font-semibold text-zinc-800 dark:text-zinc-200"
              >
                New password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                />

                <input
                  id="newPassword"
                  name="newPassword"
                  type={
                    showNewPassword
                      ? 'text'
                      : 'password'
                  }
                  value={
                    passwordData.newPassword
                  }
                  onChange={
                    handlePasswordChange
                  }
                  disabled={
                    isChangingPassword
                  }
                  minLength={8}
                  className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-10 pr-11 text-sm text-zinc-950 outline-none transition-all placeholder:text-zinc-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-zinc-900"
                  placeholder="New password"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowNewPassword(
                      (value) => !value,
                    )
                  }
                  disabled={
                    isChangingPassword
                  }
                  aria-label={
                    showNewPassword
                      ? 'Hide new password'
                      : 'Show new password'
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  {showNewPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold text-zinc-800 dark:text-zinc-200"
              >
                Confirm password
              </label>

              <div className="relative">
                <ShieldCheck
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={
                    showConfirmPassword
                      ? 'text'
                      : 'password'
                  }
                  value={
                    passwordData.confirmPassword
                  }
                  onChange={
                    handlePasswordChange
                  }
                  disabled={
                    isChangingPassword
                  }
                  minLength={8}
                  className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-10 pr-11 text-sm text-zinc-950 outline-none transition-all placeholder:text-zinc-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-zinc-900"
                  placeholder="Confirm password"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(
                      (value) => !value,
                    )
                  }
                  disabled={
                    isChangingPassword
                  }
                  aria-label={
                    showConfirmPassword
                      ? 'Hide confirm password'
                      : 'Show confirm password'
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 border-t border-zinc-100 pt-5 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldCheck
                size={18}
                className="mt-0.5 shrink-0 text-indigo-500"
              />

              <p className="text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                Your new password must contain at least 8 characters.
              </p>
            </div>

            <button
              type="submit"
              disabled={isChangingPassword}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:-translate-y-px hover:shadow-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isChangingPassword ? (
                <>
                  <Loader2
                    size={16}
                    className="animate-spin"
                  />
                  Changing...
                </>
              ) : (
                <>
                  <KeyRound size={16} />
                  Change Password
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      <div className="mt-5 flex items-center gap-3 rounded-2xl border border-indigo-200/60 bg-indigo-50/60 p-4 dark:border-indigo-500/20 dark:bg-indigo-500/5">
        <ShieldCheck
          size={19}
          className="shrink-0 text-indigo-500"
        />

        <p className="text-xs leading-5 text-zinc-500 dark:text-zinc-400">
          Your profile and security information are connected to your CampusHub account.
        </p>
      </div>
    </div>
  )
}

export default Profile