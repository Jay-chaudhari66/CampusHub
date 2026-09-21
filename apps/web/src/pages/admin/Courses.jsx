import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  Edit3,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../../store/AuthContext";
import { apiRequest } from "../../services/apiClient";
import {
  createCourse,
  deleteCourse,
  getCourses,
  updateCourse,
} from "../../services/courseService";

const initialForm = {
  courseCode: "",
  courseName: "",
  description: "",
  credits: "",
  university: "Veer Narmada South Gujarat University",
  college: "J.P. Dawar Institute of Information and Technology",
  department: "Information Communication Technology",
  degree: "M.Sc IT",
  semester: "1",
  faculty: [],
};

function Courses() {
  const { accessToken, refreshSession } = useAuth();

  const [courses, setCourses] = useState([]);
  const [faculty, setFaculty] = useState([]);

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [facultyLoading, setFacultyLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);

  const [form, setForm] = useState(initialForm);

  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");

  const loadCourses = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const data = await getCourses({
          accessToken,
          refreshSession,
        });

        setCourses(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(
          err?.message ||
            "Unable to retrieve courses.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [accessToken, refreshSession],
  );

  const loadFaculty = useCallback(async () => {
    try {
      setFacultyLoading(true);

      const { response, data } = await apiRequest(
        "/users",
        {
          accessToken,
          refreshSession,
        },
      );

      if (!response.ok) {
        throw new Error(
          data?.message ||
            "Unable to retrieve faculty members.",
        );
      }

      const users = Array.isArray(data?.data)
        ? data.data
        : [];

      setFaculty(
        users.filter(
          (user) => user.role === "faculty",
        ),
      );
    } catch (err) {
      setFormError(
        err?.message ||
          "Unable to retrieve faculty members.",
      );
    } finally {
      setFacultyLoading(false);
    }
  }, [accessToken, refreshSession]);

  useEffect(() => {
    loadCourses();
    loadFaculty();
  }, [loadCourses, loadFaculty]);

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return courses;
    }

    return courses.filter((course) => {
      return (
        course.courseCode
          ?.toLowerCase()
          .includes(query) ||
        course.courseName
          ?.toLowerCase()
          .includes(query) ||
        course.department
          ?.toLowerCase()
          .includes(query) ||
        course.degree
          ?.toLowerCase()
          .includes(query)
      );
    });
  }, [courses, search]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function toggleFaculty(facultyId) {
    setForm((current) => {
      const exists = current.faculty.includes(
        facultyId,
      );

      return {
        ...current,
        faculty: exists
          ? current.faculty.filter(
              (id) => id !== facultyId,
            )
          : [...current.faculty, facultyId],
      };
    });
  }

  function openCreateModal() {
    setEditingCourse(null);
    setForm(initialForm);
    setFormError("");
    setShowModal(true);
  }

  function openEditModal(course) {
    setEditingCourse(course);
    setForm({
      courseCode: course.courseCode || "",
      courseName: course.courseName || "",
      description: course.description || "",
      credits:
        course.credits === null ||
        course.credits === undefined
          ? ""
          : String(course.credits),
      university: course.university || "",
      college: course.college || "",
      department: course.department || "",
      degree: course.degree || "",
      semester: String(course.semester || 1),
      faculty: Array.isArray(course.faculty)
        ? course.faculty.map((item) =>
            typeof item === "string"
              ? item
              : item._id,
          )
        : [],
    });

    setFormError("");
    setShowModal(true);
  }

  function closeModal() {
    if (saving) {
      return;
    }

    setShowModal(false);
    setEditingCourse(null);
    setForm(initialForm);
    setFormError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setSaving(true);
      setFormError("");

      if (!form.courseCode.trim()) {
        throw new Error("Course code is required.");
      }

      if (!form.courseName.trim()) {
        throw new Error("Course name is required.");
      }

      if (!form.university.trim()) {
        throw new Error("University is required.");
      }

      if (!form.college.trim()) {
        throw new Error("College is required.");
      }

      if (!form.department.trim()) {
        throw new Error("Department is required.");
      }

      if (!form.degree.trim()) {
        throw new Error("Degree is required.");
      }

      if (!form.semester) {
        throw new Error("Semester is required.");
      }

      const courseData = {
        courseCode: form.courseCode.trim(),
        courseName: form.courseName.trim(),
        description: form.description.trim(),
        credits:
          form.credits === ""
            ? null
            : Number(form.credits),
        university: form.university.trim(),
        college: form.college.trim(),
        department: form.department.trim(),
        degree: form.degree.trim(),
        semester: Number(form.semester),
        faculty: form.faculty,
      };

      let savedCourse;

      if (editingCourse) {
        savedCourse = await updateCourse(
          editingCourse._id,
          courseData,
          {
            accessToken,
            refreshSession,
          },
        );

        setCourses((current) =>
          current.map((course) =>
            course._id === editingCourse._id
              ? savedCourse
              : course,
          ),
        );
      } else {
        savedCourse = await createCourse(
          courseData,
          {
            accessToken,
            refreshSession,
          },
        );

        setCourses((current) => [
          savedCourse,
          ...current,
        ]);
      }

      closeModal();
    } catch (err) {
      setFormError(
        err?.message ||
          "Unable to save the course.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(course) {
    const confirmed = window.confirm(
      `Delete ${course.courseCode} - ${course.courseName}?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(course._id);

      await deleteCourse(course._id, {
        accessToken,
        refreshSession,
      });

      setCourses((current) =>
        current.filter(
          (item) => item._id !== course._id,
        ),
      );
    } catch (err) {
      setError(
        err?.message ||
          "Unable to delete the course.",
      );
    } finally {
      setDeletingId(null);
    }
  }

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
            Administration
          </p>

          <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-white">
            Courses
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
            Create courses, assign faculty members, and
            manage the academic course catalog.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => loadCourses(true)}
            disabled={refreshing}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-zinc-200 transition hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                refreshing ? "animate-spin" : ""
              }`}
            />
            Refresh
          </button>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-indigo-500 px-5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400"
          >
            <Plus className="h-4 w-4" />
            Add Course
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            Total Courses
          </p>

          <p className="mt-3 text-3xl font-semibold text-white">
            {courses.length}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            Faculty
          </p>

          <p className="mt-3 text-3xl font-semibold text-white">
            {faculty.length}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl">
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
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

        <input
          type="text"
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          placeholder="Search courses, codes, departments..."
          className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.035] pl-11 pr-4 text-sm text-white outline-none backdrop-blur-xl placeholder:text-zinc-600 focus:border-indigo-500/40"
        />
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Course List */}
      {loading ? (
        <div className="grid gap-5 md:grid-cols-2">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-56 animate-pulse rounded-3xl border border-white/10 bg-white/[0.035]"
            />
          ))}
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] px-6 py-16 text-center backdrop-blur-xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.05] text-zinc-500">
            <BookOpen className="h-6 w-6" />
          </div>

          <h2 className="mt-5 text-lg font-semibold text-white">
            {search
              ? "No courses found"
              : "No courses created yet"}
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">
            {search
              ? "Try another course name or code."
              : "Create your first course and assign faculty members."}
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filteredCourses.map((course, index) => (
            <motion.article
              key={course._id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.04,
              }}
              className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl"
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

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      openEditModal(course)
                    }
                    className="rounded-xl p-2 text-zinc-500 transition hover:bg-white/[0.06] hover:text-white"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleDelete(course)
                    }
                    disabled={
                      deletingId === course._id
                    }
                    className="rounded-xl p-2 text-zinc-500 transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/5 bg-black/10 p-4">
                  <p className="text-xs text-zinc-500">
                    Semester
                  </p>

                  <p className="mt-1 text-sm font-medium text-zinc-200">
                    Semester {course.semester}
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

              <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
                <Users className="h-3.5 w-3.5" />

                {Array.isArray(course.faculty)
                  ? `${course.faculty.length} faculty assigned`
                  : "No faculty assigned"}
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-white/10 bg-zinc-950 p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-400">
                  Course Management
                </p>

                <h2 className="mt-2 text-2xl font-bold text-white">
                  {editingCourse
                    ? "Edit Course"
                    : "Create Course"}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="rounded-xl p-2 text-zinc-500 transition hover:bg-white/[0.06] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {formError && (
              <div className="mt-5 rounded-2xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-300">
                {formError}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-medium text-zinc-400">
                    Course Code
                  </label>

                  <input
                    name="courseCode"
                    value={form.courseCode}
                    onChange={handleChange}
                    placeholder="CS501"
                    className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-indigo-500/50"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-400">
                    Course Name
                  </label>

                  <input
                    name="courseName"
                    value={form.courseName}
                    onChange={handleChange}
                    placeholder="Advanced Programming"
                    className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-indigo-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-zinc-400">
                  Description
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Course description..."
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-indigo-500/50"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-medium text-zinc-400">
                    University
                  </label>

                  <input
                    name="university"
                    value={form.university}
                    onChange={handleChange}
                    className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 text-sm text-white outline-none focus:border-indigo-500/50"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-400">
                    College
                  </label>

                  <input
                    name="college"
                    value={form.college}
                    onChange={handleChange}
                    className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 text-sm text-white outline-none focus:border-indigo-500/50"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-400">
                    Department
                  </label>

                  <input
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                    className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 text-sm text-white outline-none focus:border-indigo-500/50"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-400">
                    Degree
                  </label>

                  <input
                    name="degree"
                    value={form.degree}
                    onChange={handleChange}
                    className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 text-sm text-white outline-none focus:border-indigo-500/50"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-400">
                    Semester
                  </label>

                  <select
                    name="semester"
                    value={form.semester}
                    onChange={handleChange}
                    className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-zinc-900 px-3 text-sm text-white outline-none focus:border-indigo-500/50"
                  >
                    {Array.from(
                      { length: 10 },
                      (_, index) => index + 1,
                    ).map((semester) => (
                      <option
                        key={semester}
                        value={semester}
                      >
                        Semester {semester}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-400">
                    Credits
                  </label>

                  <input
                    name="credits"
                    type="number"
                    min="0"
                    step="0.5"
                    value={form.credits}
                    onChange={handleChange}
                    placeholder="4"
                    className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-indigo-500/50"
                  />
                </div>
              </div>

              {/* Faculty */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-zinc-400">
                    Assign Faculty
                  </label>

                  <span className="text-xs text-zinc-600">
                    {form.faculty.length} selected
                  </span>
                </div>

                <div className="mt-2 max-h-48 overflow-y-auto rounded-2xl border border-white/10 bg-white/[0.025]">
                  {facultyLoading ? (
                    <div className="p-5 text-sm text-zinc-500">
                      Loading faculty...
                    </div>
                  ) : faculty.length === 0 ? (
                    <div className="p-5 text-sm text-zinc-500">
                      No faculty members found.
                    </div>
                  ) : (
                    faculty.map((member) => {
                      const selected =
                        form.faculty.includes(
                          member._id,
                        );

                      return (
                        <button
                          type="button"
                          key={member._id}
                          onClick={() =>
                            toggleFaculty(
                              member._id,
                            )
                          }
                          className="flex w-full items-center justify-between border-b border-white/5 px-4 py-3 text-left last:border-b-0 hover:bg-white/[0.04]"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-xs font-semibold text-indigo-400">
                              {member.fullName
                                ?.charAt(0)
                                ?.toUpperCase() ||
                                "F"}
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium text-white">
                                {member.fullName}
                              </p>

                              <p className="truncate text-xs text-zinc-500">
                                {member.email}
                              </p>
                            </div>
                          </div>

                          <div
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                              selected
                                ? "border-indigo-500 bg-indigo-500 text-white"
                                : "border-white/15 bg-white/[0.03]"
                            }`}
                          >
                            {selected && (
                              <Check className="h-3.5 w-3.5" />
                            )}
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="h-11 rounded-xl border border-white/10 px-5 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.05] disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving && (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  )}

                  {editingCourse
                    ? "Update Course"
                    : "Create Course"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default Courses;