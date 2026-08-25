import { useAuth } from '../../store/AuthContext'

function AdminDashboard() {
  const { user } = useAuth()

  return (
    <div className="mx-auto w-full max-w-7xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-500">
        CampusHub
      </p>

      <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white">
        Admin Dashboard
      </h1>

      <p className="mt-2 text-sm text-zinc-400">
        Welcome back, {user?.fullName || 'Administrator'}.
      </p>
    </div>
  )
}

export default AdminDashboard