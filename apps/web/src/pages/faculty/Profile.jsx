
import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  GraduationCap,
  Building2,
  BookOpen,
  Pencil,
  Save,
  X,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../../store/AuthContext";

function Profile() {
  const { user, updateProfile } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const academic = user?.academic || {};

  useEffect(() => {
    setFullName(user?.fullName || "");
  }, [user]);

  function handleCancel() {
    setFullName(user?.fullName || "");
    setIsEditing(false);
    setError("");
    setSuccess("");
  }

  async function handleSave(event) {
    event.preventDefault();

    const trimmedName = fullName.trim();

    if (!trimmedName) {
      setError("Full name cannot be empty.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await updateProfile({
        fullName: trimmedName,
      });

      setIsEditing(false);
      setSuccess("Your profile has been updated successfully.");
    } catch (err) {
      setError(err.message || "Unable to update your profile.");
    } finally {
      setSaving(false);
    }
  }

  const information = [
    {
      label: "University",
      value: academic.university,
      icon: GraduationCap,
    },
    {
      label: "College",
      value: academic.college,
      icon: Building2,
    },
    {
      label: "Department",
      value: academic.department,
      icon: BookOpen,
    },
    {
      label: "Role",
      value: user?.role
        ? user.role.replaceAll("_", " ").replace(/\b\w/g, (char) =>
            char.toUpperCase()
          )
        : "Faculty",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="space-y-6 p-4 sm:p-6">
      {/* Page Header */}
      <div>
        <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
          Faculty Portal / Account
        </p>

        <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
          My Profile
        </h1>

        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Manage your personal and professional information.
        </p>
      </div>

      {/* Feedback */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/20 dark:text-red-400">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-900/50 dark:bg-green-950/20 dark:text-green-400">
          {success}
        </div>
      )}

      {/* Profile Card */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-7"
      >
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-indigo-100 dark:bg-indigo-500/15">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.fullName || "Faculty"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound className="h-9 w-9 text-indigo-600 dark:text-indigo-400" />
              )}
            </div>

            <div className="min-w-0">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                {user?.fullName || "Faculty Member"}
              </h2>

              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                Faculty Member
              </p>

              <div className="mt-2 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                <Mail className="h-4 w-4" />
                <span className="break-all">
                  {user?.email || "Email unavailable"}
                </span>
              </div>
            </div>
          </div>

          {!isEditing && (
            <button
              onClick={() => {
                setError("");
                setSuccess("");
                setIsEditing(true);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
              <Pencil className="h-4 w-4" />
              Edit Profile
            </button>
          )}
        </div>
      </motion.section>

      {/* Edit Personal Information */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
        <div className="mb-5">
          <h2 className="font-semibold text-zinc-900 dark:text-white">
            Personal Information
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Your basic account information.
          </p>
        </div>

        {isEditing ? (
          <form onSubmit={handleSave} className="space-y-5">
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Full Name
              </label>

              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Enter your full name"
                maxLength={100}
                required
                className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-400">
                <Mail className="h-4 w-4" />
                {user?.email || "Email unavailable"}
                <span className="ml-auto text-xs">Read only</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-zinc-100 pt-5 dark:border-zinc-800">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 px-5 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <X className="h-4 w-4" />
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                Full Name
              </p>
              <p className="mt-1.5 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                {user?.fullName || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                Email Address
              </p>
              <p className="mt-1.5 break-all text-sm font-medium text-zinc-800 dark:text-zinc-200">
                {user?.email || "Not available"}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Academic Information */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-indigo-50 p-2.5 dark:bg-indigo-500/10">
            <GraduationCap className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          </div>

          <div>
            <h2 className="font-semibold text-zinc-900 dark:text-white">
              Academic Information
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Your faculty and institution details.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {information.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="flex items-start gap-3">
                <div className="rounded-lg bg-zinc-100 p-2 dark:bg-zinc-800">
                  <Icon className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                    {item.label}
                  </p>
                  <p className="mt-1 break-words text-sm font-medium text-zinc-800 dark:text-zinc-200">
                    {item.value || "Not available"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Account Status */}
      <section className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="rounded-xl bg-green-50 p-2.5 dark:bg-green-500/10">
          <ShieldCheck className="h-5 w-5 text-green-600 dark:text-green-400" />
        </div>

        <div>
          <p className="text-sm font-semibold text-zinc-900 dark:text-white">
            CampusHub Account
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            You are viewing your faculty account information.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Profile;
