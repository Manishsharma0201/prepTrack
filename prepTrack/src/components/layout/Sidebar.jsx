import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Code2,
  BookOpen,
  BriefcaseBusiness,
  Target,
  Settings,
  X,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "DSA Tracker", path: "/dsa", icon: Code2 },
  { name: "Learning", path: "/learning", icon: BookOpen },
  { name: "Applications", path: "/applications", icon: BriefcaseBusiness },
  { name: "Goals", path: "/goals", icon: Target },
  { name: "Settings", path: "/settings", icon: Settings },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <div
        className={`
    fixed inset-0 bg-black/40 z-40 lg:hidden
    transition-opacity duration-300 ease-in-out
    ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
  `}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        id="app-sidebar"
        className={`
    fixed inset-y-0 left-0 z-50 w-64
    bg-surface border-r border-line
    flex flex-col
    transition-transform duration-300 ease-in-out
    lg:translate-x-0 lg:visible
    ${
      isOpen
        ? "max-lg:visible max-lg:translate-x-0"
        : "max-lg:invisible max-lg:-translate-x-full"
    }
  `}
      >
        {/* Branding */}
        <div className="h-20 px-5 flex items-center gap-3">
          <div className="bg-primary text-white dark:text-slate-950 p-2.5 rounded-xl">
            <Target size={24} />
          </div>

          <div className="flex-1">
            <h1 className="text-xl font-bold tracking-tight">PrepTrack</h1>

            <p className="text-xs text-muted">Placement preparation</p>
          </div>

          <button
            onClick={onClose}
            className="lg:hidden text-muted p-1"
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="flex-1 overflow-y-auto px-3 py-5"
        >
          <p
            className="px-3 mb-3 text-xs font-semibold
            tracking-wider uppercase text-muted"
          >
            Workspace
          </p>

          <div className="space-y-1">
            {navigation.map(({ name, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                onClick={onClose}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-3
                  rounded-lg text-sm font-medium
                  transition-colors
                  ${
                    isActive
                      ? "bg-primary-light text-primary"
                      : "text-muted hover:bg-app-bg hover:text-heading"
                  }
                `}
              >
                <Icon size={20} strokeWidth={1.8} />
                {name}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="border-t border-line p-5">
          <p className="text-sm font-medium">PrepTrack v1.0</p>
          <p className="text-xs text-muted mt-1">Prepare. Track. Achieve.</p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
