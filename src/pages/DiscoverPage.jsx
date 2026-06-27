import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Bell,
  User,
  MapPin,
  Calendar,
  Search,
  Trees,
  Waves,
  Mountain,
  DollarSign,
  TrendingUp,
  Filter,
  LayoutGrid,
  Compass,
  ClipboardList,
  Settings,
  HelpCircle,
  ChevronRight,
  Star,
  BookOpen,
  Map,
  LocateFixed,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const categories = [
  { label: "All Spots", icon: Filter, active: true },
  { label: "Forest", icon: Trees },
  { label: "Beach", icon: Waves },
  { label: "Mountain", icon: Mountain },
  { label: "Budget", icon: DollarSign },
  { label: "Popular", icon: TrendingUp },
];

const featured = [
  {
    id: 1,
    name: "Pine Whisper Valley",
    badge: "MEMBER CHOICE",
    desc: "Secluded valley camping with 360-degree views of the Great Smokies. Pet-friendly and fire-ready.",
    img: "https://images.unsplash.com/photo-1542202229-7d93c33f5d07?w=900&q=80",
    large: true,
  },
  {
    id: 2,
    name: "Eagle Peak Ledge",
    desc: "High-altitude extreme camping",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
    large: false,
  },
  {
    id: 3,
    name: "Redwood Sanctuary",
    desc: "Ancient forest tranquility",
    img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80",
    large: false,
  },
];

const nearby = [
  {
    id: 1,
    name: "Silver Brook Creek",
    rating: 4.9,
    distance: "12 miles away",
    type: "Forest & River",
    tags: ["FIRE PIT", "PET FRIENDLY"],
    price: 45,
    img: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80",
  },
  {
    id: 2,
    name: "Sunset Dunes",
    rating: 4.7,
    distance: "24 miles away",
    type: "Beachfront",
    tags: ["SHOWERS", "WIFI"],
    price: 62,
    img: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=600&q=80",
  },
];

const navItems = [
  { icon: Compass, label: "Discover", path: "/" },
  { icon: LayoutGrid, label: "Trips", path: "/trips" },
  { icon: BookOpen, label: "Community", path: "/community" },
  { icon: ClipboardList, label: "Checklists", path: "/checklists" },
];

// ─── Components ──────────────────────────────────────────────────────────────

function Sidebar() {
  return (
    <aside className="w-[188px] min-h-screen bg-white border-r border-gray-100 flex flex-col px-4 py-6 fixed top-0 left-0 z-40">
      <div className="mb-8">
        <span className="font-bold text-lg text-gray-900 tracking-tight">
          CampMate
        </span>
      </div>

      {/* Profile */}
      <div className="flex items-center gap-2.5 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 mb-6">
        <div className="w-8 h-8 rounded-full bg-[#1e3a1a] flex items-center justify-center flex-shrink-0">
          <User size={14} className="text-white" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-gray-900 truncate">
            Explorer Profile
          </p>
          <p className="text-[10px] text-gray-400 truncate">Level 12 Camper</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 flex-1">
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
                <Icon
                  size={16}
                  className={isActive ? "text-[#3a7d44]" : "text-gray-400"}
                />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Plan Trip CTA */}
      <button className="w-full bg-[#1e3a1a] hover:bg-[#2d5a27] text-white text-sm font-semibold py-3 rounded-xl transition-colors mb-6 mt-6">
        Plan New Trip
      </button>

      {/* Footer nav */}
      <div className="flex flex-col gap-1 border-t border-gray-100 pt-4">
        {[
          { icon: Settings, label: "Settings" },
          { icon: HelpCircle, label: "Support" },
        ].map(({ icon: Icon, label }) => (
          <button
            key={label}
            className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-gray-400 hover:text-gray-700 hover:bg-gray-50 transition-all w-full text-left"
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </div>
    </aside>
  );
}

function TopNav() {
  return (
    <nav className="fixed top-0 left-[188px] right-0 z-30 bg-white border-b border-gray-100 px-8 py-3.5 flex items-center">
      <div className="flex items-center gap-7 text-sm font-medium">
        {["Discover", "Trips", "Feed", "Checklist"].map((item) => (
          <a
            key={item}
            href="#"
            className={`pb-0.5 transition-colors ${
              item === "Discover"
                ? "text-gray-900 border-b-2 border-gray-900"
                : "text-gray-400 hover:text-gray-700"
            }`}
          >
            {item}
          </a>
        ))}
      </div>
      <div className="ml-auto flex items-center gap-2">
        <button className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
          <Bell size={17} className="text-gray-500" />
        </button>
        <button className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 transition-colors">
          <User size={17} className="text-gray-600" />
        </button>
      </div>
    </nav>
  );
}

function SearchBar() {
  return (
    <div className="flex items-center gap-3 mt-8">
      <div className="flex items-center gap-2 flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm">
        <MapPin size={15} className="text-gray-400 flex-shrink-0" />
        <input
          type="text"
          placeholder="Where do you want to go?"
          className="flex-1 text-sm text-gray-700 outline-none placeholder-gray-400 bg-transparent"
        />
      </div>
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm w-48">
        <Calendar size={15} className="text-gray-400 flex-shrink-0" />
        <span className="text-sm text-gray-400">Add dates</span>
      </div>
      <button className="flex items-center gap-2 bg-[#1e3a1a] hover:bg-[#2d5a27] text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors">
        <Search size={15} />
        Explore
      </button>
    </div>
  );
}

function CategoryPills() {
  const [active, setActive] = useState("All Spots");
  return (
    <div className="flex items-center gap-2 mt-8 flex-wrap">
      {categories.map(({ label, icon: Icon }) => (
        <button
          key={label}
          onClick={() => setActive(label)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
            active === label
              ? "bg-[#1e3a1a] text-white border-[#1e3a1a]"
              : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
          }`}
        >
          <Icon size={13} />
          {label}
        </button>
      ))}
    </div>
  );
}

function FeaturedSection() {
  return (
    <section className="mt-10">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-sm font-semibold text-gray-700">
          Featured Expeditions
        </h2>
        <button className="flex items-center gap-1 text-sm text-[#3a7d44] font-medium hover:underline">
          View all <ChevronRight size={14} />
        </button>
      </div>

      <div className="grid grid-cols-[1.6fr_1fr] gap-3 h-[340px]">
        {/* Large card */}
        <div className="relative rounded-2xl overflow-hidden cursor-pointer group">
          <img
            src={featured[0].img}
            alt={featured[0].name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <span className="bg-[#3a7d44] text-white text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wider mb-2 inline-block">
              {featured[0].badge}
            </span>
            <h3 className="text-white text-2xl font-bold mb-1">
              {featured[0].name}
            </h3>
            <p className="text-white/75 text-sm leading-relaxed">
              {featured[0].desc}
            </p>
          </div>
        </div>

        {/* Small cards */}
        <div className="flex flex-col gap-3">
          {featured.slice(1).map((item) => (
            <div
              key={item.id}
              className="relative rounded-2xl overflow-hidden flex-1 cursor-pointer group"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white text-base font-bold leading-tight">
                  {item.name}
                </h3>
                <p className="text-white/70 text-xs mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NearbyCard({ campsite }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
      <div className="h-[150px] overflow-hidden">
        <img
          src={campsite.img}
          alt={campsite.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-semibold text-gray-900 text-sm">
            {campsite.name}
          </h3>
          <div className="flex items-center gap-1">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-xs font-medium text-gray-700">
              {campsite.rating}
            </span>
          </div>
        </div>
        <p className="text-xs text-gray-400 mb-3">
          {campsite.distance} • {campsite.type}
        </p>
        <div className="flex gap-1.5 mb-3 flex-wrap">
          {campsite.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-900">
            <span className="font-bold">${campsite.price}</span>
            <span className="text-gray-400 font-normal">/night</span>
          </span>
          <button className="text-xs font-semibold text-[#1e3a1a] hover:underline">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

function ExplorerMapCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Map placeholder */}
      <div className="relative h-[150px] bg-[#e8f0e9]">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `
              repeating-linear-gradient(0deg, #c8d9c9 0px, #c8d9c9 1px, transparent 1px, transparent 40px),
              repeating-linear-gradient(90deg, #c8d9c9 0px, #c8d9c9 1px, transparent 1px, transparent 40px)
            `,
          }}
        />
        {/* Fake road lines */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 280 150"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80 Q70 60 140 90 Q210 120 280 70"
            stroke="#b8c9ba"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M0 40 Q90 30 180 50 Q230 60 280 45"
            stroke="#b8c9ba"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M60 0 Q80 40 70 80 Q65 110 80 150"
            stroke="#b8c9ba"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M180 0 Q190 50 185 100 Q182 130 195 150"
            stroke="#b8c9ba"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
        {/* Location pin */}
        <div className="absolute top-10 left-[60%] w-6 h-6 bg-[#1e3a1a] rounded-full flex items-center justify-center shadow-lg">
          <div className="w-2.5 h-2.5 bg-white rounded-full" />
        </div>
        {/* Locate button */}
        <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full shadow flex items-center justify-center hover:bg-gray-50 transition-colors">
          <LocateFixed size={14} className="text-gray-600" />
        </button>
      </div>

      {/* Info card */}
      <div className="p-4">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-9 h-9 rounded-xl bg-[#1e3a1a] flex items-center justify-center flex-shrink-0">
            <Compass size={15} className="text-white" />
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Current Discovery</p>
            <p className="text-sm font-semibold text-gray-900">
              Asheville, NC Region
            </p>
            <p className="text-xs text-[#3a7d44] font-medium mt-0.5">
              14 Active Campsites Found
            </p>
          </div>
        </div>
        <button className="w-full bg-[#1e3a1a] hover:bg-[#2d5a27] text-white text-sm font-semibold py-2.5 rounded-xl transition-colors">
          Open Full Map
        </button>
      </div>
    </div>
  );
}

function NearbySection() {
  return (
    <section className="mt-10">
      <div className="grid grid-cols-[1fr_280px] gap-6">
        {/* Left: Nearby cards */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold text-gray-700">
              Nearby Your Location
            </h2>
            <button className="w-8 h-8 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <Filter size={14} className="text-gray-500" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {nearby.map((c) => (
              <NearbyCard key={c.id} campsite={c} />
            ))}
          </div>
        </div>

        {/* Right: Map card */}
        <div>
          <h2 className="text-sm font-semibold text-gray-700 mb-5">
            Explorer View
          </h2>
          <ExplorerMapCard />
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DiscoverPage() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Sidebar />
      <TopNav />

      <main className="ml-[188px] pt-[53px] px-8 pb-16">
        {/* Hero text */}
        <div className="mt-10">
          <h1 className="text-5xl font-bold text-gray-900 leading-tight max-w-2xl">
            Find your perfect wilderness retreat.
          </h1>
          <p className="text-gray-500 mt-3 text-base max-w-lg leading-relaxed">
            Discover hand-picked campsites from the misty Blue Ridge to the
            rugged Sierra peaks.
          </p>
        </div>

        <SearchBar />
        <CategoryPills />
        <FeaturedSection />
        <NearbySection />
      </main>
    </div>
  );
}