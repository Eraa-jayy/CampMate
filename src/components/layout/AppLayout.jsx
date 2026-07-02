import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass, LayoutGrid, BookOpen, ClipboardList, User,
  Settings, HelpCircle, Plus, Bell, Menu, X, Home, LogOut,
} from "lucide-react";
import { sidebarRoutes, footerRoutes } from "../../constants/navigation";

const sidebarVariants = {
  open: { x: 0, transition: { type: "spring", stiffness: 400, damping: 40 } },
  closed: { x: "-100%", transition: { type: "spring", stiffness: 400, damping: 40 } },
};

const navItemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  }),
};

const subtleGlowPulse = {
  animate: {
    boxShadow: [
      "0 0 0 0 rgba(16, 185, 129, 0.2)",
      "0 0 0 8px rgba(16, 185, 129, 0)",
      "0 0 0 0 rgba(16, 185, 129, 0)",
    ],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
  },
};

function SidebarContent({ onNavClick }) {
  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-emerald-50/60 via-emerald-50/20 to-white text-emerald-950 border-r border-emerald-100/80 relative overflow-hidden">
      {/* Decorative organic green blur spots */}
      <div className="absolute -top-12 -left-12 w-40 h-40 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 -right-12 w-32 h-32 bg-teal-200/20 rounded-full blur-2xl pointer-events-none" />
      
      <div className="flex flex-col h-full overflow-hidden relative z-10">
        
        {/* Brand Header */}
        <div className="relative px-7 pt-7 pb-5 shrink-0">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center shadow-md shadow-emerald-600/20 ring-1 ring-emerald-500/20">
              <span className="text-white font-bold text-sm tracking-wide">CM</span>
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-emerald-950">CampMate</h1>
              <p className="text-[11px] text-emerald-700/60 font-semibold tracking-wide">Trip Management Panel</p>
            </div>
          </div>
        </div>

        {/* Separator */}
        <div className="mx-6 h-px bg-emerald-100/60 shrink-0" />

        {/* Main Menu */}
        <div className="flex-1 px-4 py-6 space-y-1 overflow-y-auto overflow-x-hidden scrollbar-none">
          <p className="px-3 text-[10px] uppercase tracking-[0.15em] text-emerald-800/40 mb-3 font-bold">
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
                  `group relative flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-emerald-900 font-bold"
                      : "text-emerald-900/70 hover:text-emerald-950"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {/* Blended Green Active Tab background */}
                    {isActive && (
                      <motion.span
                        layoutId="activeTab"
                        className="absolute inset-0 rounded-xl bg-emerald-100/60 border border-emerald-200/50 shadow-sm shadow-emerald-700/5"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}

                    {/* Interactive Soft Green Hover effect */}
                    <span className="absolute inset-0 rounded-xl bg-emerald-50/0 group-hover:bg-emerald-50/50 transition-colors duration-200" />

                    {/* Left structural accent indicator */}
                    <span
                      className={`absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full transition-all duration-200 ${
                        isActive ? "bg-emerald-600" : "bg-transparent group-hover:bg-emerald-300"
                      }`}
                    />

                    {/* Icon + Label Content wrapper */}
                    <span className="relative z-10 flex items-center gap-3 w-full">
                      <span
                        className={`shrink-0 flex items-center justify-center transition-colors duration-200 ${
                          isActive ? "text-emerald-700" : "text-emerald-600/50 group-hover:text-emerald-700"
                        }`}
                      >
                        <Icon size={18} strokeWidth={isActive ? 2.4 : 2.2} />
                      </span>
                      <span className="relative z-10">{label}</span>
                    </span>
                  </>
                )}
              </NavLink>
            </motion.div>
          ))}
        </div>

        {/* Separator */}
        <div className="mx-6 h-px bg-emerald-100/60 shrink-0" />

        {/* Action Button (Deep Forest Green) */}
        <div className="px-5 py-4 shrink-0">
          <motion.button
            whileHover={{ y: -1, boxShadow: "0 10px 20px -5px rgba(6,78,59,0.15)" }}
            whileTap={{ scale: 0.98 }}
            variants={subtleGlowPulse}
            animate="animate"
            className="group relative w-full overflow-hidden rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-sm font-semibold py-3 transition-all duration-300 shadow-md flex items-center justify-center gap-2"
          >
            <Plus size={16} className="shrink-0 transition-transform duration-300 group-hover:rotate-90 text-emerald-300" />
            <span>Plan New Trip</span>
          </motion.button>
        </div>

        {/* Secondary Account Actions */}
        <div className="px-4 py-4 space-y-1 shrink-0 bg-emerald-50/30 border-t border-emerald-100/40">
          <p className="px-3 text-[10px] uppercase tracking-[0.15em] text-emerald-800/40 mb-2 font-bold">
            Account
          </p>
          {footerRoutes.map(({ icon: Icon, label }) => (
            <motion.button
              key={label}
              type="button"
              whileHover={{ x: 2 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="group flex items-center gap-3.5 px-3.5 py-2 rounded-xl text-sm font-medium text-emerald-900/60 hover:text-emerald-950 hover:bg-emerald-100/40 transition-colors duration-200 w-full text-left"
            >
              <Icon
                size={16}
                strokeWidth={2.2}
                className="shrink-0 text-emerald-600/40 transition-colors duration-200 group-hover:text-emerald-700"
              />
              <span>{label}</span>
            </motion.button>
          ))}
        </div>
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
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    setIsSignedIn(!!localStorage.getItem("campmate_token"));
  }, []);

  return (
    <div className="min-h-screen bg-[#f6f9f7] text-emerald-950 antialiased">
      {/* Mobile structural menu trigger button */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-4 left-4 z-50 lg:hidden w-11 h-11 rounded-xl bg-white shadow-sm border border-emerald-100 flex items-center justify-center hover:bg-emerald-50 transition-colors"
        aria-label="Open menu"
      >
        <Menu size={20} className="text-emerald-800" />
      </button>

      {/* Enlarged Desktop Sidebar Component (280px) */}
      <aside className="hidden lg:flex fixed top-0 left-0 z-40 w-[280px] h-screen shadow-sm">
        <SidebarContent />
      </aside>

      {/* Mobile Layered Sheet Overlay Drawers (320px) */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-emerald-950/20 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              variants={sidebarVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 left-0 z-50 w-[320px] h-screen shadow-2xl lg:hidden"
            >
              <button
                onClick={() => setSidebarOpen(false)}
                className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-emerald-100/80 hover:bg-emerald-200 flex items-center justify-center transition-colors"
                aria-label="Close menu"
              >
                <X size={16} className="text-emerald-800" />
              </button>
              <SidebarContent onNavClick={() => setSidebarOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Glassmorphic Blended Top Navbar */}
      {showTopNav && !isSignedIn && <TopNavBar />}

      {/* Responsive Content Container */}
      <main className={`lg:ml-[280px] min-h-screen transition-all duration-300 ${showTopNav && !isSignedIn ? "pt-[64px]" : ""} ${className}`}>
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
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 lg:left-[280px] z-30
        bg-white/70 backdrop-blur-md shadow-sm border-b border-emerald-100/60
        px-8 flex items-center h-[64px]"
    >
      <div className="flex items-center gap-7 text-sm font-medium overflow-x-auto h-full scrollbar-none">
        {topLinks.map(({ label, path }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.04 }}
            className="h-full flex items-center relative"
          >
            <NavLink
              to={path}
              className={({ isActive }) =>
                `transition-colors duration-200 whitespace-nowrap h-full flex items-center border-b-2 ${
                  isActive ? "text-emerald-900 border-emerald-600 font-bold" : "text-emerald-800/60 border-transparent hover:text-emerald-950"
                }`
              }
            >
              {label}
            </NavLink>
          </motion.div>
        ))}
      </div>

      {/* Utility Right Actions */}
      <div className="ml-auto flex items-center gap-3 flex-shrink-0">
        <motion.button
          whileHover={{ scale: 1.02, backgroundColor: "rgba(209,250,229,0.5)" }}
          whileTap={{ scale: 0.98 }}
          className="w-9 h-9 rounded-xl bg-emerald-50/50 border border-emerald-100 flex items-center justify-center text-emerald-800 transition-colors"
          aria-label="Notifications"
        >
          <Bell size={16} strokeWidth={2.2} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-9 h-9 rounded-xl bg-emerald-800 text-emerald-50 flex items-center justify-center shadow-sm"
          aria-label="User menu"
        >
          <User size={16} strokeWidth={2.2} />
        </motion.button>
      </div>
    </motion.nav>
  );
}