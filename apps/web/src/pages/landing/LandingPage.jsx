import LandingNavbar from './components/LandingNavbar'
import HeroSection from './components/HeroSection'
import FeatureGrid from './components/FeatureGrid'
import LandingCTA from './components/LandingCTA'
import AnimatedFooter from './components/AnimatedFooter'

function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-white">

      <LandingNavbar />

      <main>
        <HeroSection />

        <FeatureGrid />

        <LandingCTA />
      </main>

      <AnimatedFooter
        headingLines={['CampusHub']}
      />

    </div>
  )
}

export default LandingPage