
import { Menu, CalendarDays, UserRound } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const pageNames = {
  "/": "Dashboard",
  "/dsa": "DSA Tracker",
  "/learning": "Learning Tracker",
  "/applications": "Applications",
  "/goals": "Goals",
  "/settings": "Settings",
};

function Header({ onMenuClick, isSidebarOpen }) {
  const { pathname } = useLocation();

  const user = useSelector((state) => state.profile.user);

  const initials = user.name
    ?.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <header className="sticky top-0 z-30 h-16 bg-surface
      border-b border-line flex items-center justify-between
      px-4 md:px-6 gap-4">

      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg hover:bg-app-bg"
          aria-label="Open navigation"
          aria-controls="app-sidebar"
          aria-expanded={isSidebarOpen}
        >
          <Menu size={22} />
        </button>

        <span className="text-sm font-medium truncate">
          {pageNames[pathname] ?? "PrepTrack"}
        </span>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2
          text-sm text-muted">
          <CalendarDays size={17} />
          {today}
        </div>

        <Link
          to="/settings"
          className="flex items-center gap-3 rounded-lg p-1"
          aria-label="Open profile settings"
        >
          <div className="size-10 rounded-full bg-primary-light
            text-primary flex items-center justify-center
            font-semibold shrink-0">

            {initials || <UserRound size={20} />}
          </div>

          <div className="hidden md:block max-w-36">
            <p className="text-sm font-medium truncate">
              {user.name || "Student"}
            </p>

            <p className="text-xs text-muted truncate">
              {user.targetRole || "Placement aspirant"}
            </p>
          </div>
        </Link>
      </div>
    </header>
  );
}

export default Header;
