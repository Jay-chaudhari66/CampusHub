
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  RefreshCw,
  ClipboardList,
  CalendarDays,
  BookOpen,
  Pencil,
  Trash2,
  X,
  Clock,
  FileText,
} from "lucide-react";
import { motion } from "framer-motion";

import { useAuth } from "../../store/AuthContext";
import { getFacultyCourses } from "../../services/courseService";
import {
  getFacultyAssignments,
  createAssignment,
  updateAssignment,
  deleteAssignment,
} from "../../services/assignmentService";

const emptyForm = {
  title: "",
  description: "",
  instructions: "",
  course: "",
  dueDate: "",
  totalMarks: 100,
  attachment: "",
  status: "published",
};

function getCourseName(course) {
  if (!course) return "Unknown course";

  if (typeof course === "string") return course;

  return (
    course.courseName ||
    course.name ||
    course.title ||
    course.subject ||
    course.courseCode ||
    "Course"
  );
}

function getCourseId(course) {
  if (!course) return "";
  return typeof course === "string" ? course : course._id;
}

function formatDate(date) {
  if (!date) return "No due date";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getDateInputValue(date) {
  if (!date) return "";

  const value = new Date(date);

  if (Number.isNaN(value.getTime())) return "";

  const offset = value.getTimezoneOffset() * 60000;

  return new Date(value.getTime() - offset)
    .toISOString()
    .slice(0, 16);
}

function Assignments() {
  const { accessToken, refreshSession } = useAuth();

  const [courses, setCourses] = useState([]);
  const [assignments, setAssignments] = useState([]);

  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const loadData = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const [courseData, assignmentData] = await Promise.all([
        getFacultyCourses({ accessToken, refreshSession }),
        getFacultyAssignments({ accessToken, refreshSession }),
      ]);

      setCourses(Array.isArray(courseData) ? courseData : []);
      setAssignments(Array.isArray(assignmentData) ? assignmentData : []);
    } catch (err) {
      setError(err.message || "Unable to load assignments.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [accessToken, refreshSession]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredAssignments = useMemo(() => {
    return assignments.filter((assignment) => {
      const courseId = getCourseId(assignment.course);

      const matchesCourse =
        courseFilter === "all" || courseId === courseFilter;

      const searchText = search.toLowerCase();

      const matchesSearch =
        assignment.title?.toLowerCase().includes(searchText) ||
        assignment.description?.toLowerCase().includes(searchText) ||
        getCourseName(assignment.course).toLowerCase().includes(searchText);

      return matchesCourse && matchesSearch;
    });
  }, [assignments, courseFilter, search]);

  const publishedCount = assignments.filter(
    (item) => item.status === "published"
  ).length;

  const draftCount = assignments.filter(
    (item) => item.status === "draft"
  ).length;

  const openCreateForm = () => {
    setEditingId(null);
    setForm({
      ...emptyForm,
      course: courses.length ? getCourseId(courses[0]) : "",
    });
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const openEditForm = (assignment) => {
    setEditingId(assignment._id);

    setForm({
      title: assignment.title || "",
      description: assignment.description || "",
      instructions: assignment.instructions || "",
      course: getCourseId(assignment.course),
      dueDate: getDateInputValue(assignment.dueDate),
      totalMarks: assignment.totalMarks || 100,
      attachment: assignment.attachment || "",
      status: assignment.status || "published",
    });

    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!form.course) {
      setError("Please select a course.");
      return;
    }

    if (!form.dueDate) {
      setError("Please select a due date.");
      return;
    }

    if (new Date(form.dueDate).getTime() <= Date.now()) {
      setError("Due date must be in the future.");
      return;
    }

    if (Number(form.totalMarks) < 1) {
      setError("Total marks must be at least 1.");
      return;
    }

    const assignmentData = {
      title: form.title.trim(),
      description: form.description.trim(),
      instructions: form.instructions.trim(),
      course: form.course,
      dueDate: new Date(form.dueDate).toISOString(),
      totalMarks: Number(form.totalMarks),
      attachment: form.attachment.trim(),
      status: form.status,
    };

    try {
      setSaving(true);

      if (editingId) {
        await updateAssignment(editingId, assignmentData, {
          accessToken,
          refreshSession,
        });

        setSuccess("Assignment updated successfully.");
      } else {
        await createAssignment(assignmentData, {
          accessToken,
          refreshSession,
        });

        setSuccess("Assignment created successfully.");
      }

      closeForm();
      await loadData(true);
    } catch (err) {
      setError(err.message || "Unable to save assignment.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (assignment) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${assignment.title}"?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await deleteAssignment(assignment._id, {
        accessToken,
        refreshSession,
      });

      setSuccess("Assignment deleted successfully.");

      setAssignments((previous) =>
        previous.filter((item) => item._id !== assignment._id)
      );
    } catch (err) {
      setError(err.message || "Unable to delete assignment.");
    }
  };

  return (
    <div className="min-h-screen space-y-7 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            Faculty Portal
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Assignments
          </h1>

          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Create, manage and track your course assignments.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => loadData(true)}
            disabled={refreshing}
            className="flex items-center gap-2 rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-50 dark:border-white/10 dark:text-zinc-200 dark:hover:bg-white/10"
          >
            <RefreshCw
              size={16}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            onClick={openCreateForm}
            disabled={courses.length === 0}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus size={17} />
            Create Assignment
          </button>
        </div>
      </div>

      {/* Messages */}
      {error && !showForm && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-500/20 dark:bg-green-500/10 dark:text-green-300">
          {success}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          icon={ClipboardList}
          label="Total Assignments"
          value={assignments.length}
        />

        <StatCard
          icon={FileText}
          label="Published"
          value={publishedCount}
        />

        <StatCard
          icon={Clock}
          label="Drafts"
          value={draftCount}
        />
      </div>

      {/* Assignment List */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900">
        <div className="mb-5 flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
            />

            <input
              type="text"
              placeholder="Search assignments or courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
          </div>

          <select
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-indigo-400 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
          >
            <option value="all">All Courses</option>

            {courses.map((course) => (
              <option key={course._id} value={course._id}>
                {getCourseName(course)}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-28 animate-pulse rounded-xl bg-zinc-100 dark:bg-white/5"
              />
            ))}
          </div>
        ) : filteredAssignments.length === 0 ? (
          <div className="py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              <ClipboardList size={26} />
            </div>

            <h3 className="mt-4 font-semibold text-zinc-900 dark:text-white">
              {assignments.length === 0
                ? "No assignments yet"
                : "No matching assignments"}
            </h3>

            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              {assignments.length === 0
                ? "Create your first assignment to get started."
                : "Try changing your search or course filter."}
            </p>

            {assignments.length === 0 && (
              <button
                onClick={openCreateForm}
                disabled={courses.length === 0}
                className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                Create Assignment
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredAssignments.map((assignment, index) => (
              <motion.div
                key={assignment._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                className="flex flex-col gap-4 rounded-xl border border-zinc-200 p-4 transition hover:border-indigo-200 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:hover:border-indigo-500/30"
              >
                <div className="flex min-w-0 gap-4">
                  <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 sm:flex dark:bg-indigo-500/10 dark:text-indigo-400">
                    <FileText size={22} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-semibold text-zinc-900 dark:text-white">
                      {assignment.title}
                    </h3>

                    <p className="mt-1 line-clamp-2 text-sm text-zinc-500 dark:text-zinc-400">
                      {assignment.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="flex items-center gap-1.5">
                        <BookOpen size={14} />
                        {getCourseName(assignment.course)}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={14} />
                        Due: {formatDate(assignment.dueDate)}
                      </span>

                      <span>
                        {assignment.totalMarks} Marks
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                      assignment.status === "published"
                        ? "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                        : assignment.status === "closed"
                        ? "bg-zinc-100 text-zinc-600 dark:bg-white/10 dark:text-zinc-300"
                        : "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                    }`}
                  >
                    {assignment.status}
                  </span>

                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditForm(assignment)}
                      title="Edit assignment"
                      className="rounded-lg border border-zinc-200 p-2 text-zinc-600 transition hover:bg-indigo-50 hover:text-indigo-600 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-indigo-500/10"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() => handleDelete(assignment)}
                      title="Delete assignment"
                      className="rounded-lg border border-zinc-200 p-2 text-zinc-600 transition hover:bg-red-50 hover:text-red-600 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-red-500/10"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl dark:border dark:border-white/10 dark:bg-zinc-900">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                  {editingId ? "Edit Assignment" : "Create Assignment"}
                </h2>

                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  Fill in the assignment details below.
                </p>
              </div>

              <button
                onClick={closeForm}
                className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>

            {error && (
              <div className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Assignment Title *
                </label>

                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  maxLength={150}
                  placeholder="Enter assignment title"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-indigo-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Course *
                </label>

                <select
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                  required
                  disabled={Boolean(editingId)}
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-indigo-400 disabled:opacity-60 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                >
                  <option value="">Select a course</option>

                  {courses.map((course) => (
                    <option key={course._id} value={course._id}>
                      {getCourseName(course)}
                    </option>
                  ))}
                </select>

                {editingId && (
                  <p className="mt-1 text-xs text-zinc-500">
                    Course cannot be changed while editing.
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Description *
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows={3}
                  placeholder="Describe the assignment..."
                  className="w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-indigo-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Instructions
                </label>

                <textarea
                  name="instructions"
                  value={form.instructions}
                  onChange={handleChange}
                  rows={2}
                  placeholder="Add any additional instructions..."
                  className="w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-indigo-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Due Date *
                  </label>

                  <input
                    type="datetime-local"
                    name="dueDate"
                    value={form.dueDate}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-3 text-sm outline-none focus:border-indigo-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Total Marks *
                  </label>

                  <input
                    type="number"
                    name="totalMarks"
                    value={form.totalMarks}
                    onChange={handleChange}
                    required
                    min="1"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-indigo-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Attachment URL
                </label>

                <input
                  type="url"
                  name="attachment"
                  value={form.attachment}
                  onChange={handleChange}
                  placeholder="https://example.com/document.pdf"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-indigo-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
                />

                <p className="mt-1 text-xs text-zinc-500">
                  Provide a link to your assignment document. File uploading is not enabled yet.
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Status
                </label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-indigo-400 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className="rounded-xl border border-zinc-200 px-5 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 disabled:opacity-50 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/10"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Assignment"
                    : "Create Assignment"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900">
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {label}
        </p>

        <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
          <Icon size={20} />
        </div>
      </div>

      <p className="mt-3 text-3xl font-bold text-zinc-900 dark:text-white">
        {value}
      </p>
    </div>
  );
}

export default Assignments;
