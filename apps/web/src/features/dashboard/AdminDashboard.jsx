import { useAuth } from '../../store/AuthContext'

function AdminDashboard() {
  const { user } = useAuth()

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-white">
        Admin Dashboard
      </h1>

      <p className="mt-2 text-zinc-400">
        Welcome back, {user?.fullName || 'Administrator'}.
      </p>
    </div>
  )
}

export default AdminDashboard