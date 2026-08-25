import {
  CalendarPlus,
  Upload,
  UsersRound,
  Briefcase,
} from 'lucide-react'

const actions = [
  {
    label: 'Create event',
    icon: CalendarPlus,
  },
  {
    label: 'Upload resource',
    icon: Upload,
  },
  {
    label: 'Find a club',
    icon: UsersRound,
  },
  {
    label: 'Explore careers',
    icon: Briefcase,
  },
]

function QuickActions() {
  return (
    <section>
      <div className="mb-3">
        <span className="text-xs font-semibold uppercase tracking-[0.1em] text-zinc-400">
          Quick actions
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {actions.map((action) => {
          const Icon = action.icon

          return (
            <button
              key={action.label}
              type="button"
              className="group flex items-center gap-2.5 rounded-2xl border border-zinc-200 bg-white px-3 py-3 text-left text-xs font-semibold text-zinc-600 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-600 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-500/30 dark:hover:text-indigo-400"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-zinc-100 text-zinc-500 transition-colors group-hover:bg-indigo-500/10 group-hover:text-indigo-500 dark:bg-zinc-800">
                <Icon size={16} />
              </span>

              <span className="truncate">
                {action.label}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default QuickActions