import {
  useCallback,
  useEffect,
  useState,
} from 'react'

import {
  Users,
  GraduationCap,
  Building2,
  BookOpen,
  LoaderCircle,
  UserRound,
} from 'lucide-react'

import { useAuth } from '../../store/AuthContext'

import { getClassmates } from '../../services/classmateService'

function Classmates() {
  const {
    user,
    accessToken,
    refreshSession,
  } = useAuth()

  const [
    classmates,
    setClassmates,
  ] = useState([])

  const [
    loading,
    setLoading,
  ] = useState(true)

  const [
    error,
    setError,
  ] = useState('')

  const loadClassmates =
    useCallback(async () => {
      if (!accessToken) {
        return
      }

      try {
        setLoading(true)
        setError('')

        const data =
          await getClassmates({
            accessToken,
            refreshSession,
          })

        setClassmates(
          Array.isArray(data)
            ? data
            : [],
        )
      } catch (error) {
        console.error(
          'Failed to load classmates:',
          error,
        )

        setError(
          error?.message ||
            'Unable to load classmates.',
        )
      } finally {
        setLoading(false)
      }
    }, [
      accessToken,
      refreshSession,
    ])

  useEffect(() => {
    loadClassmates()
  }, [loadClassmates])

  const academic =
    user?.academic

  return (
    <div className="w-full space-y-6">

      {/* HEADER */}
      <div>
        <div className="flex items-center gap-3">
          <div className="grid size-11 place-items-center rounded-2xl bg-indigo-500/10 text-indigo-500 dark:bg-indigo-500/15 dark:text-indigo-400">
            <Users
              size={22}
              strokeWidth={2}
            />
          </div>

          <div>
            <h1 className="font-heading text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
              Classmates
            </h1>

            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Students from your class
            </p>
          </div>
        </div>
      </div>

      {/* CLASS INFORMATION */}
      <div className="w-full rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-6">

        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Your Class
            </p>

            <h2 className="mt-1 text-lg font-semibold text-zinc-950 dark:text-white">
              {academic?.degree || 'M.Sc IT'}
            </h2>
          </div>

          <div className="rounded-2xl bg-indigo-500/10 px-4 py-2 text-center dark:bg-indigo-500/15">
            <div className="text-xl font-bold text-indigo-500 dark:text-indigo-400">
              {classmates.length}
            </div>

            <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              Classmates
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-900/60">
            <div className="mb-2 flex items-center gap-2 text-zinc-400">
              <GraduationCap size={17} />
              <span className="text-xs font-medium">
                Semester
              </span>
            </div>

            <p className="font-semibold text-zinc-900 dark:text-white">
              Semester {academic?.semester || '-'}
            </p>
          </div>

          <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-900/60">
            <div className="mb-2 flex items-center gap-2 text-zinc-400">
              <BookOpen size={17} />
              <span className="text-xs font-medium">
                Department
              </span>
            </div>

            <p className="font-semibold text-zinc-900 dark:text-white">
              {academic?.department || '-'}
            </p>
          </div>

          <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-900/60">
            <div className="mb-2 flex items-center gap-2 text-zinc-400">
              <Building2 size={17} />
              <span className="text-xs font-medium">
                College
              </span>
            </div>

            <p className="font-semibold text-zinc-900 dark:text-white">
              {academic?.college || '-'}
            </p>
          </div>

          <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-900/60">
            <div className="mb-2 flex items-center gap-2 text-zinc-400">
              <GraduationCap size={17} />
              <span className="text-xs font-medium">
                University
              </span>
            </div>

            <p className="font-semibold text-zinc-900 dark:text-white">
              {academic?.university || '-'}
            </p>
          </div>

        </div>
      </div>

      {/* CLASSMATES */}
      <div className="w-full">

        <div className="mb-4">
          <h2 className="font-heading text-lg font-bold text-zinc-950 dark:text-white">
            Your Classmates
          </h2>

          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Students studying in the same class as you
          </p>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="flex min-h-[280px] w-full items-center justify-center rounded-3xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center gap-3 text-sm text-zinc-500">
              <LoaderCircle
                size={20}
                className="animate-spin"
              />

              Loading classmates...
            </div>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="w-full rounded-3xl border border-red-200 bg-red-50 p-6 text-sm text-red-600 dark:border-red-900/50 dark:bg-red-950/20 dark:text-red-400">
            {error}
          </div>
        )}

        {/* EMPTY */}
        {!loading &&
          !error &&
          classmates.length === 0 && (
            <div className="flex min-h-[280px] w-full flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-white px-6 text-center dark:border-zinc-700 dark:bg-zinc-950">

              <div className="mb-4 grid size-14 place-items-center rounded-2xl bg-zinc-100 text-zinc-400 dark:bg-zinc-900">
                <Users size={25} />
              </div>

              <h3 className="font-semibold text-zinc-900 dark:text-white">
                No classmates yet
              </h3>

              <p className="mt-1 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
                Students from your semester will appear here once they register on CampusHub.
              </p>

            </div>
          )}

        {/* CLASSMATE LIST */}
        {!loading &&
          !error &&
          classmates.length > 0 && (
            <div className="w-full space-y-3">

              {classmates.map(
                (classmate) => (
                  <div
                    key={classmate._id}
                    className="group w-full rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition-all duration-200 hover:border-indigo-500/30 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
                  >

                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                      {/* PROFILE */}
                      <div className="flex min-w-0 flex-1 items-center gap-4">

                        <div className="size-16 shrink-0 overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900">

                          {classmate.avatar ? (
                            <img
                              src={classmate.avatar}
                              alt={classmate.fullName}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="grid h-full w-full place-items-center text-zinc-400">
                              <UserRound
                                size={28}
                              />
                            </div>
                          )}

                        </div>

                        <div className="min-w-0">

                          <h3 className="truncate text-lg font-semibold text-zinc-950 dark:text-white">
                            {classmate.fullName}
                          </h3>

                          <p className="mt-1 text-sm font-medium text-indigo-500 dark:text-indigo-400">
                            {classmate.academic?.degree || '-'}
                          </p>

                        </div>

                      </div>

                      {/* SEMESTER */}
                      <div className="flex min-w-[150px] items-center gap-3">

                        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
                          <GraduationCap
                            size={19}
                          />
                        </div>

                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                            Semester
                          </p>

                          <p className="mt-0.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                            Semester {classmate.academic?.semester || '-'}
                          </p>
                        </div>

                      </div>

                      {/* DEPARTMENT */}
                      <div className="flex min-w-[280px] items-center gap-3">

                        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
                          <BookOpen
                            size={19}
                          />
                        </div>

                        <div className="min-w-0">

                          <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                            Department
                          </p>

                          <p className="mt-0.5 truncate text-sm font-medium text-zinc-700 dark:text-zinc-300">
                            {classmate.academic?.department || '-'}
                          </p>

                        </div>

                      </div>

                    </div>

                  </div>
                ),
              )}

            </div>
          )}

      </div>

    </div>
  )
}

export default Classmates