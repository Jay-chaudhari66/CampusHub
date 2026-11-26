
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ExternalLink,
  FileText,
  Filter,
  RefreshCw,
  Search,
  X,
  ClipboardList,
  Award,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

import { useAuth } from "../../store/AuthContext";
import { getMyAssignments } from "../../services/assignmentService";

function Assignments() {
  const { accessToken, refreshSession } = useAuth();

  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("all");
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  // Load student assignments
  const loadAssignments = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const data = await getMyAssignments({
          accessToken,
          refreshSession,
        });

        setAssignments(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(
          err?.message || "Unable to retrieve assignments.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [accessToken, refreshSession],
  );

  useEffect(() => {
    loadAssignments();
  }, [loadAssignments]);

  // Unique courses
  const courses = useMemo(() => {
    const courseMap = new Map();

    assignments.forEach((assignment) => {
      const course = assignment.course;

      if (course?._id) {
        courseMap.set(course._id, course);
      }
    });

    return Array.from(courseMap.values());
  }, [assignments]);

  // Statistics
  const statistics = useMemo(() => {
    const now = new Date();

    const pending = assignments.filter(
      (item) => new Date(item.dueDate) >= now,
    ).length;

    const overdue = assignments.filter(
      (item) => new Date(item.dueDate) < now,
    ).length;

    return {
      total: assignments.length,
      pending,
      overdue,
      courses: courses.length,
    };
  }, [assignments, courses]);

  // Search and course filtering
  const filteredAssignments = useMemo(() => {
    return assignments.filter((assignment) => {
      const course = assignment.course || {};

      const searchValue = search.toLowerCase();

      const matchesSearch =
        assignment.title?.toLowerCase().includes(searchValue) ||
        assignment.description?.toLowerCase().includes(searchValue) ||
        course.courseName?.toLowerCase().includes(searchValue) ||
        course.courseCode?.toLowerCase().includes(searchValue);

      const matchesCourse =
        selectedCourse === "all" ||
        course._id === selectedCourse;

      return matchesSearch && matchesCourse;
    });
  }, [assignments, search, selectedCourse]);

  // Date formatting
  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getDueStatus = (dueDate) => {
    const due = new Date(dueDate);
    const now = new Date();

    if (Number.isNaN(due.getTime())) {
      return {
        label: "Date unavailable",
        style: "bg-zinc-500/10 text-zinc-400",
        overdue: false,
      };
    }

    if (due < now) {
      return {
        label: "Past due",
        style: "bg-red-500/10 text-red-400",
        overdue: true,
      };
    }

    const difference = due.getTime() - now.getTime();
    const days = Math.ceil(difference / (1000 * 60 * 60 * 24));

    if (days <= 2) {
      return {
        label: "Due soon",
        style: "bg-amber-500/10 text-amber-400",
        overdue: false,
      };
    }

    return {
      label: "Upcoming",
      style: "bg-emerald-500/10 text-emerald-400",
      overdue: false,
    };
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">

      {/* Header */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-zinc-400">
            <BookOpen className="h-4 w-4" />
            Academics
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Assignments
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
            View assignments shared by your faculty, check
            deadlines, and access assignment instructions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => loadAssignments(true)}
          disabled={refreshing}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-zinc-200 transition hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw
            className={`h-4 w-4 ${
              refreshing ? "animate-spin" : ""
            }`}
          />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Statistics */}
      {!loading && !error && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {/* Total */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-400">
                  Total Assignments
                </p>
                <p className="mt-2 text-3xl font-semibold text-white">
                  {statistics.total}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                <ClipboardList className="h-5 w-5" />
              </div>
            </div>
          </motion.div>

          {/* Pending */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-400">
                  Upcoming
                </p>
                <p className="mt-2 text-3xl font-semibold text-white">
                  {statistics.pending}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                <Clock3 className="h-5 w-5" />
              </div>
            </div>
          </motion.div>

          {/* Overdue */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-400">
                  Past Due
                </p>
                <p className="mt-2 text-3xl font-semibold text-white">
                  {statistics.overdue}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
                <CalendarDays className="h-5 w-5" />
              </div>
            </div>
          </motion.div>

          {/* Courses */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-400">
                  Courses
                </p>
                <p className="mt-2 text-3xl font-semibold text-white">
                  {statistics.courses}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
                <BookOpen className="h-5 w-5" />
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Search and filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assignments or courses..."
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.03] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500/40"
          />
        </div>

        <div className="relative sm:w-64">
          <Filter className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="h-12 w-full appearance-none rounded-2xl border border-white/10 bg-[#111113] pl-11 pr-4 text-sm text-zinc-200 outline-none focus:border-blue-500/40"
          >
            <option value="all">All Courses</option>

            {courses.map((course) => (
              <option key={course._id} value={course._id}>
                {course.courseCode} - {course.courseName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Assignment list */}
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">

        <div className="border-b border-white/10 px-5 py-5 sm:px-6">
          <h2 className="text-lg font-semibold text-white">
            Your Assignments
          </h2>

          <p className="mt-1 text-sm text-zinc-500">
            Assignments published by your faculty.
          </p>
        </div>

        {loading ? (
          <div className="space-y-3 p-5">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-32 animate-pulse rounded-2xl bg-white/[0.04]"
              />
            ))}
          </div>
        ) : assignments.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.05] text-zinc-500">
              <FileText className="h-6 w-6" />
            </div>

            <h3 className="mt-4 text-base font-semibold text-white">
              No assignments available
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">
              Published assignments from your courses will
              appear here when your faculty shares them.
            </p>
          </div>
        ) : filteredAssignments.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <Search className="mx-auto h-7 w-7 text-zinc-500" />

            <h3 className="mt-4 text-base font-semibold text-white">
              No matching assignments
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
              Try changing your search or course filter.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCourse("all");
              }}
              className="mt-4 text-sm font-medium text-blue-400 hover:text-blue-300"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-white/10">
            {filteredAssignments.map((assignment, index) => {
              const course = assignment.course || {};
              const faculty = assignment.faculty || {};
              const dueStatus = getDueStatus(assignment.dueDate);

              return (
                <motion.div
                  key={assignment._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.03 }}
                  className="px-5 py-5 transition hover:bg-white/[0.02] sm:px-6"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center">

                    {/* Assignment information */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                          <FileText className="h-5 w-5" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-zinc-500">
                            {course.courseCode || "Course"}
                          </p>

                          <h3 className="mt-1 text-base font-semibold text-white">
                            {assignment.title}
                          </h3>

                          <p className="mt-1 text-sm text-zinc-500">
                            {course.courseName || "Unknown Course"}
                          </p>

                          <p className="mt-2 text-xs text-zinc-500">
                            Faculty: {faculty.fullName || "Not specified"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Assignment details */}
                    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:min-w-[390px]">
                      <div>
                        <p className="text-xs text-zinc-500">
                          Due Date
                        </p>

                        <p className="mt-1 text-sm font-semibold text-white">
                          {formatDate(assignment.dueDate)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-zinc-500">
                          Total Marks
                        </p>

                        <p className="mt-1 text-sm font-semibold text-white">
                          {assignment.totalMarks ?? "—"}
                        </p>
                      </div>

                      <div className="col-span-2 sm:col-span-1">
                        <p className="text-xs text-zinc-500">
                          Deadline Status
                        </p>

                        <span
                          className={`mt-1 inline-flex rounded-lg px-2.5 py-1 text-xs font-semibold ${dueStatus.style}`}
                        >
                          {dueStatus.label}
                        </span>
                      </div>
                    </div>

                    {/* View details */}
                    <button
                      type="button"
                      onClick={() => setSelectedAssignment(assignment)}
                      className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-zinc-200 transition hover:bg-white/[0.08]"
                    >
                      View Details
                      <ExternalLink className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Assignment details modal */}
      <AnimatePresence>
        {selectedAssignment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setSelectedAssignment(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="my-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#111113] shadow-2xl"
            >
              {/* Modal header */}
              <div className="flex items-start justify-between border-b border-white/10 p-6">
                <div>
                  <p className="text-xs font-medium text-blue-400">
                    {selectedAssignment.course?.courseCode || "Assignment"}
                  </p>

                  <h2 className="mt-2 text-xl font-semibold text-white">
                    {selectedAssignment.title}
                  </h2>

                  <p className="mt-1 text-sm text-zinc-500">
                    {selectedAssignment.course?.courseName || ""}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedAssignment(null)}
                  className="rounded-xl p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal content */}
              <div className="max-h-[65vh] space-y-6 overflow-y-auto p-6">

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <CalendarDays className="h-4 w-4" />
                      Due Date
                    </div>

                    <p className="mt-2 text-sm font-semibold text-white">
                      {formatDate(selectedAssignment.dueDate)}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <Award className="h-4 w-4" />
                      Total Marks
                    </div>

                    <p className="mt-2 text-sm font-semibold text-white">
                      {selectedAssignment.totalMarks ?? "—"}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Description
                  </h3>

                  <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-zinc-400">
                    {selectedAssignment.description || "No description provided."}
                  </p>
                </div>

                {/* Instructions */}
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Instructions
                  </h3>

                  <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-zinc-400">
                    {selectedAssignment.instructions || "No additional instructions provided."}
                  </p>
                </div>

                {/* Faculty */}
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Assigned By
                  </h3>

                  <p className="mt-2 text-sm text-zinc-400">
                    {selectedAssignment.faculty?.fullName || "Faculty"}
                  </p>
                </div>

                {/* Attachment */}
                {selectedAssignment.attachment && (
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Attachment
                    </h3>

                    <a
                      href={selectedAssignment.attachment}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/10 px-4 py-3 text-sm font-medium text-blue-400 transition hover:bg-blue-500/20"
                    >
                      <FileText className="h-4 w-4" />
                      Open Attachment
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </div>

              {/* Modal footer */}
              <div className="border-t border-white/10 p-5">
                <button
                  type="button"
                  onClick={() => setSelectedAssignment(null)}
                  className="h-11 w-full rounded-xl bg-white/[0.08] text-sm font-semibold text-white transition hover:bg-white/[0.12]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Assignments;
