import { useAuth } from '../../store/AuthContext'

function FacultyDashboard() {
  const { user } = useAuth()

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-white">
        Faculty Dashboard
      </h1>

      <p className="mt-2 text-zinc-400">
        Welcome back, {user?.fullName || 'Faculty'}.
      </p>
    </div>
  )
}

export default FacultyDashboard