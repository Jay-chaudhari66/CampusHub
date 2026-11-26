
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  Mail,
  RefreshCw,
  UserRound,
  Building2,
  Award,
  ClipboardList,
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../../store/AuthContext";
import { getFacultyStudentDetails } from "../../services/courseService";

function StudentDetails() {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const { accessToken, refreshSession } = useAuth();

  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStudentDetails = useCallback(async () => {
    if (!studentId) {
      setError("Student ID is missing.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await getFacultyStudentDetails(studentId, {
        accessToken,
        refreshSession,
      });

      if (!data) {
        throw new Error("Student details could not be found.");
      }

      setStudentData(data);
    } catch (err) {
      setError(err.message || "Unable to load student details.");
    } finally {
      setLoading(false);
    }
  }, [studentId, accessToken, refreshSession]);

  useEffect(() => {
    loadStudentDetails();
  }, [loadStudentDetails]);

  const student = studentData?.student;
  const academic = student?.academic || {};
  const courses = studentData?.courses || [];
  const grades = studentData?.grades || [];
  const performance = studentData?.performance || {};

  const formatMarks = (value) =>
    value === null || value === undefined ? "—" : value;

  const stats = [
    {
      label: "Assigned Subjects",
      value: performance.totalSubjects ?? 0,
      icon: BookOpen,
    },
    {
      label: "Graded Subjects",
      value: performance.gradedSubjects ?? 0,
      icon: ClipboardList,
    },
    {
      label: "Average Marks",
      value:
        performance.averageMarks === null ||
        performance.averageMarks === undefined
          ? "—"
          : `${performance.averageMarks}/100`,
      icon: Award,
    },
    {
      label: "Percentage",
      value:
        performance.percentage === null ||
        performance.percentage === undefined
          ? "—"
          : `${performance.percentage}%`,
      icon: GraduationCap,
    },
  ];

  if (loading && !studentData) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
          <RefreshCw className="h-5 w-5 animate-spin" />
          Loading student details...
        </div>
      </div>
    );
  }

  if (error && !studentData) {
    return (
      <div className="space-y-5 p-4 sm:p-6">
        <button
          onClick={() => navigate("/students")}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Students
        </button>

        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 dark:border-red-900/50 dark:bg-red-950/20">
          <p className="font-medium text-red-700 dark:text-red-400">
            Unable to load student details
          </p>
          <p className="mt-2 text-sm text-red-600 dark:text-red-300">
            {error}
          </p>
          <button
            onClick={loadStudentDetails}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <button
            onClick={() => navigate("/students")}
            className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Students
          </button>

          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
            Faculty Portal / Students
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Student Details
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            View student information and academic performance.
          </p>
        </div>

        <button
          onClick={loadStudentDetails}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/20 dark:text-red-400">
          {error}
        </div>
      )}

      {/* Student Profile */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-indigo-100 dark:bg-indigo-500/15">
            {student?.avatar ? (
              <img
                src={student.avatar}
                alt={student.fullName || "Student"}
                className="h-full w-full object-cover"
              />
            ) : (
              <UserRound className="h-9 w-9 text-indigo-600 dark:text-indigo-400" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
              {student?.fullName || "Student"}
            </h2>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4" />
                {student?.email || "No email available"}
              </span>
              <span className="inline-flex items-center gap-2">
                <GraduationCap className="h-4 w-4" />
                {academic.degree || "Degree not available"}
              </span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Performance Stats */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {stat.label}
                </p>
                <div className="rounded-xl bg-indigo-50 p-2.5 dark:bg-indigo-500/10">
                  <Icon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                </div>
              </div>
              <p className="mt-3 text-2xl font-bold text-zinc-900 dark:text-white">
                {stat.value}
              </p>
            </motion.div>
          );
        })}
      </section>

      {/* Academic Information */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-indigo-50 p-2.5 dark:bg-indigo-500/10">
            <GraduationCap className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <h2 className="font-semibold text-zinc-900 dark:text-white">
              Academic Information
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Student's academic profile
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["University", academic.university],
            ["College", academic.college],
            ["Department", academic.department],
            ["Degree", academic.degree],
            ["Semester", academic.semester ? `Semester ${academic.semester}` : null],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                {label}
              </p>
              <p className="mt-1.5 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                {value || "Not available"}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Assigned Courses */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-indigo-50 p-2.5 dark:bg-indigo-500/10">
            <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <h2 className="font-semibold text-zinc-900 dark:text-white">
              Assigned Courses
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Courses associated with this student
            </p>
          </div>
        </div>

        {courses.length === 0 ? (
          <p className="rounded-xl bg-zinc-50 px-4 py-6 text-center text-sm text-zinc-500 dark:bg-zinc-800/50 dark:text-zinc-400">
            No assigned courses found.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {courses.map((course) => (
              <div
                key={course._id}
                className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-700"
              >
                <p className="font-semibold text-zinc-900 dark:text-white">
                  {course.courseName}
                </p>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {course.courseCode}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                    Semester {course.semester}
                  </span>
                  {course.credits !== null && course.credits !== undefined && (
                    <span className="rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                      {course.credits} Credits
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Academic Performance */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-indigo-50 p-2.5 dark:bg-indigo-500/10">
            <Award className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <h2 className="font-semibold text-zinc-900 dark:text-white">
              Academic Performance
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Marks and grades for assigned courses
            </p>
          </div>
        </div>

        {grades.length === 0 ? (
          <p className="rounded-xl bg-zinc-50 px-4 py-6 text-center text-sm text-zinc-500 dark:bg-zinc-800/50 dark:text-zinc-400">
            No grades have been recorded for this student yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead>
                <tr className="border-b border-zinc-200 text-xs uppercase tracking-wide text-zinc-400 dark:border-zinc-700">
                  <th className="px-4 py-3 font-medium">Subject</th>
                  <th className="px-4 py-3 font-medium">Internal / 20</th>
                  <th className="px-4 py-3 font-medium">External / 80</th>
                  <th className="px-4 py-3 font-medium">Total / 100</th>
                  <th className="px-4 py-3 font-medium">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {grades.map((item) => (
                  <tr key={item._id}>
                    <td className="px-4 py-4">
                      <p className="font-medium text-zinc-900 dark:text-white">
                        {item.course?.courseName || "Course"}
                      </p>
                      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                        {item.course?.courseCode || "—"}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-sm text-zinc-600 dark:text-zinc-300">
                      {formatMarks(item.internalMarks)}
                    </td>
                    <td className="px-4 py-4 text-sm text-zinc-600 dark:text-zinc-300">
                      {formatMarks(item.externalMarks)}
                    </td>
                    <td className="px-4 py-4 text-sm font-semibold text-zinc-900 dark:text-white">
                      {formatMarks(item.totalMarks)}
                    </td>
                    <td className="px-4 py-4">
                      {item.grade ? (
                        <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                          {item.grade}
                        </span>
                      ) : (
                        <span className="text-sm text-zinc-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 gap-4 border-t border-zinc-100 pt-5 dark:border-zinc-800 sm:grid-cols-3">
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Total Marks
            </p>
            <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-white">
              {performance.totalMarks ?? 0} / {performance.maximumMarks ?? 0}
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Graded Subjects
            </p>
            <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-white">
              {performance.gradedSubjects ?? 0} / {performance.totalSubjects ?? 0}
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Average Marks
            </p>
            <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-white">
              {performance.averageMarks ?? "—"}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default StudentDetails;
