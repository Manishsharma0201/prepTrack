import { Bell, UserCircle } from "lucide-react";

function Header() {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      <h2 className="font-semibold text-slate-800">
        Placement Preparation
      </h2>

      <div className="flex items-center gap-4">
        <Bell size={20} className="text-slate-600" />
        <UserCircle size={26} className="text-slate-600" />
      </div>
    </header>
  );
}

export default Header;