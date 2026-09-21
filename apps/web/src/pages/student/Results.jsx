import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  RefreshCw,
  TrendingUp,
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../../store/AuthContext";
import { getMyGrades } from "../../services/gradeService";

function Results() {
  const { accessToken, refreshSession } = useAuth();

  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadResults = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const data = await getMyGrades({
          accessToken,
          refreshSession,
        });

        setGrades(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(
          err?.message ||
            "Unable to retrieve your results.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [accessToken, refreshSession],
  );

  useEffect(() => {
    loadResults();
  }, [loadResults]);

  const statistics = useMemo(() => {
    if (grades.length === 0) {
      return {
        subjects: 0,
        totalMarks: 0,
        average: 0,
        percentage: 0,
        passed: 0,
        failed: 0,
        result: "—",
      };
    }

    const totalMarks = grades.reduce(
      (sum, item) =>
        sum + (Number(item.totalMarks) || 0),
      0,
    );

    const maximumMarks = grades.length * 100;

    const percentage =
      maximumMarks > 0
        ? Math.round(
            (totalMarks / maximumMarks) * 1000,
          ) / 10
        : 0;

    const average =
      grades.length > 0
        ? Math.round(
            (totalMarks / grades.length) * 10,
          ) / 10
        : 0;

    const passed = grades.filter(
      (item) =>
        Number(item.totalMarks) >= 40 ||
        ["A+", "A", "B+", "B", "C", "P"].includes(
          item.grade?.toUpperCase(),
        ),
    ).length;

    const failed =
      grades.length - passed;

    return {
      subjects: grades.length,
      totalMarks,
      average,
      percentage,
      passed,
      failed,
      result:
        failed === 0 ? "Pass" : "Needs Improvement",
    };
  }, [grades]);

  const getGradeStyle = (grade) => {
    const value = grade?.toUpperCase();

    if (["A+", "A"].includes(value)) {
      return "bg-emerald-500/10 text-emerald-400";
    }

    if (["B+", "B"].includes(value)) {
      return "bg-blue-500/10 text-blue-400";
    }

    if (["C", "P"].includes(value)) {
      return "bg-amber-500/10 text-amber-400";
    }

    if (["F", "FAIL"].includes(value)) {
      return "bg-red-500/10 text-red-400";
    }

    return "bg-zinc-500/10 text-zinc-400";
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-zinc-400">
            <BookOpen className="h-4 w-4" />
            Academic
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Results
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
            View your marks, grades, and overall
            academic performance.
          </p>
        </div>

        <button
          type="button"
          onClick={() => loadResults(true)}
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
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Subjects */}
            <motion.div
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-400">
                    Subjects
                  </p>

                  <p className="mt-2 text-3xl font-semibold text-white">
                    {statistics.subjects}
                  </p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                  <BookOpen className="h-5 w-5" />
                </div>
              </div>
            </motion.div>

            {/* Total Marks */}
            <motion.div
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.05,
              }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-400">
                    Total Marks
                  </p>

                  <p className="mt-2 text-3xl font-semibold text-white">
                    {statistics.totalMarks}
                    <span className="ml-1 text-sm font-normal text-zinc-500">
                      / {statistics.subjects * 100}
                    </span>
                  </p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
                  <Award className="h-5 w-5" />
                </div>
              </div>
            </motion.div>

            {/* Average */}
            <motion.div
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.1,
              }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-400">
                    Average
                  </p>

                  <p className="mt-2 text-3xl font-semibold text-white">
                    {statistics.average}
                  </p>

                  <p className="mt-1 text-xs text-zinc-500">
                    {statistics.percentage}%
                  </p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                  <TrendingUp className="h-5 w-5" />
                </div>
              </div>
            </motion.div>

            {/* Passed */}
            <motion.div
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.15,
              }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-400">
                    Passed
                  </p>

                  <p className="mt-2 text-3xl font-semibold text-white">
                    {statistics.passed}
                    <span className="ml-1 text-sm font-normal text-zinc-500">
                      / {statistics.subjects}
                    </span>
                  </p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Overall Result */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-zinc-400">
                  Overall Result
                </p>

                <h2 className="mt-1 text-2xl font-semibold text-white">
                  {statistics.result}
                </h2>

                <p className="mt-1 text-sm text-zinc-500">
                  {statistics.percentage}% overall
                  performance across{" "}
                  {statistics.subjects} subject
                  {statistics.subjects === 1
                    ? ""
                    : "s"}
                </p>
              </div>

              <div
                className={`inline-flex w-fit items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold ${
                  statistics.failed === 0
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-red-500/10 text-red-400"
                }`}
              >
                <CheckCircle2 className="h-5 w-5" />

                {statistics.passed} Passed
                {statistics.failed > 0 &&
                  ` • ${statistics.failed} Failed`}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Results */}
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
        <div className="border-b border-white/10 px-5 py-5 sm:px-6">
          <h2 className="text-lg font-semibold text-white">
            Course Results
          </h2>

          <p className="mt-1 text-sm text-zinc-500">
            Your marks and grades assigned by faculty.
          </p>
        </div>

        {loading ? (
          <div className="space-y-3 p-5">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-20 animate-pulse rounded-2xl bg-white/[0.04]"
              />
            ))}
          </div>
        ) : grades.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.05] text-zinc-500">
              <Award className="h-6 w-6" />
            </div>

            <h3 className="mt-4 text-base font-semibold text-white">
              No results available
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">
              Your results will appear here once
              faculty publishes your grades.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/10">
            {grades.map((item, index) => {
              const course = item.course || {};

              return (
                <motion.div
                  key={item._id || index}
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  transition={{
                    delay: index * 0.03,
                  }}
                  className="px-5 py-5 transition hover:bg-white/[0.02] sm:px-6"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    {/* Course */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-zinc-300">
                          <BookOpen className="h-4 w-4" />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-zinc-400">
                            {course.courseCode || "—"}
                          </p>

                          <h3 className="truncate text-base font-semibold text-white">
                            {course.courseName ||
                              "Unknown Course"}
                          </h3>
                        </div>
                      </div>
                    </div>

                    {/* Marks */}
                    <div className="grid grid-cols-3 gap-6 lg:min-w-[360px]">
                      <div>
                        <p className="text-xs text-zinc-500">
                          Internal
                        </p>

                        <p className="mt-1 text-sm font-semibold text-white">
                          {item.internalMarks ??
                            "—"}

                          <span className="ml-1 text-xs font-normal text-zinc-600">
                            / 20
                          </span>
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-zinc-500">
                          External
                        </p>

                        <p className="mt-1 text-sm font-semibold text-white">
                          {item.externalMarks ??
                            "—"}

                          <span className="ml-1 text-xs font-normal text-zinc-600">
                            / 80
                          </span>
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-zinc-500">
                          Total
                        </p>

                        <p className="mt-1 text-sm font-semibold text-white">
                          {item.totalMarks ??
                            "—"}

                          <span className="ml-1 text-xs font-normal text-zinc-600">
                            / 100
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Grade */}
                    <div className="flex items-center justify-between gap-4 lg:min-w-[100px] lg:justify-end">
                      <span className="text-xs text-zinc-500 lg:hidden">
                        Grade
                      </span>

                      <span
                        className={`inline-flex min-w-12 items-center justify-center rounded-xl px-3 py-2 text-sm font-bold ${getGradeStyle(
                          item.grade,
                        )}`}
                      >
                        {item.grade || "—"}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Results;