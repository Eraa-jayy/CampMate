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
  MapPin,
  Minus,
  Plus,
  Users,
  CheckCircle2,
  Map,
  PlusCircle,
  Edit3,
  AlertCircle,
  Check,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const navItems = [
  { icon: Compass, label: "Discover", path: "/" },
  { icon: LayoutGrid, label: "Trips", path: "/trips" },
  { icon: BookOpen, label: "Community", path: "/community" },
  { icon: ClipboardList, label: "Checklists", path: "/checklists" },
];

const initialDays = [
  {
    id: 1,
    title: "Arrival & Basecamp Setup",
    time: "09:00 AM",
    desc: "Check-in at Valley View campground and establish perimeter. Briefing on trail conditions.",
    img: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=300&q=80",
  },
  {
    id: 2,
    title: "Summit Trail Expedition",
    time: "06:00 AM",
    desc: "Intense 12-mile loop with 3000ft elevation gain. Picnic at the South Rim Peak.",
    img: null,
  },
  {
    id: 3,
    title: "Lakeside Recovery & Canoe",
    time: "10:30 AM",
    desc: "Gentle morning by Mirror Lake. Rental canoes reserved for the afternoon.",
    img: null,
  },
];

const crew = [
  {
    id: 1,
    name: "Marcus Chen",
    role: "Lead Navigator",
    avatar: "MC",
    avatarBg: "#4a6741",
    confirmed: true,
  },
  {
    id: 2,
    name: "Sarah Woods",
    role: "Supply Manager",
    avatar: "SW",
    avatarBg: "#7a5c3e",
    confirmed: true,
  },
];

const gearEssentials = [
  { id: 1, label: "All-season Tent", checked: false, tag: "Shared", urgent: false },
  { id: 2, label: "Sleeping Bags (4)", checked: true, tag: null, urgent: false },
  { id: 3, label: "Water Purification", checked: false, tag: null, urgent: true },
];

const gearNutrition = [
  { id: 4, label: "Freeze-dried Meals", checked: false, tag: null, urgent: false },
  { id: 5, label: "High-calorie Snacks", checked: false, tag: null, urgent: false },
];

// ─── Sidebar ─────────────────────────────────────────────────────────────────

function Sidebar() {
  return (
    <aside className="w-[228px] min-h-screen bg-white border-r border-gray-100 flex flex-col px-4 py-6 fixed top-0 left-0 z-40">
      <div className="mb-8">
        <span className="font-bold text-lg text-gray-900 tracking-tight">CampMate</span>
      </div>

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
                <Icon size={16} className={isActive ? "text-[#3a7d44]" : "text-gray-400"} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Profile */}
      <div className="mt-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-[#4a6741] overflow-hidden flex-shrink-0 flex items-center justify-center">
            <User size={18} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">Explorer Profile</p>
            <p className="text-xs text-gray-400">Level 12 Camper</p>
          </div>
        </div>

        <button className="w-full bg-[#1e3a1a] hover:bg-[#2d5a27] text-white text-sm font-semibold py-3 rounded-xl transition-colors mb-5">
          Plan New Trip
        </button>

        <div className="flex flex-col gap-1 border-t border-gray-100 pt-4">
          {[{ icon: Settings, label: "Settings" }, { icon: HelpCircle, label: "Support" }].map(
            ({ icon: Icon, label }) => (
              <button
                key={label}
                className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-gray-400 hover:text-gray-700 hover:bg-gray-50 transition-all w-full text-left"
              >
                <Icon size={15} />
                {label}
              </button>
            )
          )}
        </div>
      </div>
    </aside>
  );
}

// ─── New Trip Card ────────────────────────────────────────────────────────────

function NewTripCard() {
  const [participants, setParticipants] = useState(4);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <MapPin size={16} className="text-[#3a7d44]" />
        <h2 className="font-bold text-gray-900 text-base">New Trip</h2>
      </div>

      {/* Destination */}
      <label className="block text-xs font-medium text-gray-600 mb-1.5">Destination</label>
      <div className="relative mb-4">
        <input
          type="text"
          placeholder="e.g. Yosemite National Park"
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-[#3a7d44] transition-colors pr-8"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-gray-200 flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
        </div>
      </div>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1.5">Start Date</label>
          <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5">
            <span className="text-sm text-gray-400 flex-1">mm/dd</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1.5">End Date</label>
          <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5">
            <span className="text-sm text-gray-400 flex-1">mm/dd</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
        </div>
      </div>

      {/* Participants */}
      <label className="block text-xs font-medium text-gray-600 mb-1.5">Participants</label>
      <div className="flex items-center justify-between border border-gray-200 rounded-xl px-4 py-2.5 mb-5">
        <button
          onClick={() => setParticipants((p) => Math.max(1, p - 1))}
          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600"
        >
          <Minus size={14} />
        </button>
        <span className="text-sm font-semibold text-gray-900">{participants} People</span>
        <button
          onClick={() => setParticipants((p) => p + 1)}
          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600"
        >
          <Plus size={14} />
        </button>
      </div>

      <button className="w-full bg-[#1e3a1a] hover:bg-[#2d5a27] text-white text-sm font-bold py-3.5 rounded-xl transition-colors">
        Initialize Expedition
      </button>

      {/* Crew */}
      <div className="mt-6 pt-5 border-t border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Users size={15} className="text-[#3a7d44]" />
            <h3 className="font-bold text-gray-900 text-sm">Your Crew</h3>
          </div>
          <span className="text-[10px] font-bold text-[#3a7d44] bg-[#3a7d44]/10 px-2.5 py-1 rounded-full">
            3 JOINED
          </span>
        </div>

        <div className="flex flex-col gap-3 mb-3">
          {crew.map((member) => (
            <div key={member.id} className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                style={{ backgroundColor: member.avatarBg }}
              >
                {member.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">{member.name}</p>
                <p className="text-xs text-gray-400">{member.role}</p>
              </div>
              {member.confirmed && (
                <CheckCircle2 size={18} className="text-[#3a7d44] flex-shrink-0" />
              )}
            </div>
          ))}
        </div>

        <input
          type="text"
          placeholder="Search friends by name or @"
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-400 placeholder-gray-400 outline-none focus:border-[#3a7d44] transition-colors"
        />
      </div>
    </div>
  );
}

// ─── Day-by-Day Card ──────────────────────────────────────────────────────────

function DayCard({ day, index }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
      <div className="flex gap-3">
        {/* Step number */}
        <div className="flex flex-col items-center">
          <div className="w-7 h-7 rounded-full bg-[#1e3a1a] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {index + 1}
          </div>
          {index < 2 && (
            <div className="w-px flex-1 bg-gray-200 mt-2 mb-0 min-h-[20px]" />
          )}
        </div>

        <div className="flex-1 min-w-0 pb-1">
          <div className="flex items-start justify-between mb-1">
            <h3 className="text-sm font-bold text-gray-900 leading-tight">{day.title}</h3>
            <span className="text-xs text-gray-400 font-medium ml-2 whitespace-nowrap">{day.time}</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed mb-3">{day.desc}</p>

          {day.img && (
            <div className="flex gap-2">
              <div className="w-16 h-12 rounded-lg overflow-hidden flex-shrink-0">
                <img src={day.img} alt="" className="w-full h-full object-cover" />
              </div>
              <button className="flex-1 bg-[#3a7d44]/10 hover:bg-[#3a7d44]/20 text-[#3a7d44] text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5">
                <Map size={13} />
                Map
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function JourneyCard() {
  const [days, setDays] = useState(initialDays);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-gray-900 text-base">Day-by-Day Journey</h2>
        <button className="flex items-center gap-1.5 text-xs font-semibold text-[#3a7d44] hover:underline">
          <Edit3 size={12} />
          Edit Plan
        </button>
      </div>

      <div className="flex flex-col gap-3 flex-1">
        {days.map((day, i) => (
          <DayCard key={day.id} day={day} index={i} />
        ))}
      </div>

      {/* Add Day */}
      <button className="mt-4 w-full border-2 border-dashed border-gray-200 hover:border-[#3a7d44] text-gray-400 hover:text-[#3a7d44] text-sm font-medium py-3.5 rounded-2xl transition-colors flex items-center justify-center gap-2">
        <PlusCircle size={15} />
        Add Day to Timeline
      </button>
    </div>
  );
}

// ─── Gear List Card ───────────────────────────────────────────────────────────

function GearItem({ item, onToggle }) {
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-gray-50 last:border-0">
      <button
        onClick={() => onToggle(item.id)}
        className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5 border transition-colors ${
          item.checked
            ? "bg-[#3a7d44] border-[#3a7d44]"
            : "border-gray-300 hover:border-[#3a7d44]"
        }`}
      >
        {item.checked && <Check size={11} className="text-white" strokeWidth={3} />}
      </button>
      <span
        className={`text-sm flex-1 leading-snug ${
          item.checked ? "line-through text-gray-400" : "text-gray-700"
        }`}
      >
        {item.label}
      </span>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        {item.tag && (
          <span className="text-[10px] font-semibold text-[#3a7d44] bg-[#3a7d44]/10 px-2 py-0.5 rounded-full">
            {item.tag}
          </span>
        )}
        {item.urgent && (
          <AlertCircle size={15} className="text-red-500" />
        )}
      </div>
    </div>
  );
}

function GearListCard() {
  const [essentials, setEssentials] = useState(gearEssentials);
  const [nutrition, setNutrition] = useState(gearNutrition);

  const toggle = (setter) => (id) =>
    setter((items) =>
      items.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i))
    );

  const allItems = [...essentials, ...nutrition];
  const checkedCount = allItems.filter((i) => i.checked).length;
  const progress = Math.round((checkedCount / allItems.length) * 100);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col">
      <div className="flex items-center gap-2 mb-5">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3a7d44" strokeWidth="2">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
        <h2 className="font-bold text-gray-900 text-base">Gear List</h2>
      </div>

      {/* Essentials */}
      <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-1">
        Essentials
      </p>
      <div className="mb-4">
        {essentials.map((item) => (
          <GearItem key={item.id} item={item} onToggle={toggle(setEssentials)} />
        ))}
      </div>

      {/* Nutrition */}
      <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-1">
        Nutrition
      </p>
      <div className="mb-6">
        {nutrition.map((item) => (
          <GearItem key={item.id} item={item} onToggle={toggle(setNutrition)} />
        ))}
      </div>

      {/* Progress */}
      <div className="mt-auto">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500">Packing Progress</span>
          <span className="text-xs font-bold text-gray-900">{progress}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
          <div
            className="bg-[#3a7d44] h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-bold py-3 rounded-xl transition-colors">
          Open Full Checklist
        </button>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TripsPage() {
  return (
    <div className="min-h-screen bg-[#f0f4f0] font-sans">
      <Sidebar />

      <main className="ml-[228px] px-10 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-[#1e3a1a] mb-2">Trip Planner</h1>
          <p className="text-gray-500 text-base max-w-xl leading-relaxed">
            Organize your next expedition. Map out your routes, invite your crew, and ensure every
            piece of gear is accounted for.
          </p>
        </div>

        {/* Three-column grid */}
        <div className="grid grid-cols-3 gap-5 items-start">
          <NewTripCard />
          <JourneyCard />
          <GearListCard />
        </div>
      </main>
    </div>
  );
}