import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass, LayoutGrid, BookOpen, ClipboardList, User,
  Settings, HelpCircle, Plus, Bell, Menu, X, Home,
} from "lucide-react";
import { sidebarRoutes, footerRoutes } from "../../constants/navigation";

const sidebarVariants = {
  open: { x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
  closed: { x: "-100%", transition: { type: "spring", stiffness: 300, damping: 30 } },
};

const navItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1, x: 0,
    transition: { delay: 0.1 + i * 0.05, duration: 0.3 },
  }),
};

function SidebarContent({ onNavClick }) {
  const location = useLocation();
  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-5 border-b border-gray-100">
        <h1 className="text-xl font-bold tracking-tight text-gray-900">CampMate</h1>
        <p className="text-xs text-gray-400 mt-0.5">Trip Management System</p>
      </div>

      <div className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <p className="px-3 text-[11px] uppercase tracking-wider text-gray-400 mb-2 font-semibold">
          Main Menu
        </p>
        {sidebarRoutes.map(({ icon: Icon, label, path }, i) => (
          <motion.div
            key={label}
            custom={i}
            variants={navItemVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.03, x: 4 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <NavLink
              to={path}
              onClick={onNavClick}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all relative ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`
              }
            >
              <span
                className={`absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-full transition-all ${
                  location.pathname === path ? "bg-emerald-600" : "bg-transparent"
                }`}
              />
              <Icon size={18} className="shrink-0" />
              <span>{label}</span>
            </NavLink>
          </motion.div>
        ))}
      </div>

      <div className="px-4 py-3">
        <button className="w-full bg-primary hover:bg-primary-dark text-white text-sm font-semibold py-3 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2">
          <Plus size={16} /> Plan New Trip
        </button>
      </div>

      <div className="px-3 py-4 border-t border-gray-100 space-y-1">
        <p className="px-3 text-[11px] uppercase tracking-wider text-gray-400 mb-2 font-semibold">
          Settings
        </p>
        {footerRoutes.map(({ icon: Icon, label }) => (
          <motion.button
            key={label}
            type="button"
            whileHover={{ scale: 1.03, x: 4 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-400 hover:text-gray-700 hover:bg-gray-50 transition-all w-full text-left"
          >
            <Icon size={16} />
            {label}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export default function AppLayout({
  children,
  showTopNav = false,
  className = "",
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface font-sans text-gray-900">
      {/* Mobile menu button */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-4 left-4 z-50 lg:hidden w-10 h-10 rounded-xl bg-white shadow-md flex items-center justify-center"
        aria-label="Open menu"
      >
        <Menu size={20} className="text-gray-700" />
      </button>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed top-0 left-0 z-40 w-[240px] h-screen bg-white border-r border-gray-100 shadow-sm">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            />
            <motion.aside
              variants={sidebarVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 left-0 z-50 w-[280px] h-screen bg-white shadow-xl lg:hidden"
            >
              <button
                onClick={() => setSidebarOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                aria-label="Close menu"
              >
                <X size={16} className="text-gray-600" />
              </button>
              <SidebarContent onNavClick={() => setSidebarOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Top navigation */}
      {showTopNav && (
        <TopNavBar />
      )}

      {/* Main content */}
      <main className={`lg:ml-[240px] min-h-screen ${showTopNav ? "pt-[60px]" : ""} ${className}`}>
        {children}
      </main>
    </div>
  );
}

function TopNavBar() {
  const location = useLocation();
  const topLinks = [
    { label: "Home", path: "/" },
    { label: "Discover", path: "/discover" },
    { label: "Trips", path: "/trips" },
    { label: "Feed", path: "/community" },
    { label: "Checklist", path: "/checklists" },
  ];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 lg:left-[240px] z-30
        bg-gradient-to-r from-emerald-700 via-green-600 to-teal-600
        shadow-lg border-b border-white/10
        px-6 py-3 flex items-center h-[60px]"
    >
      <div className="flex items-center gap-6 text-sm font-medium overflow-x-auto">
        {topLinks.map(({ label, path }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 + i * 0.08 }}
          >
            <NavLink
              to={path}
              className={({ isActive }) =>
                `relative pb-1 transition-all duration-300 whitespace-nowrap ${
                  isActive ? "text-white" : "text-green-100 hover:text-white"
                }`
              }
            >
              {label}
              <span
                className={`absolute left-0 -bottom-1 h-[2px] bg-white rounded-full transition-all duration-300 ${
                  location.pathname === path ? "w-full" : "w-0"
                }`}
              />
            </NavLink>
          </motion.div>
        ))}
      </div>

      <div className="ml-auto flex items-center gap-2 flex-shrink-0">
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.2)" }}
          whileTap={{ scale: 0.9 }}
          className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white"
          aria-label="Notifications"
        >
          <Bell size={17} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 10 }}
          whileTap={{ scale: 0.9 }}
          className="w-9 h-9 rounded-full bg-white text-emerald-700 flex items-center justify-center shadow"
          aria-label="User menu"
        >
          <User size={17} />
        </motion.button>
      </div>
    </motion.nav>
  );
}
