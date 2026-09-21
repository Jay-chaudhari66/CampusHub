import {
  useState,
} from 'react'

import {
  ArrowRight,
  Eye,
  EyeOff,
  GraduationCap,
  LockKeyhole,
  Mail,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react'

import {
  Link,
  useNavigate,
} from 'react-router-dom'

import {
  registerUser,
} from '../../services/authService'

function Register() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',

    academic: {
      university:
        'Veer Narmad South Gujarat University',
      college:
        'J.P. Dawar Institute of Information and Technology',
      department:
        'Information Communication Technology',
      degree: 'M.Sc IT',
      semester: '',
    },
  })

  const [showPassword, setShowPassword] =
    useState(false)

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false)

  const [loading, setLoading] =
    useState(false)

  const [error, setError] =
    useState('')

  const [success, setSuccess] =
    useState('')

  /* =========================
     FIXED ACADEMIC DETAILS
  ========================== */

  const university =
    'Veer Narmada South Gujarat University'

  const college =
    'J.P. Dawar Institute of Information and Technology'

  const department =
    'Information Communication Technology'

  const degree =
    'M.Sc IT'

  const semesterOptions = [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
  ]

  /* =========================
     DROPDOWN STYLES
  ========================== */

  const selectClassName =
    'h-12 w-full appearance-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm text-zinc-950 outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950'

  /* =========================
     NORMAL FORM CHANGE
  ========================== */

  function handleChange(event) {
    const {
      name,
      value,
    } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setError('')
    setSuccess('')
  }

  /* =========================
     SEMESTER CHANGE
  ========================== */

  function handleSemesterChange(event) {
    const {
      value,
    } = event.target

    setFormData((previous) => ({
      ...previous,
      academic: {
        ...previous.academic,
        semester: value,
      },
    }))

    setError('')
    setSuccess('')
  }

  /* =========================
     ROLE CHANGE
  ========================== */

  function handleRoleChange(role) {
    if (loading) {
      return
    }

    setFormData((previous) => ({
      ...previous,
      role,
      academic: {
        ...previous.academic,
        university,
        college,
        department,
        degree,
        semester:
          role === 'faculty'
            ? ''
            : previous.academic.semester,
      },
    }))

    setError('')
    setSuccess('')
  }

  /* =========================
     SUBMIT
  ========================== */

  async function handleSubmit(event) {
    event.preventDefault()

    setError('')
    setSuccess('')

    const fullName =
      formData.fullName.trim()

    const email =
      formData.email
        .trim()
        .toLowerCase()

    const password =
      formData.password

    const confirmPassword =
      formData.confirmPassword

    const role =
      formData.role

    const semester =
      formData.academic.semester

    /* =========================
       FULL NAME
    ========================== */

    if (!fullName) {
      setError(
        'Please enter your full name.',
      )
      return
    }

    if (
      fullName.length < 3 ||
      fullName.length > 100
    ) {
      setError(
        'Full name must be between 3 and 100 characters.',
      )
      return
    }

    /* =========================
       EMAIL
    ========================== */

    if (!email) {
      setError(
        'Please enter your email address.',
      )
      return
    }

    /* =========================
       ROLE
    ========================== */

    if (
      role !== 'student' &&
      role !== 'faculty'
    ) {
      setError(
        'Please select a valid account type.',
      )
      return
    }

    /* =========================
       SEMESTER
    ========================== */

    if (
      role === 'student' &&
      !semester
    ) {
      setError(
        'Please select your semester.',
      )
      return
    }

    /* =========================
       PASSWORD
    ========================== */

    if (!password) {
      setError(
        'Please enter a password.',
      )
      return
    }

    if (password.length < 8) {
      setError(
        'Password must be at least 8 characters.',
      )
      return
    }

    /* =========================
       CONFIRM PASSWORD
    ========================== */

    if (!confirmPassword) {
      setError(
        'Please confirm your password.',
      )
      return
    }

    if (
      password !== confirmPassword
    ) {
      setError(
        'Passwords do not match.',
      )
      return
    }

    setLoading(true)

    try {
      await registerUser({
        fullName,
        email,
        password,
        role,

        academic: {
          university,
          college,
          department,
          degree:
            role === 'student'
              ? degree
              : '',
          semester:
            role === 'student'
              ? Number(semester)
              : null,
        },
      })

      setSuccess(
        'Account created successfully! Please check your email and verify your email address before signing in.',
      )

      setFormData({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'student',

        academic: {
          university,
          college,
          department,
          degree,
          semester: '',
        },
      })

      setTimeout(() => {
        navigate('/login', {
          replace: true,
        })
      }, 1500)
    } catch (error) {
      setError(
        error?.message ||
          'Unable to create your account. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-50 px-4 py-10 dark:bg-zinc-950 sm:px-6">

      {/* BACKGROUND */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute left-1/2 top-1/4 size-[420px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[120px]" />

        <div className="absolute -left-32 bottom-0 size-[350px] rounded-full bg-violet-500/10 blur-[120px]" />

        <div className="absolute -right-32 top-20 size-[350px] rounded-full bg-blue-500/10 blur-[120px]" />

      </div>

      <div className="relative z-10 w-full max-w-md">

        {/* BRAND */}

        <div className="mb-8 text-center">

          <Link
            to="/"
            className="inline-flex items-center gap-3"
          >

            <div className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/20">

              <span className="font-heading text-sm font-bold">
                C
              </span>

            </div>

            <span className="font-heading text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
              CampusHub
            </span>

          </Link>

        </div>

        {/* REGISTER CARD */}

        <section className="rounded-[28px] border border-zinc-200/80 bg-white/85 p-6 shadow-xl shadow-zinc-900/5 backdrop-blur-xl sm:p-8 dark:border-zinc-800/80 dark:bg-zinc-900/85">

          {/* HEADER */}

          <div className="text-center">

            <div className="mx-auto grid size-11 place-items-center rounded-2xl bg-indigo-500/10 text-indigo-500">

              <User size={20} />

            </div>

            <h1 className="mt-5 font-heading text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
              Create your account
            </h1>

            <p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
              Join your campus community with CampusHub.
            </p>

          </div>

          {/* ERROR */}

          {error && (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400"
            >
              {error}
            </div>
          )}

          {/* SUCCESS */}

          {success && (
            <div
              role="status"
              className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-600 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400"
            >
              {success}
            </div>
          )}

          {/* FORM */}

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >

            {/* FULL NAME */}

            <div>

              <label
                htmlFor="fullName"
                className="mb-2 block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
              >
                Full name
              </label>

              <div className="relative">

                <User
                  size={17}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                />

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  disabled={loading}
                  maxLength={100}
                  className="h-12 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-10 pr-4 text-sm text-zinc-950 outline-none transition-all placeholder:text-zinc-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
                />

              </div>

            </div>

            {/* EMAIL */}

            <div>

              <label
                htmlFor="email"
                className="mb-2 block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
              >
                Email address
              </label>

              <div className="relative">

                <Mail
                  size={17}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  disabled={loading}
                  className="h-12 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-10 pr-4 text-sm text-zinc-950 outline-none transition-all placeholder:text-zinc-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
                />

              </div>

            </div>

            {/* ACCOUNT TYPE */}

            <div>

              <div className="mb-2 flex items-center justify-between">

                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  Account type
                </label>

                <span className="text-[10px] font-medium text-zinc-400">
                  Choose your role
                </span>

              </div>

              <div className="grid grid-cols-2 gap-3">

                {/* STUDENT */}

                <button
                  type="button"
                  onClick={() =>
                    handleRoleChange('student')
                  }
                  disabled={loading}
                  className={[
                    'group rounded-2xl border p-4 text-left transition-all',
                    formData.role === 'student'
                      ? 'border-indigo-500 bg-indigo-500/10 ring-4 ring-indigo-500/10'
                      : 'border-zinc-200 bg-zinc-50 hover:border-indigo-300 hover:bg-indigo-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/5',
                    loading
                      ? 'cursor-not-allowed opacity-60'
                      : '',
                  ].join(' ')}
                >

                  <div className="flex items-center justify-between">

                    <div
                      className={[
                        'grid size-9 place-items-center rounded-xl transition-colors',
                        formData.role === 'student'
                          ? 'bg-indigo-500 text-white'
                          : 'bg-indigo-500/10 text-indigo-500',
                      ].join(' ')}
                    >
                      <GraduationCap size={18} />
                    </div>

                    {formData.role === 'student' && (
                      <span className="size-2 rounded-full bg-indigo-500" />
                    )}

                  </div>

                  <p className="mt-3 text-sm font-semibold text-zinc-900 dark:text-white">
                    Student
                  </p>

                  <p className="mt-1 text-[11px] leading-4 text-zinc-400">
                    Access courses, events and campus resources.
                  </p>

                </button>

                {/* FACULTY */}

                <button
                  type="button"
                  onClick={() =>
                    handleRoleChange('faculty')
                  }
                  disabled={loading}
                  className={[
                    'group rounded-2xl border p-4 text-left transition-all',
                    formData.role === 'faculty'
                      ? 'border-violet-500 bg-violet-500/10 ring-4 ring-violet-500/10'
                      : 'border-zinc-200 bg-zinc-50 hover:border-violet-300 hover:bg-violet-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-violet-500/40 dark:hover:bg-violet-500/5',
                    loading
                      ? 'cursor-not-allowed opacity-60'
                      : '',
                  ].join(' ')}
                >

                  <div className="flex items-center justify-between">

                    <div
                      className={[
                        'grid size-9 place-items-center rounded-xl transition-colors',
                        formData.role === 'faculty'
                          ? 'bg-violet-500 text-white'
                          : 'bg-violet-500/10 text-violet-500',
                      ].join(' ')}
                    >
                      <Users size={18} />
                    </div>

                    {formData.role === 'faculty' && (
                      <span className="size-2 rounded-full bg-violet-500" />
                    )}

                  </div>

                  <p className="mt-3 text-sm font-semibold text-zinc-900 dark:text-white">
                    Faculty
                  </p>

                  <p className="mt-1 text-[11px] leading-4 text-zinc-400">
                    Manage courses, students and academic content.
                  </p>

                </button>

              </div>

            </div>

            {/* FIXED ACADEMIC DETAILS */}

            <div>

              <label className="mb-2 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                Academic details
              </label>

              <div className="space-y-3">

                <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950">

                  <p className="text-[10px] font-semibold uppercase tracking-wide text-zinc-400">
                    University
                  </p>

                  <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-white">
                    {university}
                  </p>

                </div>

                <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950">

                  <p className="text-[10px] font-semibold uppercase tracking-wide text-zinc-400">
                    College
                  </p>

                  <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-white">
                    {college}
                  </p>

                </div>

                <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950">

                  <p className="text-[10px] font-semibold uppercase tracking-wide text-zinc-400">
                    Department
                  </p>

                  <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-white">
                    {department}
                  </p>

                </div>

                {formData.role === 'student' && (
                  <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950">

                    <p className="text-[10px] font-semibold uppercase tracking-wide text-zinc-400">
                      Degree / Program
                    </p>

                    <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-white">
                      {degree}
                    </p>

                  </div>
                )}

              </div>

            </div>

            {/* SEMESTER */}

            {formData.role === 'student' && (
              <div>

                <label
                  htmlFor="semester"
                  className="mb-2 block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                >
                  Semester
                </label>

                <div className="relative">

                  <select
                    id="semester"
                    name="semester"
                    value={formData.academic.semester}
                    onChange={handleSemesterChange}
                    disabled={loading}
                    className={selectClassName}
                  >

                    <option
                      value=""
                      className="bg-zinc-950 text-white"
                    >
                      Select semester
                    </option>

                    {semesterOptions.map(
                      (semester) => (
                        <option
                          key={semester}
                          value={semester}
                          className="bg-zinc-950 text-white"
                        >
                          Semester {semester}
                        </option>
                      ),
                    )}

                  </select>

                  {/* CUSTOM DROPDOWN ARROW */}

                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400">

                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>

                  </div>

                </div>

              </div>
            )}

            {/* PASSWORD */}

            <div>

              <label
                htmlFor="password"
                className="mb-2 block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
              >
                Password
              </label>

              <div className="relative">

                <LockKeyhole
                  size={17}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                />

                <input
                  id="password"
                  name="password"
                  type={
                    showPassword
                      ? 'text'
                      : 'password'
                  }
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  disabled={loading}
                  className="h-12 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-10 pr-11 text-sm text-zinc-950 outline-none transition-all placeholder:text-zinc-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
                />

                <button
                  type="button"
                  aria-label={
                    showPassword
                      ? 'Hide password'
                      : 'Show password'
                  }
                  disabled={loading}
                  onClick={() =>
                    setShowPassword(
                      (visible) =>
                        !visible,
                    )
                  }
                  className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-200 hover:text-zinc-700 disabled:cursor-not-allowed dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                >
                  {showPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>

              </div>

            </div>

            {/* CONFIRM PASSWORD */}

            <div>

              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
              >
                Confirm password
              </label>

              <div className="relative">

                <LockKeyhole
                  size={17}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={
                    showConfirmPassword
                      ? 'text'
                      : 'password'
                  }
                  autoComplete="new-password"
                  value={
                    formData.confirmPassword
                  }
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  disabled={loading}
                  className="h-12 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-10 pr-11 text-sm text-zinc-950 outline-none transition-all placeholder:text-zinc-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
                />

                <button
                  type="button"
                  aria-label={
                    showConfirmPassword
                      ? 'Hide password'
                      : 'Show password'
                  }
                  disabled={loading}
                  onClick={() =>
                    setShowConfirmPassword(
                      (visible) =>
                        !visible,
                    )
                  }
                  className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-200 hover:text-zinc-700 disabled:cursor-not-allowed dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>

              </div>

            </div>

            {/* SUBMIT */}

            <button
              type="submit"
              disabled={loading}
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 text-sm font-semibold text-white shadow-lg shadow-zinc-950/10 transition-all hover:-translate-y-px hover:bg-zinc-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >

              {loading ? (
                <>
                  <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white dark:border-zinc-950/30 dark:border-t-zinc-950" />

                  Creating account...
                </>
              ) : (
                <>
                  Create account

                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </>
              )}

            </button>

          </form>

          {/* SECURITY */}

          <div className="mt-6 flex items-center justify-center gap-2 text-[11px] font-medium text-zinc-400">

            <ShieldCheck
              size={14}
              className="text-emerald-500"
            />

            Your account is protected by secure authentication.

          </div>

          {/* LOGIN */}

          <div className="mt-7 border-t border-zinc-100 pt-6 text-center dark:border-zinc-800">

            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Already have a CampusHub account?
            </p>

            <Link
              to="/login"
              className="mt-2 inline-block text-sm font-semibold text-indigo-500 hover:text-indigo-600"
            >
              Sign in
            </Link>

          </div>

        </section>

        {/* BACK */}

        <div className="mt-6 text-center">

          <Link
            to="/"
            className="text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-700 dark:hover:text-zinc-200"
          >
            ← Back to CampusHub
          </Link>

        </div>

      </div>

    </main>
  )
}

export default Register