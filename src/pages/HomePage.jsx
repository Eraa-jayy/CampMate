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
      className="bg-white rounded-2xl p-6"
    >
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
            <h3 className="font-semibold text-gray-900">
              {item.title}
            </h3>
            <p className="text-sm text-gray-500">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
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