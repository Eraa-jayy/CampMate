import { useState } from "react";
import { motion } from "framer-motion";
import HomeNavbar from "../components/layout/HomeNavbar";
import Footer from "../components/layout/Footer";

import {
  MapPin,
  Compass,
  Star,
  Shield,
  Search,
  Users,
  Trees,
} from "lucide-react";

import {
  fadeUp,
  staggerContainer,
  viewport,
} from "../utils/animations";

/* ================= HERO ================= */
function Hero() {
  return (
    <div className="relative h-[520px] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&q=90"
        className="absolute w-full h-full object-cover"
        alt="camp"
      />
      <div className="absolute inset-0 bg-black/50" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ duration: 0.7 }}
        className="absolute bottom-10 left-6 max-w-2xl text-white"
      >
        <h1 className="text-4xl font-bold">
          Welcome to CampMate 🌿
        </h1>
        <p className="text-green-100 mt-2">
          Discover campsites, plan adventures, and explore nature like never before.
        </p>
      </motion.div>
    </div>
  );
}

/* ================= BENEFITS ================= */
function AboutSection() {
  const benefits = [
    {
      Icon: MapPin,
      title: "Discover Hidden Campsites",
      desc: "Explore untouched natural camping locations easily.",
    },
    {
      Icon: Compass,
      title: "Smart Trip Planning",
      desc: "Plan trips quickly with intelligent suggestions.",
    },
    {
      Icon: Star,
      title: "Trusted Reviews",
      desc: "Read real experiences from campers worldwide.",
    },
    {
      Icon: Shield,
      title: "Safe Exploration",
      desc: "Get safety insights for every destination.",
    },
    {
      Icon: Search,
      title: "Fast Search",
      desc: "Find campsites instantly with smart filters.",
    },
    {
      Icon: Users,
      title: "Community Driven",
      desc: "Connect with outdoor lovers globally.",
    },
  ];

  return (
  <motion.section
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={viewport}
    whileHover={{ y: -4, scale: 1.01, boxShadow: "0 20px 45px -20px rgba(16, 185, 129, 0.25)" }}
    transition={{ duration: 0.35, ease: "easeOut" }}
    className="relative overflow-hidden bg-white rounded-2xl p-6 shadow-sm transition-all duration-300"
  >
    {/* Animated background layer */}
    <div className="absolute inset-0 -z-0 overflow-hidden rounded-2xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.18),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(132,204,22,0.16),_transparent_40%)]" />
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] bg-[size:32px_32px]" />

      <motion.div
        className="absolute -top-16 -left-16 w-56 h-56 rounded-full bg-green-200/40 blur-3xl"
        animate={{
          x: [0, 30, -20, 0],
          y: [0, 20, -10, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-10 right-0 w-64 h-64 rounded-full bg-emerald-100/50 blur-3xl"
        animate={{
          x: [0, -25, 15, 0],
          y: [0, 15, -20, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 w-48 h-48 rounded-full bg-lime-100/40 blur-3xl"
        animate={{
          x: [0, 20, -15, 0],
          y: [0, -15, 10, 0],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-16 right-20 h-24 w-24 rounded-full border border-green-200/60"
        animate={{ rotate: 360, scale: [1, 1.08, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-8 left-8 h-16 w-16 rounded-full bg-white/40 blur-2xl"
        animate={{ y: [0, -12, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>

    {/* Foreground content */}
    <div className="relative z-10">
      <h2 className="text-xl font-bold text-gray-900">
        Why Choose CampMate?
      </h2>
      <p className="text-gray-500 text-sm mt-1 mb-5">
        Everything you need to explore nature and plan perfect camping trips.
      </p>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {benefits.map((item) => (
          <motion.div
            key={item.title}
            variants={fadeUp}
            whileHover={{ y: -6, scale: 1.03 }}
            className="p-4 rounded-xl border bg-gray-50 hover:bg-green-50 transition"
          >
            <item.Icon className="text-green-700 mb-2" />
            <h3 className="font-semibold text-gray-900">{item.title}</h3>
            <p className="text-sm text-gray-500">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </motion.section>
  );
}

/* ================= PAGE ================= */
export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#f3f4ef]"
    >
      <HomeNavbar />

      <Hero />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto px-6 py-10 space-y-6"
      >
        <AboutSection />
      </motion.div>

      <Footer />
    </motion.div>
  );
}