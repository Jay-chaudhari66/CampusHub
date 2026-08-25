import DashboardHeader from '../../features/dashboard/components/DashboardHeader'
import WelcomeCard from '../../features/dashboard/components/WelcomeCard'
import QuickStats from '../../features/dashboard/components/QuickStats'
import UpcomingEvents from '../../features/dashboard/components/UpcomingEvents'
import Announcements from '../../features/dashboard/components/Announcements'
import ResourcesCard from '../../features/dashboard/components/ResourcesCard'
import QuickActions from '../../features/dashboard/components/QuickActions'

import useDashboardEvents from '../../features/dashboard/hooks/useDashboardEvents'

function StudentDashboard() {
  const {
    events,
    loading: eventsLoading,
    error: eventsError,
    reloadEvents,
  } = useDashboardEvents()

  return (
    <div className="mx-auto w-full max-w-7xl">

      {/* =========================
          DASHBOARD HEADER
      ========================== */}

      <DashboardHeader />

      {/* =========================
          MAIN DASHBOARD
      ========================== */}

      <div className="space-y-5">

        {/* =========================
            HERO + QUICK STATS
        ========================== */}

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.6fr_1fr]">

          <WelcomeCard
            events={events}
            loading={eventsLoading}
          />

          <QuickStats
            events={events}
            loading={eventsLoading}
          />

        </div>

        {/* =========================
            EVENTS + ANNOUNCEMENTS
        ========================== */}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

          <UpcomingEvents
            events={events}
            loading={eventsLoading}
            error={eventsError}
            onRetry={reloadEvents}
          />

          <Announcements />

        </div>

        {/* =========================
            RESOURCES + QUICK ACTIONS
        ========================== */}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

          <ResourcesCard />

          <QuickActions />

        </div>

      </div>

    </div>
  )
}

export default StudentDashboard