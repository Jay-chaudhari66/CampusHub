import {
  ArrowRight,
  Play,
  Sparkles,
  CheckCircle2,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import LightLines from './LightLines'
import Dashboard3D from './Dashboard3D'
import TextAnimation from './TextAnimation'
import MorphText from './MorphText'

function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-zinc-950 px-4 pb-16 pt-28 text-white sm:px-6 sm:pt-32 lg:px-8">

      {/* Background */}
      <LightLines
        linesOpacity={0.025}
        lightsOpacity={0.55}
        speedMultiplier={1}
        gradientFrom="#070A18"
        gradientTo="#17102F"
        lightColor="#ffffff"
        lineColor="#A5B4FC"
      />

      {/* Dark Overlay */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-black/45" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">

        {/* Hero Heading */}
        <div className="mx-auto max-w-5xl text-center">

          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-2 text-xs font-semibold text-indigo-200 backdrop-blur-xl">

            <Sparkles size={14} />

            <span>
              The modern campus ecosystem
            </span>

            <span className="size-1.5 rounded-full bg-indigo-300" />

            <span className="text-indigo-200/70">
              Built for students
            </span>

          </div>

          {/* Main Heading */}
          <h1 className="font-heading text-5xl font-bold leading-none tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">

            <TextAnimation delay={0.1}>
              Your campus.
            </TextAnimation>

          </h1>

          {/* Morphing Heading */}
          <div className="mt-1 flex justify-center">

            <MorphText
              words={[
                'CONNECTED.',
                'LEARN.',
                'GROW.',
                'DISCOVER.',
              ]}
              interval={2800}
              fontSize="clamp(3rem, 7vw, 6.5rem)"
            />

          </div>

          {/* Description */}
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
            One platform for academics, events, clubs,
            resources, opportunities, and the people
            who make your campus experience meaningful.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">

            <Link
              to="/register"
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-zinc-950 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-100 sm:w-auto"
            >
              Get started

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <a
              href="#features"
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15 sm:w-auto"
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
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-zinc-300">

            <span className="flex items-center gap-1.5">
              <CheckCircle2
                size={14}
                className="text-emerald-400"
              />
              Built for campus life
            </span>

            <span className="hidden size-1 rounded-full bg-zinc-500 sm:block" />

            <span className="flex items-center gap-1.5">
              <CheckCircle2
                size={14}
                className="text-emerald-400"
              />
              One connected platform
            </span>

            <span className="hidden size-1 rounded-full bg-zinc-500 sm:block" />

            <span className="flex items-center gap-1.5">
              <CheckCircle2
                size={14}
                className="text-emerald-400"
              />
              Free-first ecosystem
            </span>

          </div>

        </div>

        {/* 3D Dashboard */}
        <div className="relative mx-auto mt-12 max-w-6xl sm:mt-16">

          <Dashboard3D />

        </div>

      </div>
    </section>
  )
}

export default HeroSection