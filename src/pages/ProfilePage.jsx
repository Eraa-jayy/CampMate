import { useState } from "react";
import { motion } from "framer-motion";
import {
  Compass, User, Share2, Edit2, Star, Mountain, Footprints, Map, Plus, MapPin,
} from "lucide-react";
import AppLayout from "../components/layout/AppLayout";
import { fadeUp, staggerContainer, viewport } from "../utils/animations";

const fallbackStats = [
  { icon: Mountain, value: "42", label: "TOTAL TRIPS" },
  { icon: Footprints, value: "1,204", label: "MILES TREKKED" },
  { icon: Map, value: "18", label: "SAVED SPOTS" },
];

const fallbackBadges = [
  { id: 1, icon: Compass, color: "#1e3a1a", title: "Explorer", sub: "Visited 10+ Parks" },
  { id: 2, icon: null, color: "#2d5a27", title: "Adventurer", sub: "250 Miles Hiked", pill: true },
  { id: 3, icon: null, color: "#1e3a1a", title: "Survivalist", sub: "Winter Camp Pro", pill: true },
];

const fallbackTrips = [
  { id: 1, month: "OCT 2023", nights: "3 Nights", title: "Zion Narrows Adventure", desc: "Backpacked through the legendary narrows.", imgs: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80", "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=300&q=80"] },
  { id: 2, month: "AUG 2023", nights: "5 Nights", title: "Olympic Coastal Hike", desc: "Waking up to the sound of Pacific waves.", imgs: [] },
];

const fallbackSaved = [
  "https://images.unsplash.com/photo-1542202229-7d93c33f5d07?w=300&q=80",
  "https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=300&q=80",
  "https://images.unsplash.com/photo-1448375240586-882707db888b?w=300&q=80",
];

function StatCard({ icon: Icon, value, label }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-white rounded-2xl border border-gray-100 shadow-sm flex-1 flex flex-col items-center justify-center py-8 sm:py-10 gap-3">
      <Icon size={22} className="text-gray-400" strokeWidth={1.5} />
      <span className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">{value}</span>
      <span className="text-[10px] font-bold text-gray-400 tracking-widest">{label}</span>
    </motion.div>
  );
}

function BadgeRow({ badge }) {
  const Icon = badge.icon;
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-gray-100 last:border-0">
      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: badge.color }}>
        {badge.pill ? <div className="w-3 h-5 bg-white/30 rounded-full" /> : Icon && <Icon size={15} className="text-white" />}
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-900 leading-tight">{badge.title}</p>
        <p className="text-xs text-gray-400">{badge.sub}</p>
      </div>
    </div>
  );
}

function TripHistoryItem({ trip, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="flex gap-4 mb-6"
    >
      <div className="flex flex-col items-center pt-1">
        <div className="w-4 h-4 rounded-full border-2 border-emerald-600 bg-white flex-shrink-0" />
        <div className="w-px flex-1 bg-gray-200 mt-1" />
      </div>
      <div className="flex-1 pb-2">
        <div className="mb-3">
          <p className="text-xs font-bold text-gray-400 tracking-wider">{trip.month}</p>
          <p className="text-xs text-gray-400">{trip.nights}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="text-emerald-600 font-bold text-base mb-2">{trip.title}</h3>
          <p className="text-sm text-gray-500 leading-relaxed mb-4">{trip.desc}</p>
          {trip.imgs?.length > 0 && (
            <div className="flex gap-2 flex-wrap">
              {trip.imgs.map((src, i) => (
                <div key={i} className="w-[90px] h-[70px] rounded-xl overflow-hidden">
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function SavedLocationsCard({ savedLocations }) {
  const imgs = savedLocations?.length ? savedLocations : fallbackSaved;
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-primary rounded-2xl p-5">
      <h3 className="text-white font-bold text-base mb-1">Saved Locations</h3>
      <p className="text-white/50 text-xs mb-4">{imgs.length} dream destinations locked</p>
      <div className="grid grid-cols-2 gap-2">
        {imgs.slice(0, 3).map((src, i) => (
          <div key={i} className="rounded-xl overflow-hidden h-[90px]">
            <img src={src} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
          </div>
        ))}
        <div className="rounded-xl bg-white/10 h-[90px] flex items-center justify-center cursor-pointer hover:bg-white/15 transition-colors">
          <Plus size={22} className="text-white/60" />
        </div>
      </div>
    </motion.div>
  );
}

function CurrentAmbitionCard() {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="relative rounded-2xl overflow-hidden h-[160px] mt-4">
      <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80" alt="" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
        <div className="flex items-center gap-2">
          <MapPin size={14} className="text-white/70 flex-shrink-0" />
          <div>
            <p className="text-white text-xs font-bold">Current Ambition</p>
            <p className="text-white/70 text-xs">North Rim, Grand Canyon</p>
          </div>
        </div>
        <button className="w-9 h-9 bg-emerald-600 hover:bg-emerald-700 rounded-full flex items-center justify-center transition-colors shadow-lg flex-shrink-0">
          <Plus size={16} className="text-white" />
        </button>
      </div>
    </motion.div>
  );
}

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);

  return (
    <AppLayout>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <div className="relative h-[200px] sm:h-[260px]">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=85"
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-surface" />
        </div>

        <div className="px-4 sm:px-8 -mt-16 relative z-10">
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row sm:items-end gap-5 mb-6">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-4 border-white shadow-lg flex-shrink-0">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 pb-1">
              <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-bold text-primary">Alex Sterling</h1>
                <span className="flex items-center gap-1 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  <Star size={10} className="fill-white" />Level 12
                </span>
              </div>
              <p className="text-gray-500 text-sm">
                Mountain climber, forest bather, and weekend scout. Chasing the horizon one trail at a time.
              </p>
            </div>
            <div className="flex items-center gap-2 sm:pb-1">
              <button
                onClick={() => setEditing(!editing)}
                className="flex items-center gap-2 border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-sm font-semibold px-5 py-2.5 rounded-full transition-colors shadow-sm"
              >
                <Edit2 size={13} />Edit Profile
              </button>
              <button className="w-10 h-10 bg-primary hover:bg-primary-dark rounded-full flex items-center justify-center transition-colors shadow-sm">
                <Share2 size={15} className="text-white" />
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-5">
            <div>
              <div className="flex flex-col sm:flex-row gap-4 mb-5">
                {fallbackStats.map((s) => <StatCard key={s.label} {...s} />)}
              </div>

    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="font-bold text-gray-900 text-base mb-6">Trip History</h2>
                {fallbackTrips.map((trip, i) => <TripHistoryItem key={trip.id} trip={trip} index={i} />)}
              </motion.div>
            </div>

            <div className="flex flex-col gap-4">
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-gray-900 text-sm">Badges</h3>
                  <button className="text-xs text-emerald-600 font-medium hover:underline">View All</button>
                </div>
                {fallbackBadges.map((b) => <BadgeRow key={b.id} badge={b} />)}
              </motion.div>

              <SavedLocationsCard savedLocations={fallbackSaved} />
              <CurrentAmbitionCard />
            </div>
          </div>
        </div>
        <div className="pb-16" />
      </motion.div>
    </AppLayout>
  );
}
