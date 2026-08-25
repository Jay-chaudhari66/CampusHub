import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  Sparkles,
  Users,
} from 'lucide-react'

function WelcomeCard() {
  return (
    <section className="group relative min-h-[330px] overflow-hidden rounded-[30px] border border-indigo-400/20 bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 p-6 text-white shadow-2xl shadow-indigo-500/10 sm:p-8">

      {/* =========================
          BACKGROUND EFFECTS
      ========================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute -right-28 -top-28 size-80 rounded-full bg-white/10 blur-3xl transition-transform duration-700 group-hover:scale-110" />

        <div className="absolute -bottom-36 -left-24 size-72 rounded-full bg-violet-300/20 blur-3xl" />

        <div className="absolute right-1/4 top-1/2 size-40 rounded-full bg-indigo-300/10 blur-3xl" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_35%)]" />

      </div>

      {/* =========================
          CONTENT
      ========================== */}

      <div className="relative z-10 flex h-full min-h-[282px] flex-col justify-between">

        {/* =========================
            TOP
        ========================== */}

        <div>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-100 backdrop-blur-md">

            <Sparkles
              size={13}
              strokeWidth={2}
            />

            Student overview

          </div>

          <h2 className="mt-5 max-w-xl font-heading text-3xl font-bold leading-[1.05] tracking-[-0.045em] sm:text-[40px]">

            Everything happening
            <br className="hidden sm:block" />

            around your campus.

          </h2>

          <p className="mt-4 max-w-lg text-sm leading-6 text-indigo-100 sm:text-[15px]">

            Stay updated with events, announcements, clubs,
            resources, and opportunities from your campus community.

          </p>

        </div>

        {/* =========================
            BOTTOM
        ========================== */}

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          {/* Stats */}

          <div className="flex flex-wrap gap-2">

            {/* Events */}

            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-xs font-medium backdrop-blur-md">

              <CalendarDays
                size={14}
                strokeWidth={1.8}
              />

              <span>
                12 events
              </span>

            </div>

            {/* Clubs */}

            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-xs font-medium backdrop-blur-md">

              <Users
                size={14}
                strokeWidth={1.8}
              />

              <span>
                24 clubs
              </span>

            </div>

            {/* Notifications */}

            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-xs font-medium backdrop-blur-md">

              <Bell
                size={14}
                strokeWidth={1.8}
              />

              <span>
                5 updates
              </span>

            </div>

          </div>

          {/* Explore */}

          <button
            type="button"
            aria-label="Explore campus"
            className="group/button flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-indigo-600 shadow-xl shadow-black/10 transition-all duration-200 hover:scale-105 hover:shadow-2xl"
          >

            <ArrowUpRight
              size={20}
              strokeWidth={2}
              className="transition-transform duration-200 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
            />

          </button>

        </div>

      </div>

    </section>
  )
}

export default WelcomeCard