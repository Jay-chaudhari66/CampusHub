import { useAuth } from '../../store/AuthContext'

function FacultyDashboard() {
  const { user } = useAuth()

  return (
    <div className="mx-auto w-full max-w-7xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-500">
        CampusHub
      </p>

      <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white">
        Faculty Dashboard
      </h1>

      <p className="mt-2 text-sm text-zinc-400">
        Welcome back, {user?.fullName || 'Faculty'}.
      </p>
    </div>
  )
}

export default FacultyDashboard