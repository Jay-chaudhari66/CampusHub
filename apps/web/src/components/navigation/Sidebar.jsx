
import {
  LayoutDashboard,
  BookOpen,
  CalendarDays,
  Users,
  Bell,
  Settings,
  LogOut,
  GraduationCap,
  ClipboardList,
  ClipboardCheck,
  MessageSquare,
} from "lucide-react";

import { useAuth } from "../../store/AuthContext";
import NavItem from "./NavItem";

function Sidebar({ isOpen, onClose }) {
  const {
    user,
    logout,
    unreadNotificationCount,
  } = useAuth();

  const userRole = user?.role;

  function getPortalName() {
    switch (userRole) {
      case "student":
        return "Student Portal";

      case "faculty":
        return "Faculty Portal";

      case "super_admin":
        return "Admin Portal";

      default:
        return "Campus Portal";
    }
  }

  function getNavLinks() {
    switch (userRole) {
      case "student":
        return [
          {
            section: "Overview",
            links: [
              {
                to: "/student/dashboard",
                icon: LayoutDashboard,
                label: "Dashboard",
                end: true,
              },
              {
                to: "/notifications",
                icon: Bell,
                label: "Notifications",
                badge: unreadNotificationCount,
              },
            ],
          },
          {
            section: "Academics",
            links: [
              {
                to: "/academics",
                icon: BookOpen,
                label: "Courses",
              },
              {
                to: "/student/assignments",
                icon: ClipboardCheck,
                label: "Assignments",
              },
              {
                to: "/student/results",
                icon: ClipboardList,
                label: "Results",
              },
              {
                to: "/events",
                icon: CalendarDays,
                label: "Events",
              },
              {
                to: "/classmates",
                icon: Users,
                label: "Classmates",
              },
              {
                to: "/clubs",
                icon: Users,
                label: "Clubs",
              },
            ],
          },
        ];

      case "faculty":
        return [
          {
            section: "Overview",
            links: [
              {
                to: "/faculty/dashboard",
                icon: LayoutDashboard,
                label: "Dashboard",
                end: true,
              },
              {
                to: "/messages",
                icon: MessageSquare,
                label: "Messages",
              },
            ],
          },
          {
            section: "Teaching",
            links: [
              {
                to: "/faculty/courses",
                icon: BookOpen,
                label: "My Courses",
              },
              {
                to: "/faculty/assignments",
                icon: ClipboardCheck,
                label: "Assignments",
              },
              {
                to: "/faculty/grading",
                icon: ClipboardList,
                label: "Grading",
              },
              {
                to: "/students",
                icon: Users,
                label: "Students",
              },
            ],
          },
        ];

      case "super_admin":
        return [
          {
            section: "System",
            links: [
              {
                to: "/admin/dashboard",
                icon: LayoutDashboard,
                label: "Overview",
                end: true,
              },
              {
                to: "/admin/courses",
                icon: BookOpen,
                label: "Courses",
              },
              {
                to: "/admin/users",
                icon: Users,
                label: "User Management",
              },
            ],
          },
        ];

      default:
        return [];
    }
  }

  const navSections = getNavLinks();

  const profilePath =
    userRole === "student"
      ? "/student/profile"
      : "/profile";

  async function handleLogout() {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  return (
    <>
      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col",
          "border-r border-zinc-200/80 bg-white/80 p-3",
          "backdrop-blur-2xl",
          "dark:border-zinc-800/80 dark:bg-zinc-950/80",
          "transition-transform duration-300",
          "lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        {/* BRAND */}
        <div className="flex items-center gap-3 px-2 py-3 pb-6">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/20">
            <GraduationCap
              size={21}
              strokeWidth={2.2}
            />
          </div>

          <div className="min-w-0">
            <div className="font-heading text-base font-bold tracking-tight text-zinc-950 dark:text-white">
              CampusHub
            </div>

            <div className="text-[11px] text-zinc-400">
              {getPortalName()}
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 space-y-5 overflow-y-auto pr-1">
          {navSections.map((section, index) => (
            <div key={index}>
              <span className="mb-2 block px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-400">
                {section.section}
              </span>

              {section.links.map((link, linkIndex) => (
                <NavItem
                  key={linkIndex}
                  to={link.to}
                  icon={link.icon}
                  label={link.label}
                  end={link.end}
                  badge={link.badge}
                />
              ))}
            </div>
          ))}
        </nav>

        {/* BOTTOM */}
        <div className="border-t border-zinc-200 pt-3 dark:border-zinc-800">
          <NavItem
            to={profilePath}
            icon={Settings}
            label="Profile"
          />

          <button
            type="button"
            onClick={handleLogout}
            className="flex min-h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium text-zinc-500 transition-colors hover:bg-red-500/10 hover:text-red-500"
          >
            <LogOut
              size={18}
              strokeWidth={1.8}
            />

            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* MOBILE OVERLAY */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
        />
      )}
    </>
  );
}

export default Sidebar;
