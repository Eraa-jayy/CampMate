import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass, LayoutGrid, BookOpen, ClipboardList, User,
  Settings, HelpCircle, Plus, Bell, Menu, X, Home, LogOut,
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

const glowPulse = {
  animate: {
    boxShadow: [
      "0 0 0 0 rgba(22, 163, 74, 0.4)",
      "0 0 0 8px rgba(22, 163, 74, 0)",
      "0 0 0 0 rgba(22, 163, 74, 0)",
    ],
    transition: { duration: 2, repeat: Infinity, ease: "easeOut" },
  },
};

function SidebarContent({ onNavClick }) {
  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-emerald-950 via-emerald-900 to-green-900 text-white">
      {/* Brand */}
      <div className="relative px-6 py-6 overflow-hidden">
        <div className="absolute -top-6 -right-6 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl" />
        <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-green-500/10 rounded-full blur-xl" />
        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <span className="text-white font-bold text-sm">CM</span>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white">CampMate</h1>
              <p className="text-[10px] text-emerald-300/70 font-medium">Trip Management</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Menu */}
      <div className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="px-3 text-[10px] uppercase tracking-[0.15em] text-emerald-300/50 mb-3 font-semibold">
          Main Menu
        </p>
        {sidebarRoutes.map(({ icon: Icon, label, path }, i) => (
          <motion.div
            key={label}
            custom={i}
            variants={navItemVariants}
            initial="hidden"
            animate="visible"
          >
            <NavLink
              to={path}
              onClick={onNavClick}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative ${
                  isActive
                    ? "bg-white/10 text-white shadow-sm"
                    : "text-emerald-200/70 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="activeTab"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500/20 to-green-500/10 border border-white/10"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span
                    className={`absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-r-full transition-all duration-300 ${
                      isActive ? "bg-emerald-400 shadow-sm shadow-emerald-400/50" : "bg-transparent"
                    }`}
                  />
                  <span className="relative z-10 flex items-center gap-3">
                    <span
                      className={`shrink-0 flex items-center justify-center w-[22px] h-[22px] transition-all duration-200 ${
                        isActive ? "text-emerald-300" : "text-emerald-300/50 group-hover:text-emerald-200"
                      }`}
                    >
                      <Icon size={18} />
                    </span>
                    <span className="relative z-10">{label}</span>
                  </span>
                </>
              )}
            </NavLink>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <div className="px-4 py-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          variants={glowPulse}
          animate="animate"
          className="w-full bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white text-sm font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
        >
          <Plus size={16} className="shrink-0" />
          Plan New Trip
        </motion.button>
      </div>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-white/5 space-y-0.5">
        <p className="px-3 text-[10px] uppercase tracking-[0.15em] text-emerald-300/50 mb-3 font-semibold">
          Account
        </p>
        {footerRoutes.map(({ icon: Icon, label }) => (
          <motion.button
            key={label}
            type="button"
            whileHover={{ x: 4 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-emerald-200/50 hover:text-emerald-200 hover:bg-white/5 transition-all w-full text-left"
          >
            <Icon size={16} className="shrink-0" />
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
  const isSignedIn = !!localStorage.getItem("campmate_token");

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
      <aside className="hidden lg:flex fixed top-0 left-0 z-40 w-[240px] h-screen shadow-xl">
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
              className="fixed top-0 left-0 z-50 w-[280px] h-screen shadow-2xl lg:hidden"
            >
              <button
                onClick={() => setSidebarOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center backdrop-blur-sm transition-colors"
                aria-label="Close menu"
              >
                <X size={16} className="text-white" />
              </button>
              <SidebarContent onNavClick={() => setSidebarOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Top navigation - hidden when signed in */}
      {showTopNav && !isSignedIn && (
        <TopNavBar />
      )}

      {/* Main content */}
      <main className={`lg:ml-[240px] min-h-screen ${showTopNav && !isSignedIn ? "pt-[60px]" : ""} ${className}`}>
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
