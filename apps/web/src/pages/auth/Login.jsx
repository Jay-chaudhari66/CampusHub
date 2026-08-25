import { useState } from 'react'
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../store/AuthContext'

function Login() {
  const navigate = useNavigate()

  const { login } = useAuth()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    if (error) {
      setError('')
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()

    setError('')

    const email = formData.email.trim()
    const password = formData.password

    // Basic validation
    if (!email) {
      setError('Please enter your email address.')
      return
    }

    if (!password) {
      setError('Please enter your password.')
      return
    }

    setLoading(true)

    try {
      // Login through AuthContext
      const authData = await login({
        email,
        password,
      })
//       console.log('LOGIN AUTH DATA:', authData)
// console.log('LOGIN USER:', authData?.user)
// console.log('LOGIN ROLE:', authData?.user?.role)

      /*
       * Get the logged-in user's role.
       *
       * Expected roles:
       * student
       * faculty
       * super_admin
       */
      const loggedInUser = authData?.user

      if (loggedInUser?.role === 'student') {
        navigate('/student/dashboard', {
          replace: true,
        })

        return
      }

      if (loggedInUser?.role === 'faculty') {
        navigate('/faculty/dashboard', {
          replace: true,
        })

        return
      }

      if (loggedInUser?.role === 'super_admin') {
        navigate('/admin/dashboard', {
          replace: true,
        })

        return
      }

      // Invalid or missing role
      setError(
        'Your account has an invalid role. Please contact the administrator.',
      )
    } catch (loginError) {
      setError(
        loginError?.message ||
          'Unable to sign in. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-50 px-4 py-10 dark:bg-zinc-950 sm:px-6">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute left-1/2 top-1/4 size-[420px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[120px]" />

        <div className="absolute -left-32 bottom-0 size-[350px] rounded-full bg-violet-500/10 blur-[120px]" />

        <div className="absolute -right-32 top-20 size-[350px] rounded-full bg-blue-500/10 blur-[120px]" />

      </div>

      <div className="relative z-10 w-full max-w-md">

        {/* Logo */}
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

        {/* Login Card */}
        <section className="rounded-[28px] border border-zinc-200/80 bg-white/85 p-6 shadow-xl shadow-zinc-900/5 backdrop-blur-xl sm:p-8 dark:border-zinc-800/80 dark:bg-zinc-900/85">

          {/* Heading */}
          <div className="text-center">

            <div className="mx-auto grid size-11 place-items-center rounded-2xl bg-indigo-500/10 text-indigo-500">
              <LockKeyhole size={20} />
            </div>

            <h1 className="mt-5 font-heading text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
              Welcome back
            </h1>

            <p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
              Sign in to continue to your CampusHub account.
            </p>

          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400"
            >
              {error}
            </div>
          )}

          {/* Login Form */}
          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >

            {/* Email */}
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

            {/* Password */}
            <div>

              <div className="mb-2 flex items-center justify-between">

                <label
                  htmlFor="password"
                  className="text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                >
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-indigo-500 transition-colors hover:text-indigo-600"
                >
                  Forgot password?
                </Link>

              </div>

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
                  autoComplete="current-password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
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
                      (visible) => !visible,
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

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 text-sm font-semibold text-white shadow-lg shadow-zinc-950/10 transition-all hover:-translate-y-px hover:bg-zinc-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >

              {loading ? (
                <>
                  <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white dark:border-zinc-950/30 dark:border-t-zinc-950" />

                  Signing in...
                </>
              ) : (
                <>
                  Sign in

                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </>
              )}

            </button>

          </form>

          {/* Security */}
          <div className="mt-6 flex items-center justify-center gap-2 text-[11px] font-medium text-zinc-400">

            <ShieldCheck
              size={14}
              className="text-emerald-500"
            />

            Your account is protected by secure authentication.

          </div>

          {/* Register */}
          <div className="mt-7 border-t border-zinc-100 pt-6 text-center dark:border-zinc-800">

            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Don't have a CampusHub account?
            </p>

            <Link
              to="/register"
              className="mt-2 inline-block text-sm font-semibold text-indigo-500 hover:text-indigo-600"
            >
              Create an account
            </Link>

          </div>

        </section>

        {/* Back to Landing */}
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

export default Login