import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import HomeNavbar from "../components/layout/HomeNavbar";
import Footer from "../components/layout/Footer";
import { freeCampsites, paidCampsites, guides } from "../data/sriLankaCamping";

import {
  MapPin,
  Compass,
  Star,
  Shield,
  Search,
  Users,
  Trees,
  Mountain,
  Waves,
  Droplets,
  Camera,
  ArrowRight,
  BadgeCheck,
} from "lucide-react";

import {
  fadeUp,
  staggerContainer,
  viewport,
} from "../utils/animations";

/* ================= HERO ================= */
function Hero() {
  return (
    <div className="relative min-h-[620px] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1800&q=90"
        className="absolute inset-0 w-full h-full object-cover"
        alt="Sri Lankan campsite"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/25" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ duration: 0.7 }}
        className="relative z-10 flex min-h-[620px] items-center px-6 sm:px-10 lg:px-16"
      >
        <div className="max-w-3xl text-white">
          {/* <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-sm font-medium backdrop-blur-sm">
            <BadgeCheck size={16} /> Discover free camping in Sri Lanka
          </div> */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight">
            Explore Sri Lanka's Hidden Camping Paradise
          </h1>
          <p className="mt-4 text-lg text-green-100 max-w-2xl leading-relaxed">
            Discover free camping spots, breathtaking mountains, rivers, beaches, waterfalls, forests, and paid campsites—all in one place.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/discover" className="rounded-full bg-[#3A7D44] px-6 py-3 font-semibold text-white shadow-lg shadow-[#3A7D44]/25 transition hover:bg-[#2D5A27]">Explore Free Campsites</Link>
            <Link to="/paid-campsites" className="rounded-full border border-white/40 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition hover:bg-white/20">Explore Paid Campsites</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ================= BENEFITS ================= */
function AboutSection() {
  const benefits = [
    {
      Icon: MapPin,
      title: "Explore Hidden Escapes",
      desc: "Discover lesser-known camps in Sri Lanka's misty highlands, rainforests, and coastal belts.",
    },
    {
      Icon: Compass,
      title: "Plan Around the Seasons",
      desc: "Choose the best time for wildlife sightings, mountain hikes, and monsoon-safe adventures.",
    },
    {
      Icon: Star,
      title: "Trusted Eco Reviews",
      desc: "Read experiences from travelers who value responsible camping and nature-first stays.",
    },
    {
      Icon: Shield,
      title: "Travel with Confidence",
      desc: "Get practical tips for remote routes, weather shifts, and low-impact exploration.",
    },
    {
      Icon: Search,
      title: "Search by Landscape",
      desc: "Filter sites by rainforest, mountain, beach, or wildlife-rich national park.",
    },
    {
      Icon: Users,
      title: "Built for Explorers",
      desc: "Connect with a community of travelers discovering Sri Lanka one trail at a time.",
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
      <div className="absolute inset-0 -z-0 overflow-hidden rounded-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.18),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(132,204,22,0.16),_transparent_40%)]" />
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="relative z-10">
        <h2 className="text-xl font-bold text-gray-900">Why Choose CampMate?</h2>
        <p className="text-gray-500 text-sm mt-1 mb-5">Everything you need to explore nature and plan perfect camping trips.</p>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewport} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((item) => (
            <motion.div key={item.title} variants={fadeUp} whileHover={{ y: -6, scale: 1.03 }} className="p-4 rounded-xl border bg-gray-50 hover:bg-green-50 transition">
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

function FeaturedFreeSection() {
  const featured = freeCampsites.slice(0, 3);
  return (
    <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="rounded-3xl border border-emerald-100 bg-[linear-gradient(135deg,#F4F8F2_0%,#E8F5E9_100%)] p-6 shadow-sm">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-sm font-semibold text-[#3A7D44]">Featured free escapes</p>
          <h2 className="text-2xl font-bold text-gray-900">Popular free camping spots</h2>
        </div>
        <Link to="/discover" className="text-sm font-semibold text-[#3A7D44] hover:underline">View all</Link>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {featured.map((site) => (
          <motion.div key={site.id} whileHover={{ y: -6, scale: 1.01 }} className="overflow-hidden rounded-2xl border border-white/70 bg-white shadow-sm">
            <img src={site.image} alt={site.name} className="h-44 w-full object-cover" />
            <div className="p-4">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">{site.name}</h3>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#3A7D44]">{site.priceType}</span>
              </div>
              <p className="text-sm text-gray-500">{site.district}, {site.province}</p>
              <p className="mt-3 text-sm text-gray-600">{site.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

function PaidCampsitesPreview() {
  const featured = paidCampsites.slice(0, 3);
  return (
    <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-sm font-semibold text-[#3A7D44]">Commercial stays</p>
          <h2 className="text-2xl font-bold text-gray-900">Comfort-focused campsites</h2>
        </div>
        <Link to="/paid-campsites" className="text-sm font-semibold text-[#3A7D44] hover:underline">Explore</Link>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {featured.map((site) => (
          <motion.div key={site.id} whileHover={{ y: -6, scale: 1.01 }} className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
            <img src={site.image} alt={site.name} className="h-44 w-full object-cover" />
            <div className="p-4">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">{site.name}</h3>
                <span className="text-sm font-semibold text-[#2D5A27]">LKR {site.price.toLocaleString()}</span>
              </div>
              <p className="text-sm text-gray-500">{site.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {site.facilities.slice(0, 3).map((facility) => (
                  <span key={facility} className="rounded-full bg-[#E8F5E9] px-2.5 py-1 text-[11px] font-medium text-[#2D5A27]">{facility}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

function GuidesPreview() {
  return (
    <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="rounded-3xl border border-emerald-100 bg-[#F4F8F2] p-6 shadow-sm">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-sm font-semibold text-[#3A7D44]">Camping guides</p>
          <h2 className="text-2xl font-bold text-gray-900">Plan smarter, travel lighter</h2>
        </div>
        <Link to="/guides" className="text-sm font-semibold text-[#3A7D44] hover:underline">Read guides</Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {guides.map((guide) => (
          <div key={guide.title} className="rounded-2xl border border-white/70 bg-white p-4 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3A7D44]">{guide.category}</p>
            <h3 className="mt-2 font-semibold text-gray-900">{guide.title}</h3>
            <p className="mt-2 text-sm text-gray-500">{guide.description}</p>
          </div>
        ))}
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
        <FeaturedFreeSection />
        <PaidCampsitesPreview />
        <GuidesPreview />
      </motion.div>

      <Footer />
    </motion.div>
  );
}