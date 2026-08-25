import {
  useEffect,
  useRef,
  useState,
} from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  BadgeCheck,
  LoaderCircle,
  ShieldAlert,
} from 'lucide-react'

import { verifyEmail } from '../../services/authService'

function VerifyEmail() {
  const { token } = useParams()

  const [status, setStatus] = useState('loading')
  const [message, setMessage] = useState(
    'Verifying your email address...',
  )

  // Prevent React StrictMode from sending
  // the verification request twice.
  const verificationStarted = useRef(false)

  useEffect(() => {
    if (verificationStarted.current) {
      return
    }

    verificationStarted.current = true

    async function verify() {
      if (!token) {
        setStatus('error')
        setMessage(
          'Email verification token is missing.',
        )
        return
      }

      try {
        await verifyEmail(token)

        setStatus('success')
        setMessage(
          'Your email address has been verified successfully.',
        )
      } catch (error) {
        setStatus('error')
        setMessage(
          error?.message ||
            'This verification link is invalid or has expired.',
        )
      }
    }

    verify()
  }, [token])

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 dark:bg-zinc-950">
      <div className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900">

        {/* Loading */}
        {status === 'loading' && (
          <>
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-indigo-500/10 text-indigo-500">
              <LoaderCircle
                size={28}
                className="animate-spin"
              />
            </div>

            <h1 className="mt-6 font-heading text-2xl font-bold text-zinc-950 dark:text-white">
              Verifying your email
            </h1>

            <p className="mt-3 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
              Please wait while we verify your
              CampusHub email address.
            </p>
          </>
        )}

        {/* Success */}
        {status === 'success' && (
          <>
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-500">
              <BadgeCheck size={30} />
            </div>

            <h1 className="mt-6 font-heading text-2xl font-bold text-zinc-950 dark:text-white">
              Email verified
            </h1>

            <p className="mt-3 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
              {message}
            </p>

            <Link
              to="/login"
              className="mt-7 inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
            >
              Continue to Login
            </Link>
          </>
        )}

        {/* Error */}
        {status === 'error' && (
          <>
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-red-500/10 text-red-500">
              <ShieldAlert size={30} />
            </div>

            <h1 className="mt-6 font-heading text-2xl font-bold text-zinc-950 dark:text-white">
              Verification failed
            </h1>

            <p className="mt-3 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
              {message}
            </p>

            <Link
              to="/login"
              className="mt-7 inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700"
            >
              Back to Login
            </Link>
          </>
        )}
      </div>
    </div>
  )
}

export default VerifyEmail