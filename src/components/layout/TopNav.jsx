import { NavLink } from "react-router-dom";
import { topNavRoutes } from "../../constants/navigation";

function TopNav() {
  return (
    <nav className="fixed top-0 left-[220px] right-0 z-30 bg-white border-b border-gray-100 px-8 py-3.5 flex items-center">
      <div className="flex items-center gap-7 text-sm font-medium">
        {topNavRoutes.map(({ label, path }) => (
          <NavLink
            key={label}
            to={path}
            className={({ isActive }) =>
              `pb-0.5 transition-colors ${
                isActive
                  ? "text-gray-900 border-b-2 border-gray-900"
                  : "text-gray-400 hover:text-gray-700"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>
      <div className="ml-auto flex items-center gap-2">
        <button className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
          <span className="sr-only">Notifications</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        </button>
        <button className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 transition-colors">
          <span className="sr-only">User menu</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </button>
      </div>
    </nav>
  );
}

export default TopNav;
