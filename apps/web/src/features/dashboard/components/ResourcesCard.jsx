import {
  ArrowUpRight,
  FileText,
  Video,
  Presentation,
} from 'lucide-react'

const resources = [
  {
    icon: FileText,
    label: 'Notes',
    value: '68',
  },
  {
    icon: Video,
    label: 'Videos',
    value: '34',
  },
  {
    icon: Presentation,
    label: 'Presentations',
    value: '26',
  },
]

function ResourcesCard() {
  return (
    <section className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.1em] text-zinc-400">
            Academic hub
          </span>

          <h2 className="mt-1 font-heading text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Resources
          </h2>
        </div>

        <button
          type="button"
          aria-label="View resources"
          className="grid size-9 place-items-center rounded-xl border border-zinc-200 text-zinc-500 transition-colors hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-white"
        >
          <ArrowUpRight size={17} />
        </button>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {resources.map((resource) => {
          const Icon = resource.icon

          return (
            <button
              key={resource.label}
              type="button"
              className="rounded-2xl border border-zinc-100 bg-zinc-50 p-3 text-left transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50 dark:border-zinc-800 dark:bg-zinc-800/50 dark:hover:border-indigo-500/30 dark:hover:bg-indigo-500/10"
            >
              <Icon
                size={18}
                className="text-indigo-500"
              />

              <div className="mt-4">
                <div className="font-heading text-lg font-bold text-zinc-950 dark:text-white">
                  {resource.value}
                </div>

                <div className="mt-0.5 text-[10px] font-medium text-zinc-400">
                  {resource.label}
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default ResourcesCard