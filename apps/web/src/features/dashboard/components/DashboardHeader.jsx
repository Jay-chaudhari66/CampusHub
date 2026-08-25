import {
  Bell,
  Search,
  Sparkles,
} from 'lucide-react'

function DashboardHeader() {
  return (
    <header className="mb-7">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

        {/* =========================
            LEFT CONTENT
        ========================== */}
        <div className="min-w-0">

          {/* Status badge */}
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-200/70 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-400">
            <Sparkles
              size={13}
              strokeWidth={2}
            />

            Your campus at a glance
          </div>

          {/* Heading */}
          <h1 className="font-heading text-3xl font-bold tracking-[-0.045em] text-zinc-950 dark:text-white sm:text-4xl lg:text-[42px]">
            Good morning, Jay 👋
          </h1>

          {/* Description */}
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500 dark:text-zinc-400 sm:text-[15px]">
            Stay connected with your campus, keep track of your academics,
            and discover what needs your attention today.
          </p>

        </div>

        {/* =========================
            ACTIONS
        ========================== */}
        <div className="flex items-center gap-2">

          {/* Search */}
          <button
            type="button"
            aria-label="Search campus"
            className="grid size-11 place-items-center rounded-xl border border-zinc-200 bg-white text-zinc-500 shadow-sm transition-all duration-200 hover:-translate-y-px hover:border-zinc-300 hover:text-zinc-950 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            <Search
              size={18}
              strokeWidth={1.8}
            />
          </button>

          {/* Notifications */}
          <button
            type="button"
            aria-label="Notifications"
            className="relative grid size-11 place-items-center rounded-xl border border-zinc-200 bg-white text-zinc-500 shadow-sm transition-all duration-200 hover:-translate-y-px hover:border-zinc-300 hover:text-zinc-950 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            <Bell
              size={18}
              strokeWidth={1.8}
            />

            {/* Notification indicator */}
            <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-indigo-500 ring-2 ring-white dark:ring-zinc-900" />
          </button>

          {/* Explore campus */}
          <button
            type="button"
            className="hidden h-11 items-center gap-2 rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white shadow-lg shadow-zinc-950/10 transition-all duration-200 hover:-translate-y-px hover:bg-zinc-800 hover:shadow-xl dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 sm:flex"
          >
            <Search
              size={16}
              strokeWidth={1.9}
            />

            Explore campus
          </button>

        </div>

      </div>
    </header>
  )
}

export default DashboardHeader