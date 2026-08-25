import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'

function LandingCTA() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-zinc-950 px-4 py-24 text-white sm:px-6 lg:px-8 lg:py-32"
    >

      <div className="mx-auto max-w-7xl">

        {/* Main CTA */}
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-600 px-6 py-16 text-center shadow-2xl shadow-indigo-500/10 sm:px-10 sm:py-20 lg:px-16">

          {/* Aurora */}
          <div className="pointer-events-none absolute -left-32 -top-32 size-80 rounded-full bg-white/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-40 -right-20 size-96 rounded-full bg-blue-300/20 blur-3xl" />

          <div className="pointer-events-none absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-300/10 blur-3xl" />

          {/* Content */}
          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">

            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-indigo-50 shadow-lg shadow-black/5 backdrop-blur-xl">
              <Sparkles size={14} />
              Built for the future of campus life
            </div>

            {/* Heading */}
            <h2 className="text-balance font-heading text-3xl font-bold leading-tight tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl">
              Your campus experience,
              <br />
              all in one place.
            </h2>

            {/* Description */}
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-sm leading-7 text-indigo-100 sm:text-base">
              Connect with your campus community,
              discover opportunities, stay organized,
              and make the most of every semester
              with CampusHub.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">

              <Link
                to="/register"
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-indigo-600 shadow-xl shadow-indigo-900/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-50 hover:shadow-2xl sm:w-auto"
              >
                Join CampusHub

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/login"
                className="flex h-12 w-full items-center justify-center rounded-xl border border-white/20 bg-white/10 px-6 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/15 hover:shadow-xl sm:w-auto"
              >
                Sign in
              </Link>

            </div>

            {/* Trust Points */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-indigo-100">

              <span className="flex items-center gap-1.5">
                <ShieldCheck size={14} />
                Secure campus platform
              </span>

              <span className="hidden size-1 rounded-full bg-white/30 sm:block" />

              <span className="flex items-center gap-1.5">
                <Zap size={14} />
                Built for students
              </span>

              <span className="hidden size-1 rounded-full bg-white/30 sm:block" />

              <span className="flex items-center gap-1.5">
                <Sparkles size={14} />
                One connected ecosystem
              </span>

            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default LandingCTA