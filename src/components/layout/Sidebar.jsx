import { NavLink } from "react-router-dom";
import { sidebarRoutes, footerRoutes } from "../../constants/navigation";

function Sidebar() {
  return (
    <aside className="w-[220px] min-h-screen bg-white border-r border-gray-100 flex flex-col px-4 py-6 fixed top-0 left-0 z-40">
      <div className="mb-8">
        <span className="font-bold text-lg text-gray-900 tracking-tight">CampMate</span>
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        {sidebarRoutes.map(({ icon: Icon, label, path }) => (
          <NavLink
            key={label}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all w-full text-left ${
                isActive
                  ? "bg-[#3a7d44]/15 text-[#1e3a1a]"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
              }`
            }
          >
            <Icon size={16} className="text-current" />
            {label}
          </NavLink>
        ))}
      </nav>

      <button className="w-full bg-[#1e3a1a] hover:bg-[#2d5a27] text-white text-sm font-semibold py-3 rounded-xl transition-colors mb-6 mt-6">
        Plan New Trip
      </button>

      <div className="flex flex-col gap-1 border-t border-gray-100 pt-4">
        {footerRoutes.map(({ icon: Icon, label }) => (
          <button
            key={label}
            type="button"
            className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-gray-400 hover:text-gray-700 hover:bg-gray-50 transition-all w-full text-left"
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
