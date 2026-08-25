import { ArrowUpRight, Megaphone } from 'lucide-react'

const announcements = [
  {
    title: 'Semester registration opens Monday',
    category: 'Academic',
    time: '2h ago',
  },
  {
    title: 'Campus library hours extended',
    category: 'Campus',
    time: '5h ago',
  },
  {
    title: 'Placement preparation workshop',
    category: 'Career',
    time: 'Yesterday',
  },
]

function Announcements() {
  return (
    <section className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.1em] text-zinc-400">
            Stay informed
          </span>

          <h2 className="mt-1 font-heading text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Announcements
          </h2>
        </div>

        <div className="grid size-9 place-items-center rounded-xl bg-indigo-500/10 text-indigo-500">
          <Megaphone size={17} />
        </div>
      </div>

      <div className="mt-5 space-y-2">
        {announcements.map((announcement) => (
          <button
            key={announcement.title}
            type="button"
            className="group flex w-full items-center gap-3 rounded-2xl p-3 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/60"
          >
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-medium text-zinc-800 dark:text-zinc-200">
                {announcement.title}
              </h3>

              <div className="mt-1 flex gap-2 text-[11px] text-zinc-400">
                <span>{announcement.category}</span>
                <span>•</span>
                <span>{announcement.time}</span>
              </div>
            </div>

            <ArrowUpRight
              size={16}
              className="shrink-0 text-zinc-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-zinc-600"
            />
          </button>
        ))}
      </div>
    </section>
  )
}

export default Announcements