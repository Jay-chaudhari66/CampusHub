
import { useCallback, useEffect, useState } from "react";

import {
  Users as UsersIcon,
  GraduationCap,
  UserCheck,
  Clock,
  Search,
  RefreshCw,
  Pencil,
  Trash2,
  X,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Mail,
} from "lucide-react";

import { motion } from "framer-motion";

import { useAuth } from "../../store/AuthContext";

import {
  getAdminUsers,
  getAdminUserStats,
  updateAdminUser,
  updateAdminUserRole,
  updateAdminUserStatus,
  deleteAdminUser,
} from "../../services/userService";

// Available user roles
const ROLES = [
  "student",
  "faculty",
  "club_admin",
  "placement_cell",
  "alumni",
  "company",
  "super_admin",
];

// Available account statuses
const STATUSES = [
  "pending",
  "active",
  "suspended",
  "blocked",
];

const initialForm = {
  fullName: "",
  avatar: "",
};

// Get a statistic from an array or object
function getStatValue(stats, key) {
  if (!stats) return 0;

  if (Array.isArray(stats)) {
    const item = stats.find(
      (entry) =>
        entry._id === key ||
        entry.role === key ||
        entry.status === key
    );

    return item?.count || 0;
  }

  return stats[key] || 0;
}

// Format role and status labels
function formatLabel(value = "") {
  return value
    .split("_")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");
}

function Users() {
  const { accessToken, refreshSession } = useAuth();

  // Main data
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);

  // Pagination
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 10,
    totalUsers: 0,
    totalPages: 1,
  });

  // Search and filters
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Loading and errors
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // Edit modal
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  // Delete loading
  const [deletingId, setDeletingId] = useState(null);

  // ----------------------------------
  // LOAD USERS
  // ----------------------------------

  const loadUsers = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const result = await getAdminUsers(
          {
            search,
            role: roleFilter,
            status: statusFilter,
            page: pagination.currentPage,
            limit: pagination.limit,
          },
          {
            accessToken,
            refreshSession,
          }
        );

        setUsers(
          Array.isArray(result?.users)
            ? result.users
            : []
        );

        setPagination((current) => ({
          ...current,
          ...(result?.pagination || {}),
        }));
      } catch (err) {
        setError(
          err?.message || "Unable to retrieve users."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [
      accessToken,
      refreshSession,
      search,
      roleFilter,
      statusFilter,
      pagination.currentPage,
      pagination.limit,
    ]
  );

  // ----------------------------------
  // LOAD STATISTICS
  // ----------------------------------

  const loadStats = useCallback(async () => {
    try {
      const result = await getAdminUserStats({
        accessToken,
        refreshSession,
      });

      setStats(result);
    } catch (err) {
      console.error(
        "Unable to load user statistics:",
        err
      );
    }
  }, [accessToken, refreshSession]);

  // Initial data loading and filter updates
  useEffect(() => {
    if (!accessToken) {
      setLoading(false);
      return;
    }

    loadUsers();
  }, [accessToken, loadUsers]);

  useEffect(() => {
    if (accessToken) {
      loadStats();
    }
  }, [accessToken, loadStats]);

  // ----------------------------------
  // SEARCH AND FILTERS
  // ----------------------------------

  function handleSearchChange(event) {
    setSearch(event.target.value);

    setPagination((current) => ({
      ...current,
      currentPage: 1,
    }));
  }

  function handleRoleFilter(event) {
    setRoleFilter(event.target.value);

    setPagination((current) => ({
      ...current,
      currentPage: 1,
    }));
  }

  function handleStatusFilter(event) {
    setStatusFilter(event.target.value);

    setPagination((current) => ({
      ...current,
      currentPage: 1,
    }));
  }

  // ----------------------------------
  // EDIT USER
  // ----------------------------------

  function openEditModal(user) {
    setEditingUser(user);

    setForm({
      fullName: user.fullName || "",
      avatar: user.avatar || "",
    });

    setFormError("");
    setShowModal(true);
  }

  function closeModal() {
    if (saving) return;

    setShowModal(false);
    setEditingUser(null);
    setForm(initialForm);
    setFormError("");
  }

  function handleFormChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setSaving(true);
      setFormError("");

      if (!form.fullName.trim()) {
        throw new Error("Full name is required.");
      }

      const updatedUser = await updateAdminUser(
        editingUser._id,
        {
          fullName: form.fullName.trim(),
          avatar: form.avatar.trim(),
        },
        {
          accessToken,
          refreshSession,
        }
      );

      setUsers((current) =>
        current.map((user) =>
          user._id === editingUser._id
            ? { ...user, ...updatedUser }
            : user
        )
      );

      setShowModal(false);
      setEditingUser(null);
      setForm(initialForm);
    } catch (err) {
      setFormError(
        err?.message || "Unable to update user."
      );
    } finally {
      setSaving(false);
    }
  }

  // ----------------------------------
  // CHANGE USER ROLE
  // ----------------------------------

  async function handleRoleChange(user, role) {
    if (user.role === role) return;

    try {
      setError("");

      const updatedUser = await updateAdminUserRole(
        user._id,
        role,
        {
          accessToken,
          refreshSession,
        }
      );

      setUsers((current) =>
        current.map((item) =>
          item._id === user._id
            ? {
                ...item,
                ...updatedUser,
                role: updatedUser?.role || role,
              }
            : item
        )
      );

      await loadStats();
    } catch (err) {
      setError(
        err?.message || "Unable to update user role."
      );

      await loadUsers(true);
    }
  }

  // ----------------------------------
  // CHANGE USER STATUS
  // ----------------------------------

  async function handleStatusChange(user, status) {
    if (user.status === status) return;

    try {
      setError("");

      const updatedUser = await updateAdminUserStatus(
        user._id,
        status,
        {
          accessToken,
          refreshSession,
        }
      );

      setUsers((current) =>
        current.map((item) =>
          item._id === user._id
            ? {
                ...item,
                ...updatedUser,
                status: updatedUser?.status || status,
              }
            : item
        )
      );

      await loadStats();
    } catch (err) {
      setError(
        err?.message || "Unable to update user status."
      );

      await loadUsers(true);
    }
  }

  // ----------------------------------
  // DELETE USER
  // ----------------------------------

  async function handleDelete(user) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${user.fullName}?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(user._id);
      setError("");

      await deleteAdminUser(user._id, {
        accessToken,
        refreshSession,
      });

      const remainingUsers = users.length - 1;

      if (
        remainingUsers === 0 &&
        pagination.currentPage > 1
      ) {
        setPagination((current) => ({
          ...current,
          currentPage: current.currentPage - 1,
          totalUsers: Math.max(
            0,
            current.totalUsers - 1
          ),
        }));
      } else {
        setUsers((current) =>
          current.filter(
            (item) => item._id !== user._id
          )
        );

        setPagination((current) => ({
          ...current,
          totalUsers: Math.max(
            0,
            current.totalUsers - 1
          ),
        }));
      }

      await loadStats();
    } catch (err) {
      setError(
        err?.message || "Unable to delete user."
      );
    } finally {
      setDeletingId(null);
    }
  }

  // ----------------------------------
  // PAGINATION
  // ----------------------------------

  function changePage(page) {
    if (
      page < 1 ||
      page > pagination.totalPages
    ) {
      return;
    }

    setPagination((current) => ({
      ...current,
      currentPage: page,
    }));
  }

  // ----------------------------------
  // STATISTICS
  // ----------------------------------

  const totalUsers = stats?.totalUsers || 0;

  const studentCount = getStatValue(
    stats?.roleStats,
    "student"
  );

  const facultyCount = getStatValue(
    stats?.roleStats,
    "faculty"
  );

  const activeCount = getStatValue(
    stats?.statusStats,
    "active"
  );

  const pendingCount = getStatValue(
    stats?.statusStats,
    "pending"
  );

  const statCards = [
    {
      title: "Total Users",
      value: totalUsers,
      icon: UsersIcon,
      color: "text-indigo-400",
      background: "bg-indigo-500/10",
    },
    {
      title: "Students",
      value: studentCount,
      icon: GraduationCap,
      color: "text-blue-400",
      background: "bg-blue-500/10",
    },
    {
      title: "Faculty",
      value: facultyCount,
      icon: ShieldCheck,
      color: "text-purple-400",
      background: "bg-purple-500/10",
    },
    {
      title: "Active Users",
      value: activeCount,
      icon: UserCheck,
      color: "text-emerald-400",
      background: "bg-emerald-500/10",
    },
    {
      title: "Pending Users",
      value: pendingCount,
      icon: Clock,
      color: "text-amber-400",
      background: "bg-amber-500/10",
    },
  ];

  // ----------------------------------
  // PAGE UI
  // ----------------------------------

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">

      {/* HEADER */}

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
            User Management
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Manage campus accounts, roles and access status.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            loadUsers(true);
            loadStats();
          }}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </motion.div>

      {/* ERROR MESSAGE */}

      {error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* STATISTICS */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {statCards.map((card, index) => {
          const Icon = card.icon;

          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
              }}
              className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 shadow-xl shadow-black/10"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`rounded-xl p-3 ${card.background}`}
                >
                  <Icon
                    size={20}
                    className={card.color}
                  />
                </div>
              </div>

              <p className="mt-5 text-sm text-slate-400">
                {card.title}
              </p>

              <h2 className="mt-1 text-3xl font-bold text-white">
                {card.value}
              </h2>
            </motion.div>
          );
        })}
      </div>

      {/* USER LIST */}

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] shadow-xl shadow-black/10">

        {/* FILTERS */}

        <div className="border-b border-white/10 p-5">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">

            <div>
              <h2 className="text-lg font-semibold text-white">
                Campus Users
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                {pagination.totalUsers} registered accounts
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">

              {/* SEARCH */}

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  type="text"
                  value={search}
                  onChange={handleSearchChange}
                  placeholder="Search name or email..."
                  className="w-full rounded-xl border border-white/10 bg-slate-900/70 py-3 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-500 sm:w-64"
                />
              </div>

              {/* ROLE FILTER */}

              <select
                value={roleFilter}
                onChange={handleRoleFilter}
                className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500"
              >
                <option value="">All Roles</option>

                {ROLES.map((role) => (
                  <option key={role} value={role}>
                    {formatLabel(role)}
                  </option>
                ))}
              </select>

              {/* STATUS FILTER */}

              <select
                value={statusFilter}
                onChange={handleStatusFilter}
                className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500"
              >
                <option value="">All Statuses</option>

                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {formatLabel(status)}
                  </option>
                ))}
              </select>

            </div>
          </div>
        </div>

        {/* TABLE */}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">

            <thead className="border-b border-white/10 bg-white/[0.025]">
              <tr className="text-xs uppercase tracking-wider text-slate-500">
                <th className="px-5 py-4 font-semibold">
                  User
                </th>

                <th className="px-5 py-4 font-semibold">
                  Role
                </th>

                <th className="px-5 py-4 font-semibold">
                  Status
                </th>

                <th className="px-5 py-4 font-semibold">
                  Email Verification
                </th>

                <th className="px-5 py-4 font-semibold">
                  Joined
                </th>

                <th className="px-5 py-4 text-right font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">

              {loading ? (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-16 text-center text-sm text-slate-400"
                  >
                    <RefreshCw
                      size={20}
                      className="mx-auto mb-3 animate-spin text-indigo-400"
                    />
                    Loading users...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-16 text-center"
                  >
                    <UsersIcon
                      size={28}
                      className="mx-auto mb-3 text-slate-600"
                    />

                    <p className="text-sm font-medium text-slate-300">
                      No users found
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr
                    key={user._id}
                    className="transition hover:bg-white/[0.025]"
                  >

                    {/* USER */}

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {user.avatar ? (
                          <img
                            src={user.avatar}
                            alt={user.fullName}
                            className="h-10 w-10 rounded-full border border-white/10 object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/15 text-sm font-bold text-indigo-300">
                            {user.fullName
                              ?.charAt(0)
                              ?.toUpperCase() || "U"}
                          </div>
                        )}

                        <div>
                          <p className="font-medium text-white">
                            {user.fullName}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* ROLE */}

                    <td className="px-5 py-4">
                      <select
                        value={user.role || "student"}
                        onChange={(event) =>
                          handleRoleChange(
                            user,
                            event.target.value
                          )
                        }
                        className="rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-xs text-slate-300 outline-none focus:border-indigo-500"
                      >
                        {ROLES.map((role) => (
                          <option key={role} value={role}>
                            {formatLabel(role)}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* STATUS */}

                    <td className="px-5 py-4">
                      <select
                        value={user.status || "pending"}
                        onChange={(event) =>
                          handleStatusChange(
                            user,
                            event.target.value
                          )
                        }
                        className="rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-xs text-slate-300 outline-none focus:border-indigo-500"
                      >
                        {STATUSES.map((status) => (
                          <option
                            key={status}
                            value={status}
                          >
                            {formatLabel(status)}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* EMAIL VERIFICATION */}

                    <td className="px-5 py-4">
                      {user.isEmailVerified ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400">
                          <Mail size={13} />
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-400">
                          <Mail size={13} />
                          Not Verified
                        </span>
                      )}
                    </td>

                    {/* JOINED DATE */}

                    <td className="px-5 py-4 text-sm text-slate-400">
                      {user.createdAt
                        ? new Date(
                            user.createdAt
                          ).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "—"}
                    </td>

                    {/* ACTIONS */}

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">

                        <button
                          type="button"
                          onClick={() => openEditModal(user)}
                          title="Edit user"
                          className="rounded-lg border border-white/10 p-2 text-slate-400 transition hover:border-indigo-500/30 hover:bg-indigo-500/10 hover:text-indigo-400"
                        >
                          <Pencil size={15} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(user)}
                          disabled={deletingId === user._id}
                          title="Delete user"
                          className="rounded-lg border border-white/10 p-2 text-slate-400 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400 disabled:opacity-40"
                        >
                          {deletingId === user._id ? (
                            <RefreshCw
                              size={15}
                              className="animate-spin"
                            />
                          ) : (
                            <Trash2 size={15} />
                          )}
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              )}

            </tbody>
          </table>
        </div>

        {/* PAGINATION */}

        <div className="flex flex-col gap-4 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-medium text-slate-300">
              {users.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-slate-300">
              {pagination.totalUsers}
            </span>{" "}
            users
          </p>

          <div className="flex items-center gap-2">

            <button
              type="button"
              onClick={() =>
                changePage(pagination.currentPage - 1)
              }
              disabled={
                pagination.currentPage <= 1 || loading
              }
              className="rounded-lg border border-white/10 p-2 text-slate-400 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="px-3 text-sm text-slate-300">
              Page {pagination.currentPage} of{" "}
              {pagination.totalPages || 1}
            </span>

            <button
              type="button"
              onClick={() =>
                changePage(pagination.currentPage + 1)
              }
              disabled={
                pagination.currentPage >=
                  pagination.totalPages ||
                loading
              }
              className="rounded-lg border border-white/10 p-2 text-slate-400 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight size={17} />
            </button>

          </div>
        </div>

      </div>

      {/* EDIT USER MODAL */}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="my-auto w-full max-w-lg rounded-2xl border border-white/10 bg-[#111827] p-6 shadow-2xl"
          >

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">
                  Edit User
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Update account information.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            {/* EDIT FORM */}

            <form
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
            >

              {/* FULL NAME */}

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Full Name
                </label>

                <input
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleFormChange}
                  required
                  className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500"
                  placeholder="Enter full name"
                />
              </div>

              {/* EMAIL */}

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Email Address
                </label>

                <input
                  type="email"
                  value={editingUser?.email || ""}
                  disabled
                  className="w-full cursor-not-allowed rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-slate-500 outline-none"
                />
              </div>

              {/* AVATAR */}

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Avatar URL
                </label>

                <input
                  type="url"
                  name="avatar"
                  value={form.avatar}
                  onChange={handleFormChange}
                  className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500"
                  placeholder="https://example.com/avatar.jpg"
                />
              </div>

              {/* FORM ERROR */}

              {formError && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {formError}
                </div>
              )}

              {/* FORM BUTTONS */}

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>

              </div>
            </form>

          </motion.div>
        </div>
      )}

    </div>
  );
}

export default Users;
