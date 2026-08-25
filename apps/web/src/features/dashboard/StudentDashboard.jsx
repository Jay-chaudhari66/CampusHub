import { useAuth } from '../../store/AuthContext'

function StudentDashboard() {
  const { user } = useAuth()

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-white">
        Student Dashboard
      </h1>

      <p className="mt-2 text-zinc-400">
        Welcome back, {user?.fullName || 'Student'}.
      </p>
    </div>
  )
}

export default StudentDashboard