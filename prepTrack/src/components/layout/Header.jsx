import { Bell, UserCircle, Menu } from "lucide-react";

function Header({ openSidebar }) {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={openSidebar}
          className="md:hidden"
          aria-label="Open navigation"
        >
          <Menu size={24} />
        </button>

        <h2 className="font-semibold text-slate-800">
          Placement Preparation
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <Bell size={20} />
        <UserCircle size={26} />
      </div>
    </header>
  );
}

export default Header;