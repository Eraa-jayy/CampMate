import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, User, Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const navVariants = {
  hidden: { y: -80, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

function HomeNavbar() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    navigate(`/discover${trimmed ? `?q=${encodeURIComponent(trimmed)}` : ""}`);
  };

  return (
    <motion.nav
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "shadow-xl" : "shadow-lg"
      }`}
    >
      {/* Gradient Background */}
      <div
        className="absolute inset-0 -z-20 bg-[length:250%_250%] animate-gradient"
        style={{
          backgroundImage:
            "linear-gradient(135deg,#3A7D44,#2D5A27,#3A7D44,#245020)",
        }}
      />

      {/* Glass Layer */}
      <div
        className={`absolute inset-0 -z-10 transition-all duration-500 ${
          scrolled ? "bg-white/10 backdrop-blur-xl" : "bg-transparent"
        }`}
      />

      {/* NAV CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[64px] flex items-center justify-between">
        
        {/* LEFT - LOGO */}
        <div className="flex items-center">
          <motion.span
            whileHover={{ scale: 1.08, rotate: -2 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="text-xl sm:text-2xl font-black tracking-wide text-white cursor-pointer"
          >
            <Link to="/" className="inline-flex items-center gap-2">
              CampMate
            </Link>
          </motion.span>
        </div>

        {/* CENTER - NAV LINKS */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map(({ label, path }) => (
            <Link
              key={label}
              to={path}
              className="relative text-sm font-medium text-green-100 hover:text-white transition-colors duration-300 group"
            >
              {label}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-white rounded-full transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* RIGHT - SEARCH + USER + MOBILE MENU */}
        <div className="flex items-center gap-2 sm:gap-3">
          <form
            onSubmit={handleSearch}
            className="hidden sm:flex items-center gap-2 bg-white/15 backdrop-blur-lg border border-white/20 rounded-full px-4 py-2 w-44 lg:w-56 text-white"
          >
            <Search size={14} />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search campsites"
              className="bg-transparent placeholder:text-green-100 text-sm outline-none w-full"
            />
          </form>

          <motion.button
            onClick={() => navigate("/signup")}
            whileHover={{
              scale: 1.12,
              rotate: 10,
              backgroundColor: "rgba(255,255,255,.15)",
            }}
            whileTap={{ scale: 0.9 }}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 flex items-center justify-center text-white"
            aria-label="User menu"
          >
            <User size={18} />
          </motion.button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 rounded-full flex items-center justify-center text-white bg-white/10 ring-1 ring-white/20"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-black/40 backdrop-blur-xl border-t border-white/10"
        >
          <div className="px-4 py-4 space-y-2">
            {navItems.map(({ label, path }) => (
              <Link
                key={label}
                to={path}
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-medium text-green-100 hover:text-white py-2 transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}

      {/* Bottom Glow Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-white/70 to-transparent animate-glow" />
    </motion.nav>
  );
}

export default HomeNavbar;