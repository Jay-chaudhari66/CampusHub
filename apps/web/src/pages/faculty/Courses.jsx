import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  ChevronRight,
  Clock3,
  GraduationCap,
  RefreshCw,
  Search,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../../store/AuthContext";
import { getFacultyCourses } from "../../services/courseService";

function Courses() {
  const { accessToken, refreshSession } = useAuth();

  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadCourses = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const data = await getFacultyCourses({
          accessToken,
          refreshSession,
        });

        setCourses(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(
          err?.message ||
            "Unable to retrieve your assigned courses.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [accessToken, refreshSession],
  );

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return courses;
    }

    return courses.filter((course) => {
      return (
        course.courseCode?.toLowerCase().includes(query) ||
        course.courseName?.toLowerCase().includes(query) ||
        course.department?.toLowerCase().includes(query) ||
        course.degree?.toLowerCase().includes(query)
      );
    });
  }, [courses, search]);

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
            Faculty Workspace
          </p>

          <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-white">
            My Courses
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
            View the courses assigned to you and manage your
            academic workload from one place.
          </p>
        </div>

        <button
          type="button"
          onClick={() => loadCourses(true)}
          disabled={refreshing}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-zinc-200 backdrop-blur-xl transition hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            className={`h-4 w-4 ${
              refreshing ? "animate-spin" : ""
            }`}
          />
          Refresh
        </button>
      </motion.div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Assigned Courses */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Assigned Courses
              </p>

              <p className="mt-3 text-3xl font-semibold text-white">
                {courses.length}
              </p>
            </div>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
              <BookOpen className="h-5 w-5" />
            </div>
          </div>
        </motion.div>

        {/* Semesters */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Semesters
              </p>

              <p className="mt-3 text-3xl font-semibold text-white">
                {
                  new Set(
                    courses.map(
                      (course) => course.semester,
                    ),
                  ).size
                }
              </p>
            </div>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
              <GraduationCap className="h-5 w-5" />
            </div>
          </div>
        </motion.div>

        {/* Department */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl sm:col-span-2 lg:col-span-1"
        >
          <div className="flex min-w-0 items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Department
              </p>

              <p
                className="mt-3 truncate text-lg font-semibold text-white"
                title={courses[0]?.department || "—"}
              >
                {courses[0]?.department || "—"}
              </p>
            </div>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400">
              <Users className="h-5 w-5" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2 }}
        className="relative"
      >
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search courses, codes, departments..."
          className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.035] pl-11 pr-4 text-sm text-white outline-none backdrop-blur-xl placeholder:text-zinc-600 transition focus:border-indigo-500/40 focus:bg-white/[0.05]"
        />
      </motion.div>

      {/* Error */}
      {error && (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Courses */}
      {loading ? (
        <div className="grid gap-5 md:grid-cols-2">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-52 animate-pulse rounded-3xl border border-white/10 bg-white/[0.035]"
            />
          ))}
        </div>
      ) : filteredCourses.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[2rem] border border-white/10 bg-white/[0.035] px-6 py-16 text-center backdrop-blur-xl"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.05] text-zinc-500">
            <BookOpen className="h-6 w-6" />
          </div>

          <h2 className="mt-5 text-lg font-semibold text-white">
            {search
              ? "No courses found"
              : "No courses assigned yet"}
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">
            {search
              ? "Try searching with another course name or course code."
              : "Courses assigned to your faculty account will appear here."}
          </p>
        </motion.div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filteredCourses.map((course, index) => (
            <motion.article
              key={course._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.05 * index,
              }}
              whileHover={{ y: -4 }}
              className="group rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl transition hover:border-white/15 hover:bg-white/[0.055]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
                    <BookOpen className="h-5 w-5" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-400">
                      {course.courseCode}
                    </p>

                    <h2 className="mt-1 truncate text-lg font-semibold text-white">
                      {course.courseName}
                    </h2>
                  </div>
                </div>

                <ChevronRight className="h-5 w-5 shrink-0 text-zinc-600 transition group-hover:translate-x-1 group-hover:text-zinc-300" />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/5 bg-black/10 p-4">
                  <p className="text-xs text-zinc-500">
                    Semester
                  </p>

                  <p className="mt-1 text-sm font-medium text-zinc-200">
                    {course.semester
                      ? `Semester ${course.semester}`
                      : "—"}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/5 bg-black/10 p-4">
                  <p className="text-xs text-zinc-500">
                    Credits
                  </p>

                  <p className="mt-1 text-sm font-medium text-zinc-200">
                    {course.credits ?? "—"}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-zinc-500">
                <Clock3 className="h-3.5 w-3.5" />
                {course.degree || "Academic Course"}
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}

export default Courses;