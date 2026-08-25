import LandingNavbar from './components/LandingNavbar'
import HeroSection from './components/HeroSection'
import FeatureGrid from './components/FeatureGrid'
import LandingCTA from './components/LandingCTA'

function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-white">
      <LandingNavbar />

      <main>
        <HeroSection />
        <FeatureGrid />
        <LandingCTA />
      </main>

      <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <div className="font-heading text-sm font-bold">
              CampusHub
            </div>

            <p className="mt-1 text-xs text-zinc-400">
              Your campus, connected.
            </p>
          </div>

          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} CampusHub. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage