import {
  BookOpen,
  CalendarDays,
  Users,
  FolderOpen,
  BriefcaseBusiness,
  ShoppingBag,
  Search,
  ArrowUpRight,
} from 'lucide-react'

const features = [
  {
    title: 'Academics',
    description:
      'Organize courses, notes, resources, assignments, and everything you need to stay on top of your studies.',
    icon: BookOpen,
    color: 'indigo',
    size: 'large',
  },
  {
    title: 'Events',
    description:
      'Discover workshops, hackathons, seminars, cultural events, and campus activities.',
    icon: CalendarDays,
    color: 'violet',
    size: 'small',
  },
  {
    title: 'Clubs & Communities',
    description:
      'Find communities that match your interests and connect with people who share them.',
    icon: Users,
    color: 'blue',
    size: 'small',
  },
  {
    title: 'Resources',
    description:
      'Access academic materials and useful resources shared by your campus community.',
    icon: FolderOpen,
    color: 'emerald',
    size: 'small',
  },
  {
    title: 'Careers',
    description:
      'Discover internships, placements, projects, and career opportunities.',
    icon: BriefcaseBusiness,
    color: 'amber',
    size: 'small',
  },
  {
    title: 'Marketplace',
    description:
      'Buy, sell, exchange, and discover useful items within your campus community.',
    icon: ShoppingBag,
    color: 'rose',
    size: 'large',
  },
]

const iconColors = {
  indigo:
    'border-indigo-400/20 bg-indigo-500/10 text-indigo-300',
  violet:
    'border-violet-400/20 bg-violet-500/10 text-violet-300',
  blue:
    'border-blue-400/20 bg-blue-500/10 text-blue-300',
  emerald:
    'border-emerald-400/20 bg-emerald-500/10 text-emerald-300',
  amber:
    'border-amber-400/20 bg-amber-500/10 text-amber-300',
  rose:
    'border-rose-400/20 bg-rose-500/10 text-rose-300',
}

const glowColors = {
  indigo: 'bg-indigo-500/10',
  violet: 'bg-violet-500/10',
  blue: 'bg-blue-500/10',
  emerald: 'bg-emerald-500/10',
  amber: 'bg-amber-500/10',
  rose: 'bg-rose-500/10',
}

function FeatureGrid() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-zinc-950 px-4 py-24 text-white sm:px-6 lg:px-8 lg:py-32"
    >
      {/* Background Aurora */}
      <div className="pointer-events-none absolute inset-0">

        <div className="absolute left-1/4 top-20 size-72 rounded-full bg-indigo-500/[0.04] blur-[120px]" />

        <div className="absolute right-1/4 top-1/2 size-80 rounded-full bg-violet-500/[0.04] blur-[140px]" />

        <div className="absolute bottom-0 right-0 size-72 rounded-full bg-blue-500/[0.04] blur-[120px]" />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">

          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400 shadow-sm backdrop-blur-xl sm:text-xs">
            One connected ecosystem
          </span>

          <h2 className="mt-5 text-balance font-heading text-3xl font-bold tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl">
            Everything your campus needs.
          </h2>

          <p className="mt-4 max-w-xl text-pretty text-sm leading-6 text-zinc-500 sm:text-base">
            CampusHub brings the most important parts of
            campus life together in one simple, connected
            experience.
          </p>

        </div>

        {/* Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

          {features.map((feature) => {
            const Icon = feature.icon
            const isLarge = feature.size === 'large'

            return (
              <article
                key={feature.title}
                className={[
                  'group relative overflow-hidden rounded-[28px]',
                  'border border-white/[0.08]',
                  'bg-white/[0.035]',
                  'p-6 backdrop-blur-xl',
                  'shadow-xl shadow-black/10',
                  'transition-all duration-500',
                  'hover:-translate-y-1',
                  'hover:border-white/[0.14]',
                  'hover:bg-white/[0.055]',
                  'hover:shadow-2xl hover:shadow-black/30',
                  isLarge
                    ? 'lg:col-span-2 lg:min-h-[290px]'
                    : 'lg:col-span-1 lg:min-h-[290px]',
                ].join(' ')}
              >

                {/* Hover Glow */}
                <div
                  className={`pointer-events-none absolute -right-24 -top-24 size-56 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100 ${glowColors[feature.color]}`}
                />

                {/* Bottom Glow */}
                <div className="pointer-events-none absolute -bottom-24 -left-20 size-48 rounded-full bg-white/[0.02] opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />

                <div className="relative z-10 flex h-full flex-col">

                  {/* Icon */}
                  <div
                    className={`grid size-11 place-items-center rounded-2xl border ${iconColors[feature.color]} shadow-lg`}
                  >
                    <Icon
                      size={20}
                      strokeWidth={1.8}
                    />
                  </div>

                  {/* Content */}
                  <div className="mt-auto pt-14">

                    <div className="flex items-center justify-between gap-3">

                      <h3 className="font-heading text-xl font-bold tracking-tight text-white">
                        {feature.title}
                      </h3>

                      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-500 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100 group-hover:text-white">
                        <ArrowUpRight size={15} />
                      </span>

                    </div>

                    <p className="mt-2 max-w-md text-sm leading-6 text-zinc-500">
                      {feature.description}
                    </p>

                  </div>

                </div>
              </article>
            )
          })}

        </div>

        {/* Community / Discovery Banner */}
        <div
          id="community"
          className="relative mt-4 overflow-hidden rounded-[28px] border border-indigo-500/20 bg-gradient-to-br from-indigo-500/[0.10] via-violet-500/[0.06] to-blue-500/[0.08] p-6 shadow-xl shadow-indigo-500/[0.04] backdrop-blur-xl sm:p-8"
        >

          {/* Banner Glow */}
          <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-indigo-500/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">

            {/* Content */}
            <div className="max-w-xl">

              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-indigo-300 sm:text-xs">
                <Search size={14} />
                Discover your campus
              </div>

              <h3 className="mt-3 text-balance font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Find the people, places, and opportunities that matter.
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-6 text-zinc-500">
                Search across your campus and discover clubs,
                events, resources, projects, and opportunities
                from one place.
              </p>

            </div>

            {/* CTA */}
            <button
              type="button"
              className="group flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-zinc-950 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-100 hover:shadow-xl sm:w-fit"
            >
              Explore CampusHub

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>

          </div>
        </div>

      </div>
    </section>
  )
}

export default FeatureGrid