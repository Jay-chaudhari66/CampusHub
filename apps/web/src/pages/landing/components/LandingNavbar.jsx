import { useState } from 'react'
import {
  ArrowRight,
  Menu,
  X,
  Layers3,
  Users,
  Info,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import GlassDock from './GlassDock'

function LandingNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false)

  const dockItems = [
    {
      title: 'Features',
      icon: Layers3,
      href: '#features',
    },
    {
      title: 'Community',
      icon: Users,
      href: '#community',
    },
    {
      title: 'About',
      icon: Info,
      href: '#about',
    },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">

        {/* Desktop Navbar */}
        <nav className="relative flex h-16 items-center justify-between rounded-2xl border border-white/10 bg-zinc-950/70 px-4 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:px-5">

          {/* Logo */}
          <Link
            to="/"
            className="group flex items-center gap-3"
          >
            <div className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/20 transition-transform duration-300 group-hover:scale-105">
              <span className="font-heading text-sm font-bold">
                C
              </span>
            </div>

            <div>
              <div className="font-heading text-sm font-bold tracking-tight text-white">
                CampusHub
              </div>

              <div className="hidden text-[10px] text-zinc-500 sm:block">
                Your campus, connected.
              </div>
            </div>
          </Link>

          {/* Center Glass Dock */}
          <div className="absolute left-1/2 hidden -translate-x-1/2 md:block">
            <GlassDock items={dockItems} />
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2 md:flex">

            <Link
              to="/login"
              className="rounded-xl px-3.5 py-2 text-sm font-semibold text-zinc-300 transition-all duration-300 hover:bg-white/5 hover:text-white"
            >
              Sign in
            </Link>

            <Link
              to="/register"
              className="group flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-100"
            >
              Get started

              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={
              mobileMenuOpen
                ? 'Close menu'
                : 'Open menu'
            }
            onClick={() =>
              setMobileMenuOpen(
                (open) => !open,
              )
            }
            className="grid size-10 place-items-center rounded-xl border border-white/10 text-zinc-300 transition-colors hover:bg-white/10 md:hidden"
          >
            {mobileMenuOpen ? (
              <X size={19} />
            ) : (
              <Menu size={19} />
            )}
          </button>

        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="mt-2 rounded-2xl border border-white/10 bg-zinc-950/90 p-3 shadow-2xl backdrop-blur-2xl md:hidden">

            <div className="space-y-1">

              {dockItems.map((item) => {
                const Icon = item.icon

                return (
                  <a
                    key={item.title}
                    href={item.href}
                    onClick={() =>
                      setMobileMenuOpen(false)
                    }
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <Icon size={18} />
                    {item.title}
                  </a>
                )
              })}

            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">

              <Link
                to="/login"
                onClick={() =>
                  setMobileMenuOpen(false)
                }
                className="flex h-10 items-center justify-center rounded-xl border border-white/10 text-sm font-semibold text-zinc-200 transition-colors hover:bg-white/5"
              >
                Sign in
              </Link>

              <Link
                to="/register"
                onClick={() =>
                  setMobileMenuOpen(false)
                }
                className="flex h-10 items-center justify-center rounded-xl bg-white text-sm font-semibold text-zinc-950"
              >
                Get started
              </Link>

            </div>
          </div>
        )}

      </div>
    </header>
  )
}

export default LandingNavbar