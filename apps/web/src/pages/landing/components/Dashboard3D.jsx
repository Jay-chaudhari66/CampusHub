import { motion } from 'framer-motion'
import {
  Bell,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  Home,
  Users,
} from 'lucide-react'

function Dashboard3D() {
  return (
    <div className="relative mx-auto w-full max-w-5xl [perspective:1800px]">

      {/* Ambient Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/30 blur-[100px]" />

      {/* Floating Dashboard */}
      <motion.div
        initial={{
          opacity: 0,
          y: 50,
          rotateX: 10,
          rotateY: -4,
        }}
        animate={{
          opacity: 1,
          y: [0, -8, 0],
          rotateX: [8, 10, 8],
          rotateY: [-3, -4, -3],
        }}
        transition={{
          opacity: {
            duration: 0.8,
          },
          y: {
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          },
          rotateX: {
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          },
          rotateY: {
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
        whileHover={{
          rotateX: 4,
          rotateY: -2,
          scale: 1.015,
        }}
        style={{
          transformStyle: 'preserve-3d',
        }}
        className="relative"
      >

        {/* Back Depth Layer */}
        <div
          className="absolute inset-0 translate-y-5 translate-x-5 rounded-[30px] border border-indigo-300/10 bg-indigo-950/40"
          style={{
            transform: 'translateZ(-35px)',
          }}
        />

        {/* Main Outer Frame */}
        <div
          className="relative rounded-[30px] border border-white/20 bg-white/[0.08] p-2 shadow-2xl shadow-black/40 backdrop-blur-2xl"
          style={{
            transformStyle: 'preserve-3d',
          }}
        >

          {/* Browser Window */}
          <div className="overflow-hidden rounded-[23px] border border-white/10 bg-zinc-950/95">

            {/* Browser Header */}
            <div className="flex h-12 items-center border-b border-white/10 bg-white/[0.035] px-5">

              <div className="flex items-center gap-2">
                <span className="size-3 rounded-full bg-red-400/80" />
                <span className="size-3 rounded-full bg-yellow-400/80" />
                <span className="size-3 rounded-full bg-green-400/80" />
              </div>

              <div className="mx-auto hidden h-6 w-72 rounded-lg border border-white/5 bg-white/[0.04] sm:block" />

              <div className="size-6 rounded-full bg-white/5" />

            </div>

            {/* Dashboard */}
            <div className="grid min-h-[300px] grid-cols-12 gap-3 p-4 sm:min-h-[420px] sm:gap-4 sm:p-5">

              {/* Sidebar */}
              <aside className="col-span-3 hidden rounded-2xl border border-white/5 bg-white/[0.025] p-4 sm:block">

                {/* Logo */}
                <div className="mb-7 flex items-center gap-2">
                  <div className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500">
                    <span className="text-[10px] font-bold text-white">
                      C
                    </span>
                  </div>

                  <span className="text-xs font-semibold text-white">
                    CampusHub
                  </span>
                </div>

                {/* Navigation */}
                <div className="space-y-2">

                  <div className="flex h-9 items-center gap-2 rounded-lg bg-indigo-500/15 px-3">
                    <Home size={13} className="text-indigo-300" />
                    <span className="text-[10px] font-medium text-indigo-200">
                      Dashboard
                    </span>
                  </div>

                  <div className="flex h-9 items-center gap-2 rounded-lg px-3">
                    <GraduationCap size={13} className="text-zinc-500" />
                    <span className="text-[10px] text-zinc-500">
                      Academics
                    </span>
                  </div>

                  <div className="flex h-9 items-center gap-2 rounded-lg px-3">
                    <CalendarDays size={13} className="text-zinc-500" />
                    <span className="text-[10px] text-zinc-500">
                      Events
                    </span>
                  </div>

                  <div className="flex h-9 items-center gap-2 rounded-lg px-3">
                    <Users size={13} className="text-zinc-500" />
                    <span className="text-[10px] text-zinc-500">
                      Classmates
                    </span>
                  </div>

                </div>

                {/* Bottom Profile */}
                <div className="mt-16 border-t border-white/5 pt-4">

                  <div className="flex items-center gap-2">

                    <div className="size-7 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500" />

                    <div>
                      <div className="h-2 w-16 rounded-full bg-white/10" />
                      <div className="mt-1.5 h-1.5 w-11 rounded-full bg-white/5" />
                    </div>

                  </div>

                </div>

              </aside>

              {/* Main Content */}
              <main className="col-span-12 space-y-3 sm:col-span-9 sm:space-y-4">

                {/* Top Bar */}
                <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.025] p-3 sm:p-4">

                  <div>
                    <div className="h-3 w-28 rounded-full bg-white/15 sm:w-36" />
                    <div className="mt-2 h-2 w-20 rounded-full bg-white/5 sm:w-28" />
                  </div>

                  <div className="flex items-center gap-2">

                    <div className="grid size-8 place-items-center rounded-lg bg-white/5">
                      <Bell size={13} className="text-zinc-500" />
                    </div>

                    <div className="size-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500" />

                  </div>

                </div>

                {/* Welcome Card */}
                <div className="relative overflow-hidden rounded-2xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/90 via-violet-500/80 to-blue-500/80 p-5 sm:p-6">

                  {/* Decorative Glow */}
                  <div className="absolute -right-16 -top-20 size-48 rounded-full bg-white/15 blur-3xl" />

                  <div className="relative">

                    <div className="mb-3 flex items-center gap-2">

                      <span className="rounded-full bg-white/15 px-2 py-1 text-[9px] font-medium text-white/90">
                        STUDENT
                      </span>

                    </div>

                    <div className="h-4 w-48 rounded-full bg-white/30 sm:w-64" />

                    <div className="mt-3 h-2.5 w-64 rounded-full bg-white/15 sm:w-80" />

                  </div>

                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3">

                  <div className="rounded-2xl border border-white/5 bg-white/[0.025] p-4">

                    <div className="mb-3 flex items-center justify-between">
                      <div className="size-7 rounded-lg bg-indigo-500/10" />
                      <span className="text-[9px] text-zinc-600">
                        +12%
                      </span>
                    </div>

                    <div className="h-3 w-12 rounded-full bg-white/15" />

                    <div className="mt-2 h-2 w-20 rounded-full bg-white/5" />

                  </div>

                  <div className="rounded-2xl border border-white/5 bg-white/[0.025] p-4">

                    <div className="mb-3 flex items-center justify-between">
                      <div className="size-7 rounded-lg bg-violet-500/10" />
                      <span className="text-[9px] text-zinc-600">
                        5
                      </span>
                    </div>

                    <div className="h-3 w-12 rounded-full bg-white/15" />

                    <div className="mt-2 h-2 w-20 rounded-full bg-white/5" />

                  </div>

                  <div className="rounded-2xl border border-white/5 bg-white/[0.025] p-4">

                    <div className="mb-3 flex items-center justify-between">
                      <div className="size-7 rounded-lg bg-blue-500/10" />
                      <CheckCircle2
                        size={13}
                        className="text-emerald-400/70"
                      />
                    </div>

                    <div className="h-3 w-12 rounded-full bg-white/15" />

                    <div className="mt-2 h-2 w-20 rounded-full bg-white/5" />

                  </div>

                </div>

                {/* Bottom Content */}
                <div className="grid grid-cols-5 gap-3">

                  {/* Chart */}
                  <div className="col-span-3 rounded-2xl border border-white/5 bg-white/[0.025] p-4">

                    <div className="flex items-center justify-between">

                      <div>
                        <div className="h-3 w-20 rounded-full bg-white/15" />
                        <div className="mt-2 h-2 w-28 rounded-full bg-white/5" />
                      </div>

                      <div className="h-6 w-14 rounded-lg bg-white/5" />

                    </div>

                    <div className="mt-5 flex h-20 items-end gap-2">

                      <div className="h-[35%] flex-1 rounded-t-md bg-indigo-500/30" />
                      <div className="h-[55%] flex-1 rounded-t-md bg-indigo-500/40" />
                      <div className="h-[45%] flex-1 rounded-t-md bg-indigo-500/30" />
                      <div className="h-[70%] flex-1 rounded-t-md bg-violet-500/50" />
                      <div className="h-[60%] flex-1 rounded-t-md bg-indigo-500/40" />
                      <div className="h-[85%] flex-1 rounded-t-md bg-violet-500/60" />
                      <div className="h-[75%] flex-1 rounded-t-md bg-blue-500/50" />

                    </div>

                  </div>

                  {/* Upcoming */}
                  <div className="col-span-2 rounded-2xl border border-white/5 bg-white/[0.025] p-4">

                    <div className="h-3 w-20 rounded-full bg-white/15" />

                    <div className="mt-4 space-y-3">

                      <div className="flex items-center gap-2">

                        <div className="size-7 rounded-lg bg-indigo-500/10" />

                        <div className="flex-1">
                          <div className="h-2 w-full rounded-full bg-white/10" />
                          <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-white/5" />
                        </div>

                      </div>

                      <div className="flex items-center gap-2">

                        <div className="size-7 rounded-lg bg-violet-500/10" />

                        <div className="flex-1">
                          <div className="h-2 w-full rounded-full bg-white/10" />
                          <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-white/5" />
                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              </main>

            </div>

          </div>
        </div>

        {/* Front Bottom Glow */}
        <div
          className="pointer-events-none absolute -bottom-10 left-1/2 h-20 w-[70%] -translate-x-1/2 rounded-full bg-indigo-500/30 blur-3xl"
          style={{
            transform: 'translateX(-50%) translateZ(20px)',
          }}
        />

      </motion.div>

      {/* Floating Decorative Elements */}

      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -left-2 top-1/4 hidden rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-xl sm:block"
        style={{
          transform: 'translateZ(80px)',
        }}
      >
        <GraduationCap
          size={18}
          className="text-indigo-300"
        />
      </motion.div>

      <motion.div
        animate={{
          y: [0, 12, 0],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -right-2 bottom-1/4 hidden rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-xl sm:block"
        style={{
          transform: 'translateZ(80px)',
        }}
      >
        <CalendarDays
          size={18}
          className="text-violet-300"
        />
      </motion.div>

    </div>
  )
}

export default Dashboard3D