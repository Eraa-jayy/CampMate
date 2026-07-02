import { useState } from "react";
import { motion } from "framer-motion";
import {
  Compass, User, Share2, Edit2, Star, Mountain, Footprints, Map, Plus, MapPin,
} from "lucide-react";
import AppLayout from "../components/layout/AppLayout";
import { fadeUp, staggerContainer, viewport } from "../utils/animations";

const fallbackStats = [
  { icon: Mountain, value: "28", label: "TOTAL TRIPS" },
  { icon: Footprints, value: "612", label: "KM TREKKED" },
  { icon: Map, value: "14", label: "SAVED SPOTS" },
];

const fallbackBadges = [
  { id: 1, icon: Compass, color: "#1e3a1a", title: "Explorer", sub: "Visited 10+ Reserves" },
  { id: 2, icon: null, color: "#2d5a27", title: "Adventurer", sub: "150 km Hiked", pill: true },
  { id: 3, icon: null, color: "#1e3a1a", title: "Monsoon Survivor", sub: "Wet-Season Camp Pro", pill: true },
];

const fallbackTrips = [
  { id: 1, month: "OCT 2025", nights: "3 Nights", title: "Knuckles Range Trek", desc: "Backpacked through misty cloud forest to the eastern peaks.", imgs: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80", "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=300&q=80"] },
  { id: 2, month: "AUG 2025", nights: "2 Nights", title: "Yala Dawn Safari Camp", desc: "Woke up to elephants crossing the track at first light.", imgs: [] },
];

const fallbackSaved = [
  "https://images.unsplash.com/photo-1542202229-7d93c33f5d07?w=300&q=80",
  "https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=300&q=80",
  "https://images.unsplash.com/photo-1448375240586-882707db888b?w=300&q=80",
];

function StatCard({ icon: Icon, value, label }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="card-surface card-surface-hover flex flex-1 flex-col items-center justify-center gap-3 py-8 sm:py-10">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F5E9]">
        <Icon size={22} className="text-[#3A7D44]" strokeWidth={1.5} />
      </div>
      <span className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{value}</span>
      <span className="text-[10px] font-bold tracking-[0.24em] text-gray-400">{label}</span>
    </motion.div>
  );
}

function BadgeRow({ badge }) {
  const Icon = badge.icon;
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50/80 px-3 py-3 first:mt-2">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl" style={{ backgroundColor: badge.color }}>
        {badge.pill ? <div className="h-5 w-3 rounded-full bg-white/30" /> : Icon && <Icon size={15} className="text-white" />}
      </div>
      <div>
        <p className="text-sm font-semibold leading-tight text-gray-900">{badge.title}</p>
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
      className="mb-6 flex gap-4"
    >
      <div className="flex flex-col items-center pt-1">
        <div className="w-4 h-4 rounded-full border-2 border-emerald-600 bg-white flex-shrink-0" />
        <div className="w-px flex-1 bg-gray-200 mt-1" />
      </div>
      <div className="flex-1 pb-2">
        <div className="mb-3">
          <p className="text-xs font-bold tracking-[0.24em] text-gray-400">{trip.month}</p>
          <p className="text-xs text-gray-400">{trip.nights}</p>
        </div>
        <div className="card-surface p-5">
          <h3 className="mb-2 text-base font-bold text-[#3A7D44]">{trip.title}</h3>
          <p className="mb-4 text-sm leading-relaxed text-gray-500">{trip.desc}</p>
          {trip.imgs?.length > 0 && (
            <div className="flex gap-2 flex-wrap">
              {trip.imgs.map((src, i) => (
                <div key={i} className="h-[70px] w-[90px] overflow-hidden rounded-xl">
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
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="rounded-[28px] bg-[#2d5f2d] p-5 shadow-[0_20px_40px_rgba(29,58,29,0.18)]">
      <h3 className="mb-1 text-base font-bold text-white">Saved Locations</h3>
      <p className="mb-4 text-xs text-white/60">{imgs.length} dream destinations locked</p>
      <div className="grid grid-cols-2 gap-2">
        {imgs.slice(0, 3).map((src, i) => (
          <div key={i} className="h-[90px] overflow-hidden rounded-xl">
            <img src={src} alt="" className="h-full w-full object-cover transition-transform duration-300 hover:scale-105" />
          </div>
        ))}
        <div className="flex h-[90px] cursor-pointer items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-white/15">
          <Plus size={22} className="text-white/60" />
        </div>
      </div>
    </motion.div>
  );
}

function CurrentAmbitionCard() {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="relative mt-4 h-[160px] overflow-hidden rounded-[24px]">
      <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80" alt="" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-4">
        <div className="flex items-center gap-2">
          <MapPin size={14} className="flex-shrink-0 text-white/70" />
          <div>
            <p className="text-xs font-bold text-white">Current Ambition</p>
            <p className="text-xs text-white/70">World's End, Horton Plains</p>
          </div>
        </div>
        <button className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#3A7D44] shadow-lg transition-colors hover:bg-[#2D5A27]">
          <Plus size={16} className="text-white" />
        </button>
      </div>
    </motion.div>
  );
}

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Nadeesha Perera",
    bio: "Highland trekker, forest bather, and weekend scout. Chasing the next ridge one trail at a time.",
  });

  return (
    <AppLayout>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="app-shell"
      >
        <div className="relative h-[200px] sm:h-[260px]">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=85"
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f3f4ef]" />
        </div>

        <div className="page-shell -mt-16 relative z-10 px-4 sm:px-8">
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row sm:items-end gap-5 mb-6">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-4 border-white shadow-lg flex-shrink-0">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 pb-1">
              <div className="mb-1.5 flex flex-wrap items-center gap-3">
                {editing ? (
                  <input
                    value={profile.name}
                    onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))}
                    className="form-input max-w-xs px-3 py-2"
                  />
                ) : (
                  <h1 className="page-title text-2xl sm:text-3xl">{profile.name}</h1>
                )}
                <span className="flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">
                  <Star size={10} className="fill-white" />Level 12
                </span>
              </div>
              {editing ? (
                <textarea
                  value={profile.bio}
                  onChange={(e) => setProfile((prev) => ({ ...prev, bio: e.target.value }))}
                  rows={3}
                  className="form-input max-w-xl resize-none py-2.5 text-sm"
                />
              ) : (
                <p className="text-sm text-gray-500">{profile.bio}</p>
              )}
            </div>
            <div className="flex items-center gap-2 sm:pb-1">
              {editing ? (
                <>
                  <button
                    onClick={() => setEditing(false)}
                    className="button-primary px-5 py-2.5"
                  >
                    Save Profile
                  </button>
                  <button
                    onClick={() => setEditing(false)}
                    className="button-secondary px-5 py-2.5"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setEditing(true)}
                    className="button-secondary px-5 py-2.5"
                  >
                    <Edit2 size={13} />Edit Profile
                  </button>
                  <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2d5f2d] shadow-sm transition-colors hover:bg-[#1f3f21]">
                    <Share2 size={15} className="text-white" />
                  </button>
                </>
              )}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-5">
            <div>
              <div className="flex flex-col sm:flex-row gap-4 mb-5">
                {fallbackStats.map((s) => <StatCard key={s.label} {...s} />)}
              </div>

              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="card-surface p-6">
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="text-base font-bold text-gray-900">Trip History</h2>
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#3A7D44]">Recent</span>
                </div>
                {fallbackTrips.map((trip, i) => <TripHistoryItem key={trip.id} trip={trip} index={i} />)}
              </motion.div>
            </div>

            <div className="flex flex-col gap-4">
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="card-surface p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-gray-900">Badges</h3>
                  <button className="text-xs font-medium text-[#3A7D44] hover:underline">View All</button>
                </div>
                <div className="flex flex-col gap-2">
                  {fallbackBadges.map((b) => <BadgeRow key={b.id} badge={b} />)}
                </div>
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