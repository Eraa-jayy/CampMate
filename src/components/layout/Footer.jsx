import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, ArrowRight } from "lucide-react";
import { fadeUp, staggerContainer, viewport } from "../../utils/animations";

const footerLinks = [
  { label: "Home", path: "/" },
  { label: "Free Campsites", path: "/discover" },
  { label: "Paid Campsites", path: "/paid-campsites" },
  { label: "Camping Guides", path: "/guides" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

function Footer() {
  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      variants={staggerContainer}
      viewport={viewport}
      className="relative mt-16 overflow-hidden"
    >
      {/* BACKGROUND */}
      <div
        className="absolute inset-0 bg-[length:250%_250%] animate-gradient"
        style={{
          backgroundImage:
            "linear-gradient(135deg,#3A7D44,#2D5A27,#3A7D44,#1f3f1f)",
        }}
      />
      <div className="absolute inset-0 bg-black/10 backdrop-blur-sm" />

      {/* CONTENT */}
      <div className="relative max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 items-start">

          {/* BRAND (LEFT) */}
          <motion.div variants={fadeUp}>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-2xl font-black tracking-wide text-white"
            >
              CampMate Sri Lanka
            </Link>

            <p className="mt-3 text-sm text-green-100 leading-relaxed max-w-xs">
              Discover free camping locations, mountain escapes, riverside stays, and paid eco-camps in one place.
            </p>
          </motion.div>

          {/* QUICK LINKS (CENTER FIXED) */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center text-center"
          >
            <h4 className="text-sm font-semibold text-white mb-4">
              Quick Links
            </h4>

            <ul className="space-y-3">
              {footerLinks.map(({ label, path }) => (
                <li key={label}>
                  <Link
                    to={path}
                    className="inline-flex items-center gap-1 text-sm text-green-200 transition-all duration-300 hover:translate-x-1 hover:text-white"
                  >
                    <ArrowRight size={14} />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* CONTACT (RIGHT FIXED) */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col items-end text-right"
          >
            <h4 className="text-sm font-semibold text-white mb-4">
              Contact Info
            </h4>

            <ul className="space-y-3 text-sm text-green-200">
              <li className="flex items-center gap-2 justify-end hover:text-white transition-colors">
                <MapPin size={14} />
                Ella, Uva Province, Sri Lanka
              </li>

              <li className="flex items-center gap-2 justify-end hover:text-white transition-colors">
                <Mail size={14} />
                hello@campmate.lk
              </li>

              <li className="flex items-center gap-2 justify-end hover:text-white transition-colors">
                <Phone size={14} />
                +94 77 123 4567
              </li>
            </ul>
          </motion.div>

        </div>

        {/* BOTTOM LINE */}
        <motion.div
          variants={fadeUp}
          className="mt-10 pt-6 border-t border-white/20 text-center"
        >
          <p className="text-xs text-green-200">
            © {new Date().getFullYear()} CampMate Sri Lanka. All Rights Reserved.
          </p>
        </motion.div>

      </div>
    </motion.footer>
  );
}

export default Footer;