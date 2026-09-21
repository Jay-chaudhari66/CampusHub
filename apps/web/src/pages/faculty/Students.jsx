import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Users,
  Mail,
  BookOpen,
  GraduationCap,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import { useAuth } from "../../store/AuthContext";
import { getFacultyStudents } from "../../services/courseService";

function Students() {
  const {
    accessToken,
    refreshSession,
  } = useAuth();

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadStudents = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const data = await getFacultyStudents({
        accessToken,
        refreshSession,
      });

      setStudents(data);
    } catch (err) {
      setError(
        err?.message ||
          "Unable to load students.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const filteredStudents = useMemo(() => {
    const value = search
      .trim()
      .toLowerCase();

    if (!value) {
      return students;
    }

    return students.filter((student) => {
      const name =
        student.fullName?.toLowerCase() || "";

      const email =
        student.email?.toLowerCase() || "";

      const department =
        student.academic?.department?.toLowerCase() ||
        "";

      const degree =
        student.academic?.degree?.toLowerCase() ||
        "";

      const semester =
        String(
          student.academic?.semester || "",
        );

      const courseMatch =
        student.courses?.some((course) => {
          const courseCode =
            course.courseCode?.toLowerCase() ||
            "";

          const courseName =
            course.courseName?.toLowerCase() ||
            "";

          return (
            courseCode.includes(value) ||
            courseName.includes(value)
          );
        });

      return (
        name.includes(value) ||
        email.includes(value) ||
        department.includes(value) ||
        degree.includes(value) ||
        semester.includes(value) ||
        courseMatch
      );
    });
  }, [students, search]);

  const getInitials = (name = "") => {
    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-500">
            Teaching
          </p>

          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">
            Students
          </h1>

          <p className="mt-2 max-w-2xl text-sm text-zinc-500 dark:text-zinc-400">
            View students connected to the courses
            assigned to you.
          </p>
        </div>

        <button
          type="button"
          onClick={() => loadStudents(true)}
          disabled={refreshing || loading}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          <RefreshCw
            size={16}
            className={
              refreshing
                ? "animate-spin"
                : ""
            }
          />

          Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Total Students
              </p>

              <p className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                {loading ? "—" : students.length}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
              <Users size={20} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Showing
              </p>

              <p className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                {loading
                  ? "—"
                  : filteredStudents.length}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
              <GraduationCap size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
          />

          <input
            type="text"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search by name, email, department, semester or course..."
            className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-11 pr-4 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:focus:border-zinc-500 dark:focus:bg-zinc-950"
          />
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
          <AlertCircle
            size={18}
            className="mt-0.5 shrink-0"
          />

          <div>
            <p className="font-medium">
              Unable to load students
            </p>

            <p className="mt-1 opacity-80">
              {error}
            </p>
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map(
            (item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-full bg-zinc-200 dark:bg-zinc-800" />

                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-32 rounded bg-zinc-200 dark:bg-zinc-800" />
                    <div className="h-3 w-44 rounded bg-zinc-200 dark:bg-zinc-800" />
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="h-3 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
                  <div className="h-3 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
                </div>
              </div>
            ),
          )}
        </div>
      )}

      {/* Empty */}
      {!loading &&
        !error &&
        filteredStudents.length === 0 && (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-14 text-center dark:border-zinc-700 dark:bg-zinc-900">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
              <Users size={21} />
            </div>

            <h3 className="mt-4 text-base font-semibold text-zinc-900 dark:text-white">
              {search
                ? "No students found"
                : "No students yet"}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
              {search
                ? "Try changing your search terms."
                : "Students from your assigned courses will appear here."}
            </p>
          </div>
        )}

      {/* Students */}
      {!loading &&
        filteredStudents.length > 0 && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredStudents.map(
              (student) => (
                <div
                  key={student._id}
                  className="group rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
                >
                  {/* Student header */}
                  <div className="flex items-start gap-4">
                    {student.avatar ? (
                      <img
                        src={student.avatar}
                        alt={student.fullName}
                        className="h-12 w-12 shrink-0 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-sm font-semibold text-white dark:bg-white dark:text-zinc-900">
                        {getInitials(
                          student.fullName,
                        )}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold text-zinc-950 dark:text-white">
                        {student.fullName}
                      </h3>

                      <div className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                        <Mail size={13} />

                        <span className="truncate">
                          {student.email}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Academic info */}
                  <div className="mt-5 space-y-3">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-zinc-500 dark:text-zinc-400">
                        Department
                      </span>

                      <span className="max-w-[60%] truncate text-right font-medium text-zinc-800 dark:text-zinc-200">
                        {student.academic
                          ?.department || "—"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-zinc-500 dark:text-zinc-400">
                        Degree
                      </span>

                      <span className="font-medium text-zinc-800 dark:text-zinc-200">
                        {student.academic
                          ?.degree || "—"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-zinc-500 dark:text-zinc-400">
                        Semester
                      </span>

                      <span className="font-medium text-zinc-800 dark:text-zinc-200">
                        {student.academic
                          ?.semester
                          ? `Semester ${student.academic.semester}`
                          : "—"}
                      </span>
                    </div>
                  </div>

                  {/* Courses */}
                  <div className="mt-5 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                    <div className="mb-3 flex items-center gap-2">
                      <BookOpen
                        size={15}
                        className="text-zinc-500"
                      />

                      <span className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                        Your Courses
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {student.courses?.map(
                        (course) => (
                          <span
                            key={course._id}
                            className="rounded-lg bg-zinc-100 px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                          >
                            {course.courseCode}
                          </span>
                        ),
                      )}

                      {!student.courses?.length && (
                        <span className="text-xs text-zinc-400">
                          No courses
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        )}
    </div>
  );
}

export default Students;