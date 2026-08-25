import {
  ArrowRight,
  Play,
  Sparkles,
  CheckCircle2,
} from 'lucide-react'
import { Link } from 'react-router-dom'

function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-zinc-950 px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8">

      {/* Aurora Background */}
      <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">

        <div className="absolute left-1/2 top-1/4 size-[500px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[120px]" />

        <div className="absolute -left-32 top-1/3 size-[400px] rounded-full bg-violet-500/10 blur-[120px]" />

        <div className="absolute -right-32 bottom-0 size-[400px] rounded-full bg-blue-500/10 blur-[120px]" />

      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">

        {/* Hero Content */}
        <div className="mx-auto max-w-4xl text-center">

          {/* Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-2 text-xs font-semibold text-indigo-300 shadow-lg shadow-indigo-500/5 backdrop-blur-xl">

            <Sparkles size={14} />

            <span>
              The modern campus ecosystem
            </span>

            <span className="ml-1 size-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]" />

            <span className="text-indigo-300/70">
              Built for students
            </span>

          </div>

          {/* Heading */}
          <h1 className="font-heading text-5xl font-bold leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">

            Your campus.

            <br />

            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
              Connected.
            </span>

          </h1>

          {/* Description */}
          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
            One platform for academics, events, clubs,
            resources, opportunities, and the people
            who make your campus experience meaningful.
          </p>

          {/* CTA */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">

            {/* Get Started */}
            <Link
              to="/register"
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-zinc-950 shadow-lg shadow-black/20 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-100 hover:shadow-xl sm:w-auto"
            >
              Get started

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            {/* Explore */}
            <a
              href="#features"
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 text-sm font-semibold text-white shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10 hover:shadow-xl sm:w-auto"
            >
              <Play
                size={15}
                fill="currentColor"
                className="transition-transform duration-300 group-hover:scale-110"
              />

              Explore CampusHub
            </a>

          </div>

          {/* Trust Points */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-zinc-500">

            <span className="flex items-center gap-1.5">
              <CheckCircle2
                size={14}
                className="text-emerald-400"
              />
              Built for campus life
            </span>

            <span className="hidden size-1 rounded-full bg-zinc-700 sm:block" />

            <span className="flex items-center gap-1.5">
              <CheckCircle2
                size={14}
                className="text-emerald-400"
              />
              One connected platform
            </span>

            <span className="hidden size-1 rounded-full bg-zinc-700 sm:block" />

            <span className="flex items-center gap-1.5">
              <CheckCircle2
                size={14}
                className="text-emerald-400"
              />
              Free-first ecosystem
            </span>

          </div>

        </div>

        {/* Product Preview */}
        <div className="mx-auto mt-16 max-w-5xl sm:mt-20">

          <div className="relative rounded-[28px] border border-white/10 bg-white/[0.03] p-2 shadow-2xl shadow-indigo-500/10 backdrop-blur-xl">

            <div className="overflow-hidden rounded-[22px] border border-white/10 bg-zinc-950">

              {/* Browser Bar */}
              <div className="flex h-10 items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-4">

                <span className="size-2.5 rounded-full bg-red-400/80" />
                <span className="size-2.5 rounded-full bg-amber-400/80" />
                <span className="size-2.5 rounded-full bg-emerald-400/80" />

                <div className="mx-auto hidden h-5 w-64 rounded-md bg-white/5 sm:block" />

              </div>

              {/* Dashboard Preview */}
              <div className="grid min-h-[280px] grid-cols-12 gap-2 p-3 sm:min-h-[360px] sm:gap-3 sm:p-5">

                {/* Sidebar */}
                <div className="col-span-2 hidden rounded-xl bg-white/[0.03] p-3 sm:block">

                  <div className="mb-5 h-5 w-20 rounded-md bg-indigo-500/20" />

                  <div className="space-y-2">

                    <div className="h-7 rounded-lg bg-indigo-500/10" />

                    <div className="h-7 rounded-lg bg-white/5" />

                    <div className="h-7 rounded-lg bg-white/5" />

                    <div className="h-7 rounded-lg bg-white/5" />

                  </div>

                </div>

                {/* Main Preview */}
                <div className="col-span-12 space-y-2 sm:col-span-10 sm:space-y-3">

                  <div className="h-12 rounded-xl bg-white/[0.04]" />

                  <div className="grid grid-cols-3 gap-2 sm:gap-3">

                    <div className="col-span-2 h-32 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 sm:h-44" />

                    <div className="space-y-2 sm:space-y-3">

                      <div className="h-[62px] rounded-xl bg-white/[0.04] sm:h-[85px]" />

                      <div className="h-[62px] rounded-xl bg-white/[0.04] sm:h-[85px]" />

                    </div>

                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:gap-3">

                    <div className="h-24 rounded-xl bg-white/[0.04] sm:h-28" />

                    <div className="h-24 rounded-xl bg-white/[0.04] sm:h-28" />

                  </div>

                </div>

              </div>

            </div>

            {/* Glow */}
            <div className="pointer-events-none absolute -bottom-20 left-1/2 -z-10 h-40 w-2/3 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />

          </div>

        </div>

      </div>
    </section>
  )
}

export default HeroSection