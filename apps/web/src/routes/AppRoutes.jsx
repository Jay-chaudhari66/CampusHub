import { Navigate, Route, Routes } from 'react-router-dom'

import AppLayout from '../layouts/AppLayout'

import LandingPage from '../pages/landing/LandingPage'
import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'
import VerifyEmail from '../pages/auth/VerifyEmail'
import Profile from '../pages/profile/Profile'
import Events from '../pages/events/Events'
import Notifications from '../pages/notifications/Notifications'

import StudentDashboard from '../pages/student/StudentDashboard'
import FacultyDashboard from '../pages/faculty/FacultyDashboard'
import AdminDashboard from '../pages/admin/AdminDashboard'

import ProtectedRoute from '../components/common/ProtectedRoute'

function AppRoutes() {
  return (
    <Routes>

      {/* =========================
          LANDING
      ========================== */}

      <Route
        path="/"
        element={<LandingPage />}
      />

      {/* =========================
          AUTHENTICATION
      ========================== */}

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/verify-email/:token"
        element={<VerifyEmail />}
      />

      {/* =========================
          STUDENT DASHBOARD
      ========================== */}

      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute
            allowedRoles={['student']}
          >
            <AppLayout>
              <StudentDashboard />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* =========================
          EVENTS
      ========================== */}

      <Route
        path="/events"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Events />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* =========================
          NOTIFICATIONS
      ========================== */}

      <Route
        path="/notifications"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Notifications />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* =========================
          FACULTY DASHBOARD
      ========================== */}

      <Route
        path="/faculty/dashboard"
        element={
          <ProtectedRoute
            allowedRoles={['faculty']}
          >
            <AppLayout>
              <FacultyDashboard />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* =========================
          ADMIN DASHBOARD
      ========================== */}

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute
            allowedRoles={['super_admin']}
          >
            <AppLayout>
              <AdminDashboard />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* =========================
          PROFILE
      ========================== */}

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Profile />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* =========================
          FALLBACK
      ========================== */}

      <Route
        path="*"
        element={
          <Navigate
            to="/"
            replace
          />
        }
      />

    </Routes>
  )
}

export default AppRoutes