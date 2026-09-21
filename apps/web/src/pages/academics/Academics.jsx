import { useCallback, useEffect, useState } from "react";
import { BookOpen, Loader2 } from "lucide-react";

import { useAuth } from "../../store/AuthContext";
import { getMyCourses } from "../../services/courseService";

function Academics() {
  const {
    accessToken,
    refreshSession,
  } = useAuth();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadCourses = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMyCourses({
        accessToken,
        refreshSession,
      });

      setCourses(data);
    } catch (err) {
      setError(
        err?.message ||
          "Unable to load your courses.",
      );
    } finally {
      setLoading(false);
    }
  }, [accessToken, refreshSession]);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          Academics
        </p>

        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
          My Courses
        </h1>

        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Courses registered for your current semester.
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex min-h-[240px] items-center justify-center rounded-3xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
            <Loader2
              size={20}
              className="animate-spin"
            />
            Loading courses...
          </div>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-6 dark:border-red-900/50 dark:bg-red-950/20">
          <p className="text-sm font-medium text-red-600 dark:text-red-400">
            {error}
          </p>

          <button
            type="button"
            onClick={loadCourses}
            className="mt-4 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty */}
      {!loading &&
        !error &&
        courses.length === 0 && (
          <div className="flex min-h-[240px] flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-white px-6 text-center dark:border-zinc-700 dark:bg-zinc-950">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100 dark:bg-zinc-900">
              <BookOpen
                size={22}
                className="text-zinc-500"
              />
            </div>

            <h2 className="mt-4 text-base font-semibold text-zinc-900 dark:text-white">
              No courses found
            </h2>

            <p className="mt-1 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
              No courses are currently available for your academic profile.
            </p>
          </div>
        )}

      {/* Courses */}
      {!loading &&
        !error &&
        courses.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {courses.map((course) => (
              <div
                key={course._id}
                className="group rounded-3xl border border-zinc-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-zinc-100 text-sm font-semibold text-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                    {course.courseCode}
                  </div>

                  <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
                    Semester {course.semester}
                  </span>
                </div>

                <h2 className="mt-5 text-lg font-semibold leading-snug text-zinc-900 dark:text-white">
                  {course.courseName}
                </h2>

                {course.description && (
                  <p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                    {course.description}
                  </p>
                )}

                <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
                  <span className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                    Course Code
                  </span>

                  <span className="font-mono text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {course.courseCode}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
    </div>
  );
}

export default Academics;