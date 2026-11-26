
import { useCallback, useEffect, useState } from "react";
import {
  Send,
  RefreshCw,
  MessageSquare,
  Users,
  Clock,
  Bell,
  X,
} from "lucide-react";
import { motion } from "framer-motion";

import { useAuth } from "../../store/AuthContext";
import {
  getFacultyMessages,
  createFacultyMessage,
} from "../../services/facultyMessageService";

const emptyForm = {
  title: "",
  message: "",
};

function formatDate(date) {
  if (!date) return "Recently";

  return new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function Messages() {
  const { accessToken, refreshSession } = useAuth();

  const [messages, setMessages] = useState([]);
  const [form, setForm] = useState(emptyForm);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [sending, setSending] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadMessages = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const data = await getFacultyMessages({
          accessToken,
          refreshSession,
        });

        setMessages(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || "Unable to load messages.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [accessToken, refreshSession],
  );

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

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

    const title = form.title.trim();
    const message = form.message.trim();

    if (title.length < 3) {
      setError("Title must contain at least 3 characters.");
      return;
    }

    if (message.length < 3) {
      setError("Message must contain at least 3 characters.");
      return;
    }

    try {
      setSending(true);

      const newMessage = await createFacultyMessage(
        { title, message },
        {
          accessToken,
          refreshSession,
        },
      );

      if (newMessage) {
        setMessages((previous) => [
          newMessage,
          ...previous,
        ]);
      } else {
        await loadMessages(true);
      }

      setForm(emptyForm);
      setSuccess("Message sent successfully to your students.");
    } catch (err) {
      setError(err.message || "Unable to send message.");
    } finally {
      setSending(false);
    }
  };

  const totalRecipients = messages.reduce(
    (total, item) => total + (item.recipientCount || 0),
    0,
  );

  return (
    <div className="min-h-screen space-y-7 pb-10">

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            Faculty Portal
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Messages
          </h1>

          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Send important announcements and updates to your students.
          </p>
        </div>

        <button
          onClick={() => loadMessages(true)}
          disabled={refreshing}
          className="flex items-center justify-center gap-2 rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-50 dark:border-white/10 dark:text-zinc-200 dark:hover:bg-white/10"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Success Message */}
      {success && (
        <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-500/20 dark:bg-green-500/10 dark:text-green-300">
          <span>{success}</span>

          <button onClick={() => setSuccess("")}>
            <X size={16} />
          </button>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
          <span>{error}</span>

          <button onClick={() => setError("")}>
            <X size={16} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          icon={MessageSquare}
          label="Total Messages"
          value={messages.length}
        />

        <StatCard
          icon={Users}
          label="Total Recipients"
          value={totalRecipients}
        />

        <StatCard
          icon={Bell}
          label="Notification Type"
          value="Announcement"
          small
        />
      </div>

      {/* Create Message */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900 sm:p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
            <Send size={21} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
              Create New Message
            </h2>

            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Your message will be delivered to students in your assigned courses.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Message Title *
            </label>

            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              minLength={3}
              maxLength={150}
              placeholder="Enter message title"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
            />

            <p className="mt-1 text-right text-xs text-zinc-400">
              {form.title.length}/150
            </p>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Message Content *
            </label>

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              minLength={3}
              maxLength={1000}
              rows={5}
              placeholder="Write your announcement or message here..."
              className="w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
            />

            <p className="mt-1 text-right text-xs text-zinc-400">
              {form.message.length}/1000
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-xl bg-indigo-50 p-4 dark:bg-indigo-500/10 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Users
                size={19}
                className="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400"
              />

              <div>
                <p className="text-sm font-semibold text-indigo-900 dark:text-indigo-300">
                  Faculty Course Students
                </p>

                <p className="mt-1 text-xs text-indigo-700 dark:text-indigo-400">
                  All students belonging to your assigned courses will receive this notification.
                </p>
              </div>
            </div>

            <span className="w-fit rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:bg-white/10 dark:text-indigo-300">
              Announcement
            </span>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={sending}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              <Send size={16} />

              {sending ? "Sending Message..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>

      {/* Sent Messages */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900 sm:p-6">

        <div className="mb-5">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
            Sent Messages
          </h2>

          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            View announcements you have sent to your students.
          </p>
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
        ) : messages.length === 0 ? (
          <div className="py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              <MessageSquare size={25} />
            </div>

            <h3 className="mt-4 font-semibold text-zinc-900 dark:text-white">
              No messages yet
            </h3>

            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              Your sent messages will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {messages.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                className="rounded-xl border border-zinc-200 p-4 transition hover:border-indigo-200 dark:border-white/10 dark:hover:border-indigo-500/30"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-zinc-900 dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                      {item.message}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="flex items-center gap-1.5">
                        <Clock size={14} />
                        {formatDate(item.createdAt)}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <Users size={14} />
                        {item.recipientCount || 0} recipients
                      </span>
                    </div>
                  </div>

                  <span className="w-fit shrink-0 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-500/10 dark:text-green-400">
                    Sent
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, small = false }) {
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

      <p
        className={`mt-3 font-bold text-zinc-900 dark:text-white ${
          small ? "text-lg" : "text-3xl"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

export default Messages;
