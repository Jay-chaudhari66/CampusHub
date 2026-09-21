import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  ClipboardList,
  RefreshCw,
  Search,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";

import { useAuth } from "../../store/AuthContext";
import { getFacultyCourses } from "../../services/courseService";
import {
  getCourseStudents,
  createGrade,
  updateGrade,
} from "../../services/gradeService";

function Grading() {
  const { accessToken, refreshSession } = useAuth();

  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");

  const [students, setStudents] = useState([]);

  const [courseSearch, setCourseSearch] = useState("");
  const [studentSearch, setStudentSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [studentsLoading, setStudentsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [savingId, setSavingId] = useState(null);
  const [savedId, setSavedId] = useState(null);

  const [error, setError] = useState("");
  const [studentError, setStudentError] = useState("");

  const loadCourses = async (isRefresh = false) => {
    try {
      setError("");

      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const data = await getFacultyCourses({
        accessToken,
        refreshSession,
      });

      const facultyCourses = Array.isArray(data)
        ? data
        : [];

      setCourses(facultyCourses);

      if (facultyCourses.length === 0) {
        setSelectedCourse("");
      } else if (
        !selectedCourse ||
        !facultyCourses.some(
          (course) => course._id === selectedCourse,
        )
      ) {
        setSelectedCourse(facultyCourses[0]._id);
      }
    } catch (err) {
      console.error(
        "Failed to load grading courses:",
        err,
      );

      setError(
        err.message ||
          "Unable to load your courses.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const loadStudents = async (courseId) => {
    if (!courseId) {
      setStudents([]);
      return;
    }

    try {
      setStudentError("");
      setStudentsLoading(true);
      setSavedId(null);

      const data = await getCourseStudents(
        courseId,
        {
          accessToken,
          refreshSession,
        },
      );

      const courseStudents =
        Array.isArray(data) ? data : [];

      setStudents(courseStudents);
    } catch (err) {
      console.error(
        "Failed to load course students:",
        err,
      );

      setStudents([]);

      setStudentError(
        err.message ||
          "Unable to load students.",
      );
    } finally {
      setStudentsLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      loadStudents(selectedCourse);
    }
  }, [selectedCourse]);

  const selectedCourseData = useMemo(
    () =>
      courses.find(
        (course) =>
          course._id === selectedCourse,
      ),
    [courses, selectedCourse],
  );

  const filteredCourses = useMemo(() => {
    const value =
      courseSearch.trim().toLowerCase();

    if (!value) {
      return courses;
    }

    return courses.filter(
      (course) =>
        course.courseName
          ?.toLowerCase()
          .includes(value) ||
        course.courseCode
          ?.toLowerCase()
          .includes(value),
    );
  }, [courses, courseSearch]);

  const filteredStudents = useMemo(() => {
    const value =
      studentSearch.trim().toLowerCase();

    if (!value) {
      return students;
    }

    return students.filter(({ student }) => {
      return (
        student.fullName
          ?.toLowerCase()
          .includes(value) ||
        student.email
          ?.toLowerCase()
          .includes(value)
      );
    });
  }, [students, studentSearch]);

  const gradedCount = useMemo(
    () =>
      students.filter(
        (item) => item.grade,
      ).length,
    [students],
  );

  const updateStudentField = (
    studentId,
    field,
    value,
  ) => {
    setSavedId(null);

    setStudents((currentStudents) =>
      currentStudents.map((item) => {
        if (
          item.student._id !== studentId
        ) {
          return item;
        }

        const currentGrade =
          item.grade || {};

        return {
          ...item,
          grade: {
            ...currentGrade,
            [field]: value,
          },
        };
      }),
    );
  };

  const calculateTotal = (grade) => {
    const internal =
      Number(grade?.internalMarks) || 0;

    const external =
      Number(grade?.externalMarks) || 0;

    return internal + external;
  };

  const saveGrade = async (item) => {
    const studentId = item.student._id;
    const currentGrade = item.grade || {};

    const internalValue =
      currentGrade.internalMarks === "" ||
      currentGrade.internalMarks === null ||
      currentGrade.internalMarks === undefined
        ? 0
        : Number(currentGrade.internalMarks);

    const externalValue =
      currentGrade.externalMarks === "" ||
      currentGrade.externalMarks === null ||
      currentGrade.externalMarks === undefined
        ? 0
        : Number(currentGrade.externalMarks);

    if (
      Number.isNaN(internalValue) ||
      internalValue < 0 ||
      internalValue > 20
    ) {
      setStudentError(
        `Internal marks for ${item.student.fullName} must be between 0 and 20.`,
      );
      return;
    }

    if (
      Number.isNaN(externalValue) ||
      externalValue < 0 ||
      externalValue > 80
    ) {
      setStudentError(
        `External marks for ${item.student.fullName} must be between 0 and 80.`,
      );
      return;
    }

    const totalMarks =
      internalValue + externalValue;

    try {
      setStudentError("");
      setSavingId(studentId);
      setSavedId(null);

      const gradeData = {
        internalMarks: internalValue,
        externalMarks: externalValue,
        totalMarks,
        grade:
          currentGrade.grade
            ?.trim()
            .toUpperCase() || "",
      };

      let savedGrade;

      if (currentGrade._id) {
        savedGrade = await updateGrade(
          currentGrade._id,
          gradeData,
          {
            accessToken,
            refreshSession,
          },
        );
      } else {
        savedGrade = await createGrade(
          {
            student: studentId,
            course: selectedCourse,
            ...gradeData,
          },
          {
            accessToken,
            refreshSession,
          },
        );
      }

      setStudents((currentStudents) =>
        currentStudents.map((studentItem) => {
          if (
            studentItem.student._id !==
            studentId
          ) {
            return studentItem;
          }

          return {
            ...studentItem,
            grade: savedGrade,
          };
        }),
      );

      setSavedId(studentId);

      setTimeout(() => {
        setSavedId((currentId) =>
          currentId === studentId
            ? null
            : currentId,
        );
      }, 2000);
    } catch (err) {
      console.error(
        "Failed to save grade:",
        err,
      );

      setStudentError(
        err.message ||
          "Unable to save the grade.",
      );
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-6 text-zinc-950 dark:bg-zinc-950 dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{
            opacity: 0,
            y: 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400">
              <ClipboardList size={16} />
              Faculty Portal
            </div>

            <h1 className="text-3xl font-semibold tracking-tight">
              Grading
            </h1>

            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Manage student marks and grades for
              your courses.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              loadCourses(true)
            }
            disabled={refreshing}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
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
        </motion.div>

        {/* Stats */}
        <div className="mb-6 grid gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <BookOpen size={20} />
            </div>

            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Assigned Courses
            </p>

            <p className="mt-1 text-2xl font-semibold">
              {courses.length}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <Users size={20} />
            </div>

            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Students
            </p>

            <p className="mt-1 text-2xl font-semibold">
              {students.length}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
              <ClipboardList size={20} />
            </div>

            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Grades Entered
            </p>

            <p className="mt-1 text-2xl font-semibold">
              {gradedCount}
            </p>
          </div>

        </div>

        {/* Main */}
        <div className="rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">

          {/* Controls */}
          <div className="border-b border-zinc-200 p-5 dark:border-zinc-800">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">

              {/* Course selector */}
              <div className="flex-1">
                <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Select Course
                </label>

                <select
                  value={selectedCourse}
                  onChange={(event) => {
                    setSelectedCourse(
                      event.target.value,
                    );
                    setSavedId(null);
                  }}
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 dark:border-zinc-700 dark:bg-zinc-950"
                >
                  {courses.length === 0 ? (
                    <option value="">
                      No courses available
                    </option>
                  ) : (
                    courses.map(
                      (course) => (
                        <option
                          key={course._id}
                          value={course._id}
                        >
                          {course.courseCode}{" "}
                          —{" "}
                          {course.courseName}
                        </option>
                      ),
                    )
                  )}
                </select>
              </div>

              {/* Course search */}
              <div className="w-full lg:max-w-xs">
                <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Search Course
                </label>

                <div className="relative">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                  />

                  <input
                    type="text"
                    value={courseSearch}
                    onChange={(event) =>
                      setCourseSearch(
                        event.target.value,
                      )
                    }
                    placeholder="Search course..."
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 dark:border-zinc-700 dark:bg-zinc-950"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="m-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-900/40 dark:bg-red-950/20 dark:text-red-400">
              {error}
            </div>
          )}

          {/* Course info */}
          {selectedCourseData && !loading && (
            <div className="mx-5 mt-5 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 dark:border-indigo-900/40 dark:bg-indigo-950/20">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Selected Course
                  </p>

                  <h2 className="mt-1 text-xl font-semibold">
                    {
                      selectedCourseData.courseName
                    }
                  </h2>

                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    {
                      selectedCourseData.courseCode
                    }
                    {" • "}
                    Semester{" "}
                    {
                      selectedCourseData.semester
                    }
                  </p>
                </div>

                <div className="rounded-xl bg-white px-4 py-3 text-center shadow-sm dark:bg-zinc-900">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Students
                  </p>

                  <p className="text-lg font-semibold">
                    {students.length}
                  </p>
                </div>

              </div>
            </div>
          )}

          {/* Student search */}
          {!loading &&
            courses.length > 0 && (
              <div className="px-5 pt-5">
                <div className="relative max-w-sm">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                  />

                  <input
                    type="text"
                    value={studentSearch}
                    onChange={(event) =>
                      setStudentSearch(
                        event.target.value,
                      )
                    }
                    placeholder="Search students..."
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 dark:border-zinc-700 dark:bg-zinc-950"
                  />
                </div>
              </div>
            )}

          {/* Student error */}
          {studentError && (
            <div className="mx-5 mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-900/40 dark:bg-red-950/20 dark:text-red-400">
              {studentError}
            </div>
          )}

          {/* Loading */}
          {loading ? (
            <div className="flex min-h-64 items-center justify-center">
              <RefreshCw
                size={24}
                className="animate-spin text-indigo-500"
              />
            </div>
          ) : courses.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center px-6 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-500 dark:bg-zinc-800">
                <BookOpen size={24} />
              </div>

              <h2 className="text-lg font-semibold">
                No courses assigned
              </h2>

              <p className="mt-1 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
                You currently don't have any
                courses assigned to your faculty
                account.
              </p>
            </div>
          ) : studentsLoading ? (
            <div className="flex min-h-64 items-center justify-center">
              <RefreshCw
                size={24}
                className="animate-spin text-indigo-500"
              />
            </div>
          ) : students.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center px-6 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-500 dark:bg-zinc-800">
                <Users size={24} />
              </div>

              <h2 className="text-lg font-semibold">
                No students found
              </h2>

              <p className="mt-1 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
                No students match this course's
                university, college, department,
                degree, and semester.
              </p>
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="flex min-h-64 items-center justify-center px-6 text-center">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                No students match your search.
              </p>
            </div>
          ) : (
            <div className="p-5">
              <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[950px]">

                    <thead className="bg-zinc-50 dark:bg-zinc-950">
                      <tr className="border-b border-zinc-200 dark:border-zinc-800">

                        <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                          Student
                        </th>

                        <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                          Internal / 20
                        </th>

                        <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                          External / 80
                        </th>

                        <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                          Total / 100
                        </th>

                        <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                          Grade
                        </th>

                        <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-zinc-500">
                          Action
                        </th>

                      </tr>
                    </thead>

                    <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">

                      {filteredStudents.map(
                        (item) => {
                          const student =
                            item.student;

                          const grade =
                            item.grade || {};

                          const total =
                            calculateTotal(
                              grade,
                            );

                          const isSaving =
                            savingId ===
                            student._id;

                          const isSaved =
                            savedId ===
                            student._id;

                          return (
                            <tr
                              key={
                                student._id
                              }
                              className="transition hover:bg-zinc-50 dark:hover:bg-zinc-950/60"
                            >

                              {/* Student */}
                              <td className="px-5 py-4">
                                <div className="flex items-center gap-3">

                                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-indigo-500/10 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                                    {student.avatar ? (
                                      <img
                                        src={
                                          student.avatar
                                        }
                                        alt={
                                          student.fullName
                                        }
                                        className="h-full w-full object-cover"
                                      />
                                    ) : (
                                      student.fullName
                                        ?.charAt(
                                          0,
                                        )
                                        .toUpperCase()
                                    )}
                                  </div>

                                  <div className="min-w-0">
                                    <p className="truncate font-medium">
                                      {
                                        student.fullName
                                      }
                                    </p>

                                    <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                                      {
                                        student.email
                                      }
                                    </p>
                                  </div>

                                </div>
                              </td>

                              {/* Internal */}
                              <td className="px-5 py-4">
                                <input
                                  type="number"
                                  min="0"
                                  max="20"
                                  step="0.5"
                                  value={
                                    grade.internalMarks ??
                                    ""
                                  }
                                  onChange={(
                                    event,
                                  ) =>
                                    updateStudentField(
                                      student._id,
                                      "internalMarks",
                                      event.target
                                        .value,
                                    )
                                  }
                                  className="w-24 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 dark:border-zinc-700 dark:bg-zinc-950"
                                />
                              </td>

                              {/* External */}
                              <td className="px-5 py-4">
                                <input
                                  type="number"
                                  min="0"
                                  max="80"
                                  step="0.5"
                                  value={
                                    grade.externalMarks ??
                                    ""
                                  }
                                  onChange={(
                                    event,
                                  ) =>
                                    updateStudentField(
                                      student._id,
                                      "externalMarks",
                                      event.target
                                        .value,
                                    )
                                  }
                                  className="w-24 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 dark:border-zinc-700 dark:bg-zinc-950"
                                />
                              </td>

                              {/* Total */}
                              <td className="px-5 py-4">
                                <span className="font-semibold">
                                  {total}
                                </span>
                              </td>

                              {/* Grade */}
                              <td className="px-5 py-4">
                                <input
                                  type="text"
                                  maxLength="5"
                                  value={
                                    grade.grade ??
                                    ""
                                  }
                                  onChange={(
                                    event,
                                  ) =>
                                    updateStudentField(
                                      student._id,
                                      "grade",
                                      event.target
                                        .value
                                        .toUpperCase(),
                                    )
                                  }
                                  placeholder="A"
                                  className="w-20 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-center text-sm font-semibold uppercase outline-none transition focus:border-indigo-500 dark:border-zinc-700 dark:bg-zinc-950"
                                />
                              </td>

                              {/* Action */}
                              <td className="px-5 py-4 text-right">
                                <button
                                  type="button"
                                  onClick={() =>
                                    saveGrade(
                                      item,
                                    )
                                  }
                                  disabled={
                                    isSaving ||
                                    isSaved
                                  }
                                  className={`inline-flex min-w-[105px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-100 ${
                                    isSaved
                                      ? "bg-emerald-600 hover:bg-emerald-600"
                                      : "bg-indigo-600 hover:bg-indigo-700"
                                  }`}
                                >
                                  {isSaving ? (
                                    <>
                                      <RefreshCw
                                        size={15}
                                        className="animate-spin"
                                      />
                                      Saving
                                    </>
                                  ) : isSaved ? (
                                    <>
                                      <Check
                                        size={15}
                                      />
                                      Saved
                                    </>
                                  ) : (
                                    <>
                                      <Check
                                        size={15}
                                      />
                                      {grade._id
                                        ? "Update"
                                        : "Save"}
                                    </>
                                  )}
                                </button>
                              </td>

                            </tr>
                          );
                        },
                      )}

                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Grading;