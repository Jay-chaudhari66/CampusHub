import {

  ArrowUpRight,

  Bell,

  BookOpen,

  CalendarDays,

  CheckCircle2,

  ChevronRight,

  ClipboardList,

  GraduationCap,

  MessageSquare,

  RefreshCw,

  Sparkles,

  Users,

} from 'lucide-react'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

import { useAuth } from '../../store/AuthContext'
import {
  getFacultyCourses,
  getFacultyStudents,
} from '../../services/courseService'



const EASE = [0.22, 1, 0.36, 1]



const container = {

  hidden: {},

  show: {

    transition: {

      staggerChildren: 0.08,

    },

  },

}



const item = {

  hidden: {

    opacity: 0,

    y: 24,

  },

  show: {

    opacity: 1,

    y: 0,

    transition: {

      duration: 0.65,

      ease: EASE,

    },

  },

}



function FacultyDashboard() {

  const {
    user,
    notifications,
    accessToken,
    refreshSession,
  } = useAuth()

  const [dashboardData, setDashboardData] = useState({
    students: [],
    courses: [],
  })
  const [isLoading, setIsLoading] = useState(true)
  const [dashboardError, setDashboardError] = useState('')

  const loadDashboardData = async () => {
    setIsLoading(true)
    setDashboardError('')

    try {
      const [students, courses] = await Promise.all([
        getFacultyStudents({ accessToken, refreshSession }),
        getFacultyCourses({ accessToken, refreshSession }),
      ])

      setDashboardData({
        students: Array.isArray(students) ? students : [],
        courses: Array.isArray(courses) ? courses : [],
      })
    } catch (error) {
      setDashboardError(
        error.message || 'Unable to load dashboard information.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadDashboardData()
  }, [accessToken, refreshSession])



  const facultyName =

    user?.fullName || 'Faculty'



  const academic =

    user?.academic || {}



  const unreadNotifications =

    notifications?.filter(

      (notification) =>

        !notification.isRead,

    ).length || 0



  const events = [

    {

      title: 'CampusHub Orientation',

      date: '19 Sep',

      time: '10:00 AM',

      location: 'Main Auditorium',

    },

    {

      title: 'Tech Innovation Meetup',

      date: '22 Sep',

      time: '2:00 PM',

      location: 'Seminar Hall',

    },

    {

      title: 'Student Community Event',

      date: '25 Sep',

      time: '11:00 AM',

      location: 'Campus Ground',

    },

  ]



  const stats = [

    {

      label: 'Students',

      value: isLoading ? '…' : dashboardData.students.length,

      icon: Users,

      description: 'Students under your courses',

      className:

        'text-indigo-400 bg-indigo-500/10',

    },

    {

      label: 'My Courses',

      value: isLoading ? '…' : dashboardData.courses.length,

      icon: BookOpen,

      description: 'Courses assigned to you',

      className:

        'text-violet-400 bg-violet-500/10',

    },

    {

      label: 'Campus Events',

      value: events.length,

      icon: CalendarDays,

      description: 'Upcoming campus events',

      className:

        'text-emerald-400 bg-emerald-500/10',

    },

    {

      label: 'Notifications',

      value: unreadNotifications,

      icon: Bell,

      description: 'Unread notifications',

      className:

        'text-pink-400 bg-pink-500/10',

    },

  ]



  const actions = [

    {

      title: 'My Courses',

      description: 'Manage your courses',

      icon: BookOpen,

      href: '/faculty/courses',

      className: 'text-indigo-400',

    },

    {

      title: 'Students',

      description: 'View your students',

      icon: Users,

      href: '/students',

      className: 'text-violet-400',

    },

    {

      title: 'Grading',

      description: 'Review student grades',

      icon: ClipboardList,

      href: '/faculty/grading',

      className: 'text-pink-400',

    },

    {

      title: 'Messages',

      description: 'Connect with students',

      icon: MessageSquare,

      href: '/messages',

      className: 'text-emerald-400',

    },

  ]



  return (

    <motion.div

      variants={container}

      initial="hidden"

      animate="show"

      className="

        relative

        min-h-screen

        overflow-hidden

        pb-12

        text-zinc-950

        dark:text-white

      "

    >

      {/* BACKGROUND */}



      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="

          absolute

          -left-32

          -top-32

          size-96

          rounded-full

          bg-indigo-500/10

          blur-[120px]

        " />



        <div className="

          absolute

          right-0

          top-40

          size-80

          rounded-full

          bg-violet-500/10

          blur-[120px]

        " />



        <div className="

          absolute

          bottom-0

          left-1/3

          size-96

          rounded-full

          bg-blue-500/5

          blur-[140px]

        " />

      </div>



      <div className="relative z-10">



        {/* HEADER */}



        <motion.div

          variants={item}

          className="mb-7"

        >

          <div className="

            mb-4

            flex

            items-center

            gap-2

            text-xs

            font-semibold

            uppercase

            tracking-[0.18em]

            text-indigo-400

          ">

            <Sparkles size={14} />



            <span>Faculty Dashboard</span>



            <span className="

              size-1

              rounded-full

              bg-indigo-400

            " />



            <span className="text-zinc-500">

              CampusHub

            </span>

          </div>



          <div className="

            flex

            flex-col

            justify-between

            gap-5

            lg:flex-row

            lg:items-end

          ">

            <div>

              <h1 className="

                font-heading

                text-4xl

                font-bold

                tracking-[-0.045em]

                sm:text-5xl

              ">

                Good morning,{' '}



                <span className="

                  bg-gradient-to-r

                  from-indigo-400

                  via-violet-400

                  to-blue-400

                  bg-clip-text

                  text-transparent

                ">

                  {facultyName.split(' ')[0]}

                </span>

                .

              </h1>



              <p className="

                mt-3

                max-w-xl

                text-sm

                leading-6

                text-zinc-500

                dark:text-zinc-400

              ">

                Everything you need to manage

                your academic activities and stay

                connected with your campus.

              </p>

            </div>



            <div className="

              flex

              items-center

              gap-2

              rounded-full

              border

              border-emerald-500/20

              bg-emerald-500/5

              px-3.5

              py-2

              text-xs

              font-medium

              text-emerald-400

              backdrop-blur-xl

            ">

              <span className="relative flex size-2">

                <span className="

                  absolute

                  inline-flex

                  size-full

                  animate-ping

                  rounded-full

                  bg-emerald-400

                  opacity-40

                " />



                <span className="

                  relative

                  inline-flex

                  size-2

                  rounded-full

                  bg-emerald-400

                " />

              </span>



              Faculty account active

            </div>

            <button
              type="button"
              onClick={loadDashboardData}
              disabled={isLoading}
              className="
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-full
                border
                border-zinc-200
                bg-white
                px-4
                py-2
                text-xs
                font-semibold
                text-zinc-600
                transition
                hover:border-indigo-500/30
                hover:text-indigo-500
                disabled:cursor-not-allowed
                disabled:opacity-50
                dark:border-white/10
                dark:bg-white/[0.035]
                dark:text-zinc-300
              "
            >
              <RefreshCw
                size={14}
                className={isLoading ? 'animate-spin' : ''}
              />
              {isLoading ? 'Refreshing' : 'Refresh'}
            </button>

          </div>

        </motion.div>

        {dashboardError && (
          <div
            role="alert"
            className="
              mb-4
              flex
              flex-col
              gap-3
              rounded-2xl
              border
              border-rose-500/20
              bg-rose-500/5
              p-4
              text-sm
              text-rose-500
              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >
            <p>{dashboardError}</p>
            <button
              type="button"
              onClick={loadDashboardData}
              disabled={isLoading}
              className="font-semibold underline underline-offset-4"
            >
              Try again
            </button>
          </div>
        )}

        {/* HERO */}



        <motion.div

          variants={item}

          className="

            grid

            gap-4

            xl:grid-cols-[1.45fr_0.55fr]

          "

        >

          {/* PROFILE */}



          <div className="

            group

            relative

            overflow-hidden

            rounded-[28px]

            border

            border-zinc-200

            bg-white

            p-6

            shadow-sm

            dark:border-white/10

            dark:bg-white/[0.035]

            dark:shadow-2xl

            dark:shadow-black/20

          ">

            <div className="

              pointer-events-none

              absolute

              -right-28

              -top-28

              size-80

              rounded-full

              bg-indigo-500/15

              blur-[90px]

              transition-all

              duration-700

              group-hover:bg-indigo-500/20

            " />



            <div className="

              pointer-events-none

              absolute

              -bottom-32

              left-1/3

              size-72

              rounded-full

              bg-violet-500/10

              blur-[90px]

            " />



            <div className="relative">



              <div className="

                flex

                flex-col

                justify-between

                gap-6

                sm:flex-row

              ">

                <div className="

                  flex

                  items-center

                  gap-4

                ">

                  <div className="relative">

                    <div className="

                      grid

                      size-16

                      place-items-center

                      overflow-hidden

                      rounded-2xl

                      border

                      border-white/10

                      bg-gradient-to-br

                      from-indigo-500

                      to-violet-600

                      text-xl

                      font-bold

                      text-white

                      shadow-xl

                      shadow-indigo-500/20

                    ">

                      {user?.avatar ? (

                        <img

                          src={user.avatar}

                          alt={facultyName}

                          className="

                            size-full

                            object-cover

                          "

                        />

                      ) : (

                        facultyName

                          .charAt(0)

                          .toUpperCase()

                      )}

                    </div>



                    <span className="

                      absolute

                      -bottom-1

                      -right-1

                      grid

                      size-5

                      place-items-center

                      rounded-full

                      border-2

                      border-white

                      bg-emerald-500

                      dark:border-zinc-950

                    ">

                      <CheckCircle2

                        size={11}

                        className="text-white"

                      />

                    </span>

                  </div>



                  <div>

                    <p className="

                      text-[10px]

                      font-semibold

                      uppercase

                      tracking-[0.18em]

                      text-zinc-500

                    ">

                      Faculty Profile

                    </p>



                    <h2 className="

                      mt-1

                      text-xl

                      font-bold

                    ">

                      {facultyName}

                    </h2>



                    <p className="

                      mt-1

                      text-xs

                      text-zinc-500

                      dark:text-zinc-400

                    ">

                      {academic.department ||

                        'Information Communication Technology'}

                    </p>

                  </div>

                </div>



                <div className="

                  flex

                  h-fit

                  items-center

                  gap-2

                  rounded-full

                  border

                  border-indigo-400/20

                  bg-indigo-500/10

                  px-3

                  py-1.5

                  text-xs

                  font-semibold

                  text-indigo-400

                ">

                  <GraduationCap size={14} />

                  Faculty

                </div>

              </div>



              <div className="

                mt-7

                grid

                gap-3

                sm:grid-cols-3

              ">

                <div className="

                  rounded-2xl

                  border

                  border-zinc-200

                  bg-zinc-50/70

                  p-4

                  dark:border-white/[0.07]

                  dark:bg-white/[0.025]

                ">

                  <p className="

                    text-[10px]

                    font-semibold

                    uppercase

                    tracking-wider

                    text-zinc-500

                  ">

                    University

                  </p>



                  <p className="

                    mt-2

                    text-sm

                    font-semibold

                    leading-5

                  ">

                    {academic.university ||

                      'Veer Narmada South Gujarat University'}

                  </p>

                </div>



                <div className="

                  rounded-2xl

                  border

                  border-zinc-200

                  bg-zinc-50/70

                  p-4

                  dark:border-white/[0.07]

                  dark:bg-white/[0.025]

                ">

                  <p className="

                    text-[10px]

                    font-semibold

                    uppercase

                    tracking-wider

                    text-zinc-500

                  ">

                    College

                  </p>



                  <p className="

                    mt-2

                    text-sm

                    font-semibold

                    leading-5

                  ">

                    {academic.college ||

                      'J.P. Dawar Institute of Information and Technology'}

                  </p>

                </div>



                <div className="

                  rounded-2xl

                  border

                  border-zinc-200

                  bg-zinc-50/70

                  p-4

                  dark:border-white/[0.07]

                  dark:bg-white/[0.025]

                ">

                  <p className="

                    text-[10px]

                    font-semibold

                    uppercase

                    tracking-wider

                    text-zinc-500

                  ">

                    Department

                  </p>



                  <p className="

                    mt-2

                    text-sm

                    font-semibold

                    leading-5

                  ">

                    {academic.department ||

                      'Information Communication Technology'}

                  </p>

                </div>

              </div>

            </div>

          </div>



          {/* STATUS */}



          <div className="

            relative

            overflow-hidden

            rounded-[28px]

            border

            border-zinc-200

            bg-zinc-950

            p-6

            text-white

            dark:border-white/10

          ">

            <div className="

              absolute

              -right-16

              -top-16

              size-48

              rounded-full

              bg-indigo-500/20

              blur-[70px]

            " />



            <div className="

              relative

              flex

              h-full

              flex-col

              justify-between

            ">

              <div>

                <div className="

                  mb-5

                  flex

                  size-11

                  items-center

                  justify-center

                  rounded-2xl

                  bg-white/10

                ">

                  <Sparkles

                    size={20}

                    className="text-indigo-300"

                  />

                </div>



                <p className="

                  text-[10px]

                  font-semibold

                  uppercase

                  tracking-[0.18em]

                  text-zinc-500

                ">

                  Today

                </p>



                <h2 className="

                  mt-2

                  text-2xl

                  font-bold

                  tracking-tight

                ">

                  Stay connected.

                </h2>



                <p className="

                  mt-2

                  text-xs

                  leading-5

                  text-zinc-400

                ">

                  Manage your courses, students

                  and academic activities from

                  one place.

                </p>

              </div>



              <a

                href="/events"

                className="

                  mt-8

                  flex

                  items-center

                  justify-between

                  rounded-2xl

                  border

                  border-white/10

                  bg-white/5

                  px-4

                  py-3

                  text-xs

                  font-semibold

                  transition-all

                  hover:bg-white/10

                "

              >

                <span>Explore campus</span>



                <ArrowUpRight size={15} />

              </a>

            </div>

          </div>

        </motion.div>



        {/* STATS */}



        <motion.div

          variants={item}

          className="

            mt-4

            grid

            grid-cols-2

            gap-4

            xl:grid-cols-4

          "

        >

          {stats.map((stat) => {

            const Icon = stat.icon



            return (

              <div

                key={stat.label}

                className="

                  group

                  relative

                  overflow-hidden

                  rounded-[24px]

                  border

                  border-zinc-200

                  bg-white

                  p-5

                  transition-all

                  duration-300

                  hover:-translate-y-1

                  hover:shadow-xl

                  dark:border-white/10

                  dark:bg-white/[0.035]

                  dark:hover:bg-white/[0.05]

                "

              >

                <div

                  className={`

                    mb-5

                    grid

                    size-10

                    place-items-center

                    rounded-xl

                    ${stat.className}

                  `}

                >

                  <Icon size={18} />

                </div>



                <p className="

                  text-3xl

                  font-bold

                  tracking-tight

                ">

                  {stat.value}

                </p>



                <p className="

                  mt-1

                  text-sm

                  font-semibold

                ">

                  {stat.label}

                </p>



                <p className="

                  mt-1

                  text-[11px]

                  text-zinc-500

                ">

                  {stat.description}

                </p>

              </div>

            )

          })}

        </motion.div>



        {/* EVENTS + ACTIVITY */}



        <div className="

          mt-4

          grid

          gap-4

          xl:grid-cols-[1.5fr_0.8fr]

        ">

          {/* EVENTS */}



          <motion.section

            variants={item}

            className="

              overflow-hidden

              rounded-[28px]

              border

              border-zinc-200

              bg-white

              dark:border-white/10

              dark:bg-white/[0.035]

            "

          >

            <div className="

              flex

              items-center

              justify-between

              border-b

              border-zinc-200

              px-5

              py-5

              dark:border-white/[0.07]

            ">

              <div>

                <p className="

                  text-[10px]

                  font-semibold

                  uppercase

                  tracking-[0.18em]

                  text-indigo-400

                ">

                  Campus

                </p>



                <h2 className="

                  mt-1

                  text-lg

                  font-bold

                ">

                  Upcoming Events

                </h2>

              </div>



              <a

                href="/events"

                className="

                  flex

                  items-center

                  gap-1.5

                  text-xs

                  font-semibold

                  text-indigo-400

                  transition-colors

                  hover:text-indigo-300

                "

              >

                View all

                <ArrowUpRight size={14} />

              </a>

            </div>



            <div className="

              divide-y

              divide-zinc-200

              dark:divide-white/[0.07]

            ">

              {events.map((event) => (

                <div

                  key={event.title}

                  className="

                    group

                    flex

                    items-center

                    gap-4

                    p-4

                    transition-all

                    hover:bg-zinc-50

                    dark:hover:bg-white/[0.025]

                  "

                >

                  <div className="

                    grid

                    size-14

                    shrink-0

                    place-items-center

                    rounded-2xl

                    border

                    border-indigo-500/10

                    bg-indigo-500/5

                    text-center

                  ">

                    <span className="

                      text-xs

                      font-bold

                      text-indigo-400

                    ">

                      {event.date}

                    </span>

                  </div>



                  <div className="

                    min-w-0

                    flex-1

                  ">

                    <h3 className="

                      truncate

                      text-sm

                      font-semibold

                    ">

                      {event.title}

                    </h3>



                    <div className="

                      mt-1

                      flex

                      flex-wrap

                      gap-x-4

                      gap-y-1

                      text-xs

                      text-zinc-500

                    ">

                      <span>

                        {event.time}

                      </span>



                      <span>

                        {event.location}

                      </span>

                    </div>

                  </div>



                  <ChevronRight

                    size={16}

                    className="

                      shrink-0

                      text-zinc-500

                      transition-transform

                      duration-300

                      group-hover:translate-x-1

                      group-hover:text-indigo-400

                    "

                  />

                </div>

              ))}

            </div>

          </motion.section>



          {/* ACTIVITY */}



          <motion.section

            variants={item}

            className="

              rounded-[28px]

              border

              border-zinc-200

              bg-white

              p-5

              dark:border-white/10

              dark:bg-white/[0.035]

            "

          >

            <div className="mb-5">

              <p className="

                text-[10px]

                font-semibold

                uppercase

                tracking-[0.18em]

                text-violet-400

              ">

                Overview

              </p>



              <h2 className="

                mt-1

                text-lg

                font-bold

              ">

                Faculty Activity

              </h2>

            </div>



            <div className="space-y-2">

              {[

                {

                  title: 'Grading',

                  description:

                    'Manage student grades',

                  icon: ClipboardList,

                  color:

                    'text-pink-400',

                  bg:

                    'bg-pink-500/10',

                  href: '/faculty/grading',

                },

                {

                  title: 'Students',

                  description:

                    'View your students',

                  icon: Users,

                  color:

                    'text-violet-400',

                  bg:

                    'bg-violet-500/10',

                  href: '/students',

                },

                {

                  title: 'Messages',

                  description:

                    'Connect with students',

                  icon: MessageSquare,

                  color:

                    'text-emerald-400',

                  bg:

                    'bg-emerald-500/10',

                  href: '/messages',

                },

              ].map((activity) => {

                const Icon =

                  activity.icon



                return (

                  <a

                    key={activity.title}

                    href={activity.href}

                    className="

                      group

                      flex

                      items-center

                      gap-3

                      rounded-2xl

                      border

                      border-zinc-200

                      p-3

                      transition-all

                      hover:-translate-y-0.5

                      hover:bg-zinc-50

                      dark:border-white/[0.07]

                      dark:hover:bg-white/[0.025]

                    "

                  >

                    <div

                      className={`

                        grid

                        size-10

                        shrink-0

                        place-items-center

                        rounded-xl

                        ${activity.bg}

                        ${activity.color}

                      `}

                    >

                      <Icon size={17} />

                    </div>



                    <div className="

                      min-w-0

                      flex-1

                    ">

                      <p className="

                        text-sm

                        font-semibold

                      ">

                        {activity.title}

                      </p>



                      <p className="

                        mt-0.5

                        text-[11px]

                        text-zinc-500

                      ">

                        {activity.description}

                      </p>

                    </div>



                    <ChevronRight

                      size={15}

                      className="

                        text-zinc-500

                        transition-transform

                        group-hover:translate-x-1

                      "

                    />

                  </a>

                )

              })}

            </div>

          </motion.section>

        </div>



        {/* NOTIFICATIONS + ACTIONS */}



        <div className="

          mt-4

          grid

          gap-4

          lg:grid-cols-[1.15fr_1fr]

        ">

          {/* NOTIFICATIONS */}



          <motion.section

            variants={item}

            className="

              rounded-[28px]

              border

              border-zinc-200

              bg-white

              p-5

              dark:border-white/10

              dark:bg-white/[0.035]

            "

          >

            <div className="

              mb-5

              flex

              items-center

              justify-between

            ">

              <div>

                <p className="

                  text-[10px]

                  font-semibold

                  uppercase

                  tracking-[0.18em]

                  text-indigo-400

                ">

                  Updates

                </p>



                <h2 className="

                  mt-1

                  text-lg

                  font-bold

                ">

                  Latest Notifications

                </h2>

              </div>



              <div className="

                grid

                size-9

                place-items-center

                rounded-xl

                bg-indigo-500/10

                text-indigo-400

              ">

                <Bell size={17} />

              </div>

            </div>



            {notifications?.length > 0 ? (

              <div className="space-y-2">

                {notifications

                  .slice(0, 4)

                  .map(

                    (

                      notification,

                    ) => (

                      <div

                        key={

                          notification._id

                        }

                        className="

                          flex

                          items-center

                          gap-3

                          rounded-2xl

                          border

                          border-zinc-200

                          p-3

                          dark:border-white/[0.07]

                        "

                      >

                        <span

                          className={`

                            size-2

                            shrink-0

                            rounded-full

                            ${

                              notification.isRead

                                ? 'bg-zinc-600'

                                : 'bg-indigo-400 shadow-lg shadow-indigo-500/30'

                            }

                          `}

                        />



                        <p className="

                          line-clamp-1

                          flex-1

                          text-sm

                          text-zinc-600

                          dark:text-zinc-300

                        ">

                          {notification.title ||

                            notification.message ||

                            'New CampusHub notification'}

                        </p>



                        {!notification.isRead && (

                          <span className="

                            rounded-full

                            bg-indigo-500/10

                            px-2

                            py-1

                            text-[9px]

                            font-bold

                            tracking-wider

                            text-indigo-400

                          ">

                            NEW

                          </span>

                        )}

                      </div>

                    ),

                  )}

              </div>

            ) : (

              <div className="

                rounded-2xl

                border

                border-dashed

                border-zinc-300

                p-7

                text-center

                dark:border-white/10

              ">

                <Bell

                  size={24}

                  className="

                    mx-auto

                    text-zinc-500

                  "

                />



                <p className="

                  mt-3

                  text-sm

                  font-medium

                ">

                  No new notifications

                </p>



                <p className="

                  mt-1

                  text-xs

                  text-zinc-500

                ">

                  You're all caught up.

                </p>

              </div>

            )}

          </motion.section>



          {/* QUICK ACTIONS */}



          <motion.section

            variants={item}

            className="

              rounded-[28px]

              border

              border-zinc-200

              bg-white

              p-5

              dark:border-white/10

              dark:bg-white/[0.035]

            "

          >

            <div className="mb-5">

              <p className="

                text-[10px]

                font-semibold

                uppercase

                tracking-[0.18em]

                text-violet-400

              ">

                Shortcuts

              </p>



              <h2 className="

                mt-1

                text-lg

                font-bold

              ">

                Quick Actions

              </h2>

            </div>



            <div className="

              grid

              grid-cols-2

              gap-3

            ">

              {actions.map(

                (action) => {

                  const Icon =

                    action.icon



                  return (

                    <a

                      key={action.title}

                      href={action.href}

                      className="

                        group

                        relative

                        overflow-hidden

                        rounded-2xl

                        border

                        border-zinc-200

                        p-4

                        transition-all

                        duration-300

                        hover:-translate-y-1

                        hover:border-indigo-500/20

                        hover:bg-indigo-500/[0.03]

                        dark:border-white/[0.07]

                        dark:hover:bg-white/[0.025]

                      "

                    >

                      <Icon

                        size={19}

                        className={

                          action.className

                        }

                      />



                      <p className="

                        mt-3

                        text-sm

                        font-semibold

                      ">

                        {action.title}

                      </p>



                      <p className="

                        mt-1

                        text-[10px]

                        text-zinc-500

                      ">

                        {action.description}

                      </p>



                      <ArrowUpRight

                        size={14}

                        className="

                          absolute

                          right-3

                          top-3

                          text-zinc-600

                          opacity-0

                          transition-all

                          duration-300

                          group-hover:-translate-y-0.5

                          group-hover:translate-x-0.5

                          group-hover:opacity-100

                        "

                      />

                    </a>

                  )

                },

              )}

            </div>

          </motion.section>

        </div>



        {/* CTA */}



        <motion.div

          variants={item}

          className="

            relative

            mt-4

            overflow-hidden

            rounded-[28px]

            border

            border-indigo-500/20

            bg-zinc-950

            p-6

            text-white

          "

        >

          <div className="

            absolute

            -right-20

            -top-24

            size-72

            rounded-full

            bg-indigo-500/20

            blur-[90px]

          " />



          <div className="

            absolute

            -bottom-24

            left-1/3

            size-64

            rounded-full

            bg-violet-500/10

            blur-[90px]

          " />



          <div className="

            relative

            flex

            flex-col

            justify-between

            gap-6

            sm:flex-row

            sm:items-center

          ">

            <div>

              <div className="

                flex

                items-center

                gap-2

                text-xs

                font-semibold

                uppercase

                tracking-[0.18em]

                text-indigo-300

              ">

                <Sparkles size={14} />



                CampusHub

              </div>



              <h2 className="

                mt-2

                text-2xl

                font-bold

                tracking-tight

              ">

                Keep your campus connected.

              </h2>



              <p className="

                mt-2

                max-w-xl

                text-sm

                leading-6

                text-zinc-400

              ">

                Manage your academic activities

                and stay connected with your

                campus community from one place.

              </p>

            </div>



            <a

              href="/events"

              className="

                inline-flex

                shrink-0

                items-center

                justify-center

                gap-2

                rounded-xl

                bg-white

                px-5

                py-3

                text-sm

                font-semibold

                text-zinc-950

                transition-all

                duration-300

                hover:-translate-y-0.5

                hover:bg-zinc-100

              "

            >

              View Events

              <ArrowUpRight size={16} />

            </a>

          </div>

        </motion.div>

      </div>

    </motion.div>

  )

}



export default FacultyDashboard