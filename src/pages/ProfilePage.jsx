import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Compass,
  LayoutGrid,
  BookOpen,
  ClipboardList,
  Settings,
  HelpCircle,
  User,
  Share2,
  Edit2,
  Star,
  Mountain,
  Footprints,
  Map,
  Plus,
  MapPin,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const navItems = [
  { icon: Compass, label: "Discover", path: "/" },
  { icon: LayoutGrid, label: "Trips", path: "/trips" },
  { icon: BookOpen, label: "Community", path: "/community" },
  { icon: User, label: "Profile", path: "/profile" },
  { icon: ClipboardList, label: "Checklists", path: "/checklists" },
];

const stats = [
  { icon: Mountain, value: "42", label: "TOTAL TRIPS" },
  { icon: Footprints, value: "1,204", label: "MILES TREKKED" },
  { icon: Map, value: "18", label: "SAVED SPOTS" },
];

const badges = [
  {
    id: 1,
    icon: Compass,
    color: "#1e3a1a",
    title: "Explorer",
    sub: "Visited 10+ Parks",
  },
  {
    id: 2,
    icon: null,
    color: "#2d5a27",
    title: "Adventurer",
    sub: "250 Miles Hiked",
    pill: true,
  },
  {
    id: 3,
    icon: null,
    color: "#1e3a1a",
    title: "Survivalist",
    sub: "Winter Camp Pro",
    pill: true,
  },
];

const trips = [
  {
    id: 1,
    month: "OCT 2023",
    nights: "3 Nights",
    title: "Zion Narrows Adventure",
    desc: "Backpacked through the legendary narrows. High-water levels made for a challenging but unforgettable trek through the red rock canyons.",
    imgs: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80",
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=300&q=80",
    ],
  },
  {
    id: 2,
    month: "AUG 2023",
    nights: "5 Nights",
    title: "Olympic Coastal Hike",
    desc: "Waking up to the sound of Pacific waves. The foggy mornings and driftwood fires were the highlight of the summer.",
    imgs: [],
  },
];

const savedLocations = [
  "https://images.unsplash.com/photo-1542202229-7d93c33f5d07?w=300&q=80",
  "https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=300&q=80",
  "https://images.unsplash.com/photo-1448375240586-882707db888b?w=300&q=80",
];

// ─── Sidebar ─────────────────────────────────────────────────────────────────

function Sidebar() {
  return (
    <aside className="w-[200px] min-h-screen bg-white border-r border-gray-100 flex flex-col px-4 py-6 fixed top-0 left-0 z-40">
      <div className="mb-6">
        <span className="font-bold text-lg text-gray-900 tracking-tight">CampMate</span>
      </div>

      {/* Profile mini */}
      <div className="flex items-center gap-2.5 bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 mb-6">
        <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
            alt="Alex"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <p className="text-xs font-semibold text-gray-900 leading-tight">Explorer Profile</p>
          <p className="text-[10px] text-gray-400">Level 12 Camper</p>
        </div>
      </div>

      <nav className="flex flex-col gap-0.5 flex-1">
        {navItems.map(({ icon: Icon, label, path }) => (
          <NavLink
            key={label}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all w-full text-left ${
                isActive
                  ? "bg-[#3a7d44]/15 text-[#1e3a1a]"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={15} className={isActive ? "text-[#3a7d44]" : "text-gray-400"} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <button className="w-full bg-[#1e3a1a] hover:bg-[#2d5a27] text-white text-sm font-bold py-3 rounded-xl transition-colors mb-5 mt-4">
        Plan New Trip
      </button>

      <div className="flex flex-col gap-0.5 border-t border-gray-100 pt-3">
        {[{ icon: Settings, label: "Settings" }, { icon: HelpCircle, label: "Support" }].map(({ icon: Icon, label }) => (
          <button key={label} className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-gray-400 hover:text-gray-700 hover:bg-gray-50 transition-all w-full text-left">
            <Icon size={14} />
            {label}
          </button>
        ))}
      </div>
    </aside>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatCard({ icon: Icon, value, label }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex-1 flex flex-col items-center justify-center py-10 gap-3">
      <Icon size={22} className="text-gray-400" strokeWidth={1.5} />
      <span className="text-4xl font-bold text-gray-900 tracking-tight">{value}</span>
      <span className="text-[10px] font-bold text-gray-400 tracking-widest">{label}</span>
    </div>
  );
}

function BadgeRow({ badge }) {
  const Icon = badge.icon;
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-gray-100 last:border-0">
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: badge.color }}
      >
        {badge.pill ? (
          <div className="w-3 h-5 bg-white/30 rounded-full" />
        ) : (
          Icon && <Icon size={15} className="text-white" />
        )}
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-900 leading-tight">{badge.title}</p>
        <p className="text-xs text-gray-400">{badge.sub}</p>
      </div>
    </div>
  );
}

function TripHistoryItem({ trip }) {
  return (
    <div className="flex gap-4 mb-6">
      {/* Timeline dot */}
      <div className="flex flex-col items-center pt-1">
        <div className="w-4 h-4 rounded-full border-2 border-[#3a7d44] bg-white flex-shrink-0" />
        <div className="w-px flex-1 bg-gray-200 mt-1" />
      </div>

      <div className="flex-1 pb-2">
        <div className="mb-3">
          <p className="text-xs font-bold text-gray-400 tracking-wider">{trip.month}</p>
          <p className="text-xs text-gray-400">{trip.nights}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="text-[#3a7d44] font-bold text-base mb-2">{trip.title}</h3>
          <p className="text-sm text-gray-500 leading-relaxed mb-4">{trip.desc}</p>
          {trip.imgs.length > 0 && (
            <div className="flex gap-2">
              {trip.imgs.map((src, i) => (
                <div key={i} className="w-[90px] h-[70px] rounded-xl overflow-hidden">
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SavedLocationsCard() {
  return (
    <div className="bg-[#1e3a1a] rounded-2xl p-5">
      <h3 className="text-white font-bold text-base mb-1">Saved Locations</h3>
      <p className="text-white/50 text-xs mb-4">18 dream destinations locked</p>
      <div className="grid grid-cols-2 gap-2">
        {savedLocations.map((src, i) => (
          <div key={i} className="rounded-xl overflow-hidden h-[90px]">
            <img src={src} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
          </div>
        ))}
        <div className="rounded-xl bg-white/10 h-[90px] flex items-center justify-center cursor-pointer hover:bg-white/15 transition-colors">
          <Plus size={22} className="text-white/60" />
        </div>
      </div>
    </div>
  );
}

function CurrentAmbitionCard() {
  return (
    <div className="relative rounded-2xl overflow-hidden h-[160px] mt-4">
      <img
        src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80"
        alt="Grand Canyon"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
        <div className="flex items-center gap-2">
          <MapPin size={14} className="text-white/70 flex-shrink-0" />
          <div>
            <p className="text-white text-xs font-bold">Current Ambition</p>
            <p className="text-white/70 text-xs">North Rim, Grand Canyon</p>
          </div>
        </div>
        <button className="w-9 h-9 bg-[#3a7d44] hover:bg-[#2d5a27] rounded-full flex items-center justify-center transition-colors shadow-lg flex-shrink-0">
          <Plus size={16} className="text-white" />
        </button>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);

  return (
    <div className="min-h-screen bg-[#f0f4f0] font-sans">
      <Sidebar />

      <main className="ml-[200px]">
        {/* Hero banner */}
        <div className="relative h-[260px]">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=85"
            alt="Mountains"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f0f4f0]" />
        </div>

        {/* Profile header — overlaps hero */}
        <div className="px-8 -mt-16 relative z-10">
          <div className="flex items-end gap-5 mb-6">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-white shadow-lg flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
                alt="Alex Sterling"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Name + bio */}
            <div className="flex-1 pb-1">
              <div className="flex items-center gap-3 mb-1.5">
                <h1 className="text-3xl font-bold text-[#1e3a1a]">Alex Sterling</h1>
                <span className="flex items-center gap-1 bg-[#3a7d44] text-white text-xs font-bold px-3 py-1 rounded-full">
                  <Star size={10} className="fill-white" />
                  Level 12
                </span>
              </div>
              <p className="text-gray-500 text-sm">
                Mountain climber, forest bather, and weekend scout. Chasing the horizon one trail at a time.
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 pb-1">
              <button
                onClick={() => setEditing(!editing)}
                className="flex items-center gap-2 border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-sm font-semibold px-5 py-2.5 rounded-full transition-colors shadow-sm"
              >
                <Edit2 size={13} />
                Edit Profile
              </button>
              <button className="w-10 h-10 bg-[#1e3a1a] hover:bg-[#2d5a27] rounded-full flex items-center justify-center transition-colors shadow-sm">
                <Share2 size={15} className="text-white" />
              </button>
            </div>
          </div>

          {/* Main grid */}
          <div className="grid grid-cols-[1fr_260px] gap-5">
            {/* Left column */}
            <div>
              {/* Stats row */}
              <div className="flex gap-4 mb-5">
                {stats.map((s) => (
                  <StatCard key={s.label} {...s} />
                ))}
              </div>

              {/* Trip history */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h2 className="font-bold text-gray-900 text-base mb-6">Trip History</h2>
                {trips.map((trip) => (
                  <TripHistoryItem key={trip.id} trip={trip} />
                ))}
              </div>
            </div>

            {/* Right column */}
            <div className="flex flex-col gap-4">
              {/* Badges */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-gray-900 text-sm">Badges</h3>
                  <button className="text-xs text-[#3a7d44] font-medium hover:underline">View All</button>
                </div>
                {badges.map((b) => (
                  <BadgeRow key={b.id} badge={b} />
                ))}
              </div>

              {/* Saved Locations */}
              <SavedLocationsCard />

              {/* Current Ambition */}
              <CurrentAmbitionCard />
            </div>
          </div>
        </div>

        <div className="pb-16" />
      </main>
    </div>
  );
}