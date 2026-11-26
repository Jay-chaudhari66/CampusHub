
import { Navigate, Route, Routes } from "react-router-dom";

import AppLayout from "../layouts/AppLayout";
import LandingPage from "../pages/landing/LandingPage";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import VerifyEmail from "../pages/auth/VerifyEmail";

import Profile from "../pages/profile/Profile";
import FacultyProfile from "../pages/faculty/Profile";

import Events from "../pages/events/Events";
import Notifications from "../pages/notifications/Notifications";
import Classmates from "../pages/classmates/Classmates";
import Academics from "../pages/academics/Academics";
import Clubs from "../pages/clubs/Clubs";

import StudentDashboard from "../pages/student/StudentDashboard";
import Results from "../pages/student/Results";
import StudentAssignments from "../pages/student/Assignments";

import FacultyDashboard from "../pages/faculty/FacultyDashboard";
import FacultyCourses from "../pages/faculty/Courses";
import Grading from "../pages/faculty/Grading";
import Students from "../pages/faculty/Students";
import StudentDetails from "../pages/faculty/StudentDetails";
import Assignments from "../pages/faculty/Assignments";
import FacultyMessages from "../pages/faculty/Messages";

import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminCourses from "../pages/admin/Courses";
import AdminUsers from "../pages/admin/Users";

import ProtectedRoute from "../components/common/ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      {/* LANDING */}
      <Route path="/" element={<LandingPage />} />

      {/* AUTHENTICATION */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-email/:token" element={<VerifyEmail />} />

      {/* STUDENT DASHBOARD */}
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <AppLayout>
              <StudentDashboard />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* STUDENT RESULTS */}
      <Route
        path="/student/results"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <AppLayout>
              <Results />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* STUDENT ASSIGNMENTS */}
      <Route
        path="/student/assignments"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <AppLayout>
              <StudentAssignments />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* EVENTS */}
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

      {/* CLASSMATES */}
      <Route
        path="/classmates"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <AppLayout>
              <Classmates />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* ACADEMICS */}
      <Route
        path="/academics"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <AppLayout>
              <Academics />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* CLUBS */}
      <Route
        path="/clubs"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <AppLayout>
              <Clubs />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* NOTIFICATIONS */}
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

      {/* FACULTY DASHBOARD */}
      <Route
        path="/faculty/dashboard"
        element={
          <ProtectedRoute allowedRoles={["faculty"]}>
            <AppLayout>
              <FacultyDashboard />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* FACULTY COURSES */}
      <Route
        path="/faculty/courses"
        element={
          <ProtectedRoute allowedRoles={["faculty"]}>
            <AppLayout>
              <FacultyCourses />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* FACULTY MESSAGES */}
      <Route
        path="/messages"
        element={
          <ProtectedRoute allowedRoles={["faculty"]}>
            <AppLayout>
              <FacultyMessages />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* FACULTY ASSIGNMENTS */}
      <Route
        path="/faculty/assignments"
        element={
          <ProtectedRoute allowedRoles={["faculty"]}>
            <AppLayout>
              <Assignments />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* FACULTY GRADING */}
      <Route
        path="/faculty/grading"
        element={
          <ProtectedRoute allowedRoles={["faculty"]}>
            <AppLayout>
              <Grading />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* FACULTY STUDENTS */}
      <Route
        path="/students"
        element={
          <ProtectedRoute allowedRoles={["faculty"]}>
            <AppLayout>
              <Students />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* FACULTY STUDENT DETAILS */}
      <Route
        path="/students/:studentId"
        element={
          <ProtectedRoute allowedRoles={["faculty"]}>
            <AppLayout>
              <StudentDetails />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* ADMIN DASHBOARD */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={["super_admin"]}>
            <AppLayout>
              <AdminDashboard />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* ADMIN COURSES */}
      <Route
        path="/admin/courses"
        element={
          <ProtectedRoute allowedRoles={["super_admin"]}>
            <AppLayout>
              <AdminCourses />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* ADMIN USER MANAGEMENT */}
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRoles={["super_admin"]}>
            <AppLayout>
              <AdminUsers />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* FACULTY PROFILE */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute allowedRoles={["faculty"]}>
            <AppLayout>
              <FacultyProfile />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* STUDENT PROFILE */}
      <Route
        path="/student/profile"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <AppLayout>
              <Profile />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
