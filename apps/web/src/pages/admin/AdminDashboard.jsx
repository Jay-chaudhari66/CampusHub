import { useCallback, useEffect, useState } from "react";
import {
  Users,
  GraduationCap,
  UserRound,
  Clock3,
  RefreshCw,
  Loader2,
  TrendingUp,
  ShieldCheck,
  Ban,
  UserCheck,
  UserX,
  CalendarDays,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { useAuth } from "../../store/AuthContext";
import {
  getAdminUserStats,
  getAdminUsers,
} from "../../services/userService";

const roles = [
  { key: "student", label: "Students", color: "bg-indigo-500" },
  { key: "faculty", label: "Faculty", color: "bg-cyan-500" },
  { key: "club_admin", label: "Club Admins", color: "bg-violet-500" },
  { key: "placement_cell", label: "Placement Cell", color: "bg-amber-500" },
  { key: "alumni", label: "Alumni", color: "bg-emerald-500" },
  { key: "company", label: "Companies", color: "bg-pink-500" },
  { key: "super_admin", label: "Super Admins", color: "bg-orange-500" },
];

const statuses = [
  {
    key: "active",
    label: "Active",
    icon: UserCheck,
    color: "text-emerald-400",
    background: "bg-emerald-500/10",
  },
  {
    key: "pending",
    label: "Pending",
    icon: Clock3,
    color: "text-amber-400",
    background: "bg-amber-500/10",
  },
  {
    key: "suspended",
    label: "Suspended",
    icon: UserX,
    color: "text-orange-400",
    background: "bg-orange-500/10",
  },
  {
    key: "blocked",
    label: "Blocked",
    icon: Ban,
    color: "text-red-400",
    background: "bg-red-500/10",
  },
];

function getRoleCount(roleStats, role) {
  if (Array.isArray(roleStats)) {
    return Number(
      roleStats.find((item) => item?._id === role)?.count || 0
    );
  }

  return Number(roleStats?.[role] || 0);
}

function getStatusCount(statusStats, status) {
  if (Array.isArray(statusStats)) {
    return Number(
      statusStats.find((item) => item?._id === status)?.count || 0
    );
  }

  return Number(statusStats?.[status] || 0);
}

function formatDate(date) {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getInitials(name) {
  if (!name) return "U";

  return String(name)
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function formatRole(role) {
  if (!role) return "Unknown";

  return String(role)
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function formatStatus(status) {
  if (!status) return "Unknown";

  return String(status).charAt(0).toUpperCase() + String(status).slice(1);
}

function StatusBadge({ status }) {
  const styles = {
    active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    suspended: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    blocked: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${
        styles[status] || "border-zinc-700 bg-zinc-800 text-zinc-400"
      }`}
    >
      {formatStatus(status)}
    </span>
  );
}

function AdminDashboard() {
  const { user, accessToken, refreshSession } = useAuth();

  const [stats, setStats] = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [statsResult, usersResult] = await Promise.all([
        getAdminUserStats({ accessToken, refreshSession }),
        getAdminUsers(
          { page: 1, limit: 5 },
          { accessToken, refreshSession }
        ),
      ]);

      // Keep the dashboard safe if the statistics endpoint returns null.
      setStats(statsResult && typeof statsResult === "object" ? statsResult : {});

      const users =
        usersResult?.users ??
        usersResult?.data?.users ??
        usersResult?.data?.data?.users ??
        [];

      setRecentUsers(Array.isArray(users) ? users : []);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to load dashboard information."
      );
      setStats(null);
      setRecentUsers([]);
    } finally {
      setLoading(false);
    }
  }, [accessToken, refreshSession]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const roleStats = stats?.roleStats ?? [];
  const statusStats = stats?.statusStats ?? [];

  const totalUsers = Number(stats?.totalUsers || 0);
  const studentCount = getRoleCount(roleStats, "student");
  const facultyCount = getRoleCount(roleStats, "faculty");
  const pendingCount = getStatusCount(statusStats, "pending");

  const monthlyRegistrations = Array.isArray(stats?.monthlyRegistrations)
    ? stats.monthlyRegistrations
    : [];

  const totalRegistrations = Number(
    stats?.totalRegistrations ??
      monthlyRegistrations.reduce(
        (sum, item) => sum + (Number(item?.registrations) || 0),
        0
      )
  );

  const roleTotal = Array.isArray(roleStats)
    ? roleStats.reduce(
        (sum, item) => sum + (Number(item?.count) || 0),
        0
      )
    : Object.values(roleStats || {}).reduce(
        (sum, count) => sum + (Number(count) || 0),
        0
      );

  const overviewCards = [
    {
      label: "Total Users",
      value: totalUsers,
      icon: Users,
      iconColor: "text-indigo-400",
      iconBackground: "bg-indigo-500/10",
      description: "Registered platform accounts",
    },
    {
      label: "Students",
      value: studentCount,
      icon: GraduationCap,
      iconColor: "text-cyan-400",
      iconBackground: "bg-cyan-500/10",
      description: "Student accounts",
    },
    {
      label: "Faculty",
      value: facultyCount,
      icon: UserRound,
      iconColor: "text-violet-400",
      iconBackground: "bg-violet-500/10",
      description: "Faculty accounts",
    },
    {
      label: "Pending Accounts",
      value: pendingCount,
      icon: Clock3,
      iconColor: "text-amber-400",
      iconBackground: "bg-amber-500/10",
      description: "Awaiting account approval",
    },
  ];

  if (loading && !stats) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
          <p className="text-sm text-zinc-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error && !stats) {
    return (
      <div className="mx-auto w-full max-w-7xl">
        <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
          <h2 className="text-lg font-semibold text-white">
            Unable to load dashboard
          </h2>
          <p className="mt-2 text-sm text-red-300">{error}</p>
          <button
            onClick={loadDashboard}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-400"
          >
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 pb-10">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-400">
            CampusHub
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Welcome back, {user?.fullName || "Administrator"}. Here's what's
            happening across your platform.
          </p>
        </div>

        <button
          onClick={loadDashboard}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto"
        >
          <RefreshCw
            size={15}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Platform Overview */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-white">
            Platform Overview
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            A quick look at your CampusHub platform
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {overviewCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.label}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 transition hover:border-white/[0.14] hover:bg-white/[0.05]"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-zinc-400">{card.label}</p>
                    <h3 className="mt-3 text-3xl font-bold tracking-tight text-white">
                      {card.value.toLocaleString("en-IN")}
                    </h3>
                  </div>
                  <div className={`rounded-xl p-3 ${card.iconBackground}`}>
                    <Icon size={21} className={card.iconColor} />
                  </div>
                </div>
                <p className="mt-3 text-xs text-zinc-500">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Registration Analytics */}
      <section className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-indigo-500/10 p-2">
                <TrendingUp size={18} className="text-indigo-400" />
              </div>
              <h2 className="text-lg font-semibold text-white">
                Registration Analytics
              </h2>
            </div>
            <p className="mt-2 text-sm text-zinc-500">
              Monthly user registration trend
            </p>
          </div>

          <div className="sm:text-right">
            <p className="text-xs text-zinc-500">
              Registrations in displayed period
            </p>
            <p className="mt-1 text-2xl font-bold text-white">
              {totalRegistrations.toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        <div className="mt-6 h-[280px] w-full">
          {monthlyRegistrations.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={monthlyRegistrations}
                margin={{ top: 10, right: 12, left: -18, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="registrationGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#818cf8"
                      stopOpacity={0.35}
                    />
                    <stop
                      offset="95%"
                      stopColor="#818cf8"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="#27272a"
                  strokeDasharray="4 4"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#71717a", fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#71717a", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#18181b",
                    border: "1px solid #3f3f46",
                    borderRadius: "12px",
                    color: "#ffffff",
                  }}
                  labelStyle={{
                    color: "#a1a1aa",
                    marginBottom: "4px",
                  }}
                  formatter={(value) => [
                    `${value} registrations`,
                    "New users",
                  ]}
                  labelFormatter={(label, payload) =>
                    payload?.[0]?.payload?.yearMonth || label
                  }
                />
                <Area
                  type="monotone"
                  dataKey="registrations"
                  stroke="#818cf8"
                  strokeWidth={3}
                  fill="url(#registrationGradient)"
                  activeDot={{
                    r: 6,
                    stroke: "#818cf8",
                    strokeWidth: 2,
                    fill: "#18181b",
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <CalendarDays size={30} className="text-zinc-600" />
              <p className="mt-3 text-sm font-medium text-zinc-300">
                No registration data available
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Registration activity will appear here.
              </p>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
          <span className="h-2 w-2 rounded-full bg-indigo-400" />
          Monthly registrations · Last 6 months
        </div>
      </section>

      {/* Role Distribution and Account Status */}
      <div className="grid gap-5 xl:grid-cols-2">
        {/* Role Distribution */}
        <section className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">
                Role Distribution
              </h2>
              <p className="mt-1 text-sm text-zinc-500">
                Users grouped by platform role
              </p>
            </div>
            <div className="rounded-lg bg-indigo-500/10 p-2">
              <ShieldCheck size={19} className="text-indigo-400" />
            </div>
          </div>

          <div className="mt-6 space-y-5">
            {roles.map((role) => {
              const count = getRoleCount(roleStats, role.key);
              const percentage = roleTotal
                ? (count / roleTotal) * 100
                : 0;

              return (
                <div key={role.key}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-sm text-zinc-300">
                      {role.label}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-zinc-500">
                        {percentage.toFixed(1)}%
                      </span>
                      <span className="min-w-8 text-right text-sm font-semibold text-white">
                        {count}
                      </span>
                    </div>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${role.color}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Account Status */}
        <section className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 sm:p-6">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Account Status
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Current status of all user accounts
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {statuses.map((status) => {
              const Icon = status.icon;
              const count = getStatusCount(statusStats, status.key);

              return (
                <div
                  key={status.key}
                  className="rounded-xl border border-white/[0.06] bg-black/20 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-zinc-400">
                      {status.label}
                    </span>
                    <div className={`rounded-lg p-2 ${status.background}`}>
                      <Icon size={17} className={status.color} />
                    </div>
                  </div>
                  <p className="mt-4 text-2xl font-bold text-white">
                    {count.toLocaleString("en-IN")}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Recent Registrations */}
      <section className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03]">
        <div className="flex flex-col justify-between gap-2 border-b border-white/[0.08] p-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Recent Registrations
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Latest user accounts registered on CampusHub
            </p>
          </div>
          <span className="text-xs text-zinc-500">
            Showing {recentUsers.length} users
          </span>
        </div>

        {recentUsers.length > 0 ? (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left">
                <thead className="bg-white/[0.02]">
                  <tr className="text-xs uppercase tracking-wider text-zinc-500">
                    <th className="px-6 py-4 font-medium">User</th>
                    <th className="px-6 py-4 font-medium">Role</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium">Registered</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {recentUsers.map((item) => (
                    <tr
                      key={item._id || item.email}
                      className="transition hover:bg-white/[0.025]"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {item.avatar ? (
                            <img
                              src={item.avatar}
                              alt={item.fullName || "User"}
                              className="h-10 w-10 rounded-full object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/15 text-sm font-semibold text-indigo-300">
                              {getInitials(item.fullName)}
                            </div>
                          )}
                          <div>
                            <p className="text-sm font-medium text-white">
                              {item.fullName || "Unnamed user"}
                            </p>
                            <p className="mt-0.5 text-xs text-zinc-500">
                              {item.email || "—"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-300">
                        {formatRole(item.role)}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-400">
                        {formatDate(item.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="divide-y divide-white/[0.06] md:hidden">
              {recentUsers.map((item) => (
                <div
                  key={item._id || item.email}
                  className="flex items-start gap-3 p-4"
                >
                  {item.avatar ? (
                    <img
                      src={item.avatar}
                      alt={item.fullName || "User"}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-sm font-semibold text-indigo-300">
                      {getInitials(item.fullName)}
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-white">
                      {item.fullName || "Unnamed user"}
                    </p>
                    <p className="mt-1 truncate text-xs text-zinc-500">
                      {item.email || "—"}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-xs text-zinc-400">
                        {formatRole(item.role)}
                      </span>
                      <StatusBadge status={item.status} />
                    </div>
                    <p className="mt-2 text-xs text-zinc-500">
                      Registered {formatDate(item.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="p-10 text-center">
            <Users size={28} className="mx-auto text-zinc-600" />
            <p className="mt-3 text-sm font-medium text-zinc-300">
              No users registered yet
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              New user registrations will appear here.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default AdminDashboard;
