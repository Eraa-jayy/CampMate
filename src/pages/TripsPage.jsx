import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin, Minus, Plus, Users, CheckCircle2, Map, PlusCircle,
  Edit3, AlertCircle, Check, Leaf,
} from "lucide-react";
import AppLayout from "../components/layout/AppLayout";
import { fadeUp, staggerContainer, viewport } from "../utils/animations";

/* Sri Lankan free-entry spots, matching the Free Camping section on Discover.
   Swap for live free-site data once your API returns some. */
const freeSiteSuggestions = [
  { id: "free-1", name: "Ritigala Forest Reserve", province: "North Central" },
  { id: "free-2", name: "Knuckles Range Base Camp", province: "Central" },
  { id: "free-3", name: "Ella Rock Trailside Camp", province: "Uva" },
];

const fallbackDays = [
  {
    id: 1,
    title: "Arrival & Basecamp Setup",
    time: "09:00 AM",
    desc: "Check-in at the Knuckles Range base camp and pitch tents. Briefing on trail conditions and weather.",
    img: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=300&q=80",
  },
  {
    id: 2,
    title: "Ritigala Summit Trek",
    time: "06:00 AM",
    desc: "8km forest trail through the ancient monastic ruins, with a packed breakfast at the summit clearing.",
    img: null,
  },
  {
    id: 3,
    title: "Riverside Recovery & Kayaking",
    time: "10:30 AM",
    desc: "Easy morning by the Mahaweli riverbank. Kayaks reserved for the afternoon, campfire dinner at dusk.",
    img: null,
  },
];

const fallbackCrew = [
  { id: 1, name: "Nadeesha Perera", role: "Lead Navigator", avatar: "NP", avatarBg: "#4a6741", confirmed: true },
  { id: 2, name: "Kasun Fernando", role: "Supply Manager", avatar: "KF", avatarBg: "#7a5c3e", confirmed: true },
];

const fallbackEssentials = [
  { id: 1, label: "All-season Tent", checked: false, tag: "Shared", urgent: false },
  { id: 2, label: "Sleeping Bags (4)", checked: true, tag: null, urgent: false },
  { id: 3, label: "Water Purification", checked: false, tag: null, urgent: true },
  { id: 4, label: "Mosquito Nets", checked: false, tag: null, urgent: true },
];

const fallbackNutrition = [
  { id: 5, label: "Dried Fish & Rice Packs", checked: false, tag: null, urgent: false },
  { id: 6, label: "King Coconut Water (6)", checked: false, tag: null, urgent: false },
];

function FreeSiteSuggestions({ sites, onPick }) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-1.5 mb-2">
        <Leaf size={12} className="text-emerald-600" />
        <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Free sites nearby</p>
      </div>
      <div className="flex gap-2 flex-wrap">
        {sites.map((site) => (
          <button
            key={site.id}
            type="button"
            onClick={() => onPick(site)}
            className="text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 px-3 py-1.5 rounded-full transition-colors"
          >
            {site.name}
          </button>
        ))}
      </div>
    </div>
  );
}

function NewTripCard({ crew }) {
  const [participants, setParticipants] = useState(4);
  const [destination, setDestination] = useState("");
  const members = crew || fallbackCrew;

  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center gap-2 mb-5">
        <MapPin size={16} className="text-emerald-600" />
        <h2 className="font-bold text-gray-900 text-base">New Trip</h2>
      </div>

      <label className="block text-xs font-medium text-gray-600 mb-1.5">Destination</label>
      <input
        type="text"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        placeholder="e.g. Knuckles Range, Sri Lanka"
        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-emerald-600 transition-colors mb-4"
      />

      <FreeSiteSuggestions sites={freeSiteSuggestions} onPick={(site) => setDestination(site.name)} />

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

      <label className="block text-xs font-medium text-gray-600 mb-1.5">Participants</label>
      <div className="flex items-center justify-between border border-gray-200 rounded-xl px-4 py-2.5 mb-5">
        <button onClick={() => setParticipants((p) => Math.max(1, p - 1))} className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600">
          <Minus size={14} />
        </button>
        <span className="text-sm font-semibold text-gray-900">{participants} People</span>
        <button onClick={() => setParticipants((p) => p + 1)} className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600">
          <Plus size={14} />
        </button>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-primary hover:bg-primary-dark text-white text-sm font-bold py-3.5 rounded-xl transition-colors"
      >
        Initialize Expedition
      </motion.button>

      <div className="mt-6 pt-5 border-t border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Users size={15} className="text-emerald-600" />
            <h3 className="font-bold text-gray-900 text-sm">Your Crew</h3>
          </div>
          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
            {members.filter((m) => m.confirmed).length} JOINED
          </span>
        </div>
        <div className="flex flex-col gap-3 mb-3">
          {members.map((member) => (
            <div key={member.id} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: member.avatarBg }}>
                {member.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">{member.name}</p>
                <p className="text-xs text-gray-400">{member.role}</p>
              </div>
              {member.confirmed && <CheckCircle2 size={18} className="text-emerald-600 flex-shrink-0" />}
            </div>
          ))}
        </div>
        <input type="text" placeholder="Search friends by name or @" className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-400 placeholder-gray-400 outline-none focus:border-emerald-600 transition-colors" />
      </div>
    </motion.div>
  );
}

function DayCard({ day, index, total }) {
  return (
    <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
      <div className="flex gap-3">
        <div className="flex flex-col items-center">
          <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {index + 1}
          </div>
          {index < total - 1 && <div className="w-px flex-1 bg-gray-200 mt-2 min-h-[20px]" />}
        </div>
        <div className="flex-1 min-w-0 pb-1">
          <div className="flex items-start justify-between mb-1 gap-2">
            <h3 className="text-sm font-bold text-gray-900 leading-tight">{day.title}</h3>
            <span className="text-xs text-gray-400 font-medium whitespace-nowrap">{day.time}</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed mb-3">{day.desc}</p>
          {day.img && (
            <div className="flex gap-2">
              <div className="w-16 h-12 rounded-lg overflow-hidden flex-shrink-0">
                <img src={day.img} alt="" className="w-full h-full object-cover" />
              </div>
              <button className="flex-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5">
                <Map size={13} />Map
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function JourneyCard({ days }) {
  const localDays = days || fallbackDays;
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-gray-900 text-base">Day-by-Day Journey</h2>
        <button className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:underline">
          <Edit3 size={12} />Edit Plan
        </button>
      </div>
      <div className="flex flex-col gap-3 flex-1">
        {localDays.map((day, i) => (
          <DayCard key={day.id} day={day} index={i} total={localDays.length} />
        ))}
      </div>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="mt-4 w-full border-2 border-dashed border-gray-200 hover:border-emerald-600 text-gray-400 hover:text-emerald-600 text-sm font-medium py-3.5 rounded-2xl transition-colors flex items-center justify-center gap-2"
      >
        <PlusCircle size={15} />Add Day to Timeline
      </motion.button>
    </motion.div>
  );
}

function GearItem({ item, onToggle }) {
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-gray-50 last:border-0">
      <button
        onClick={() => onToggle(item.id)}
        className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5 border transition-colors ${
          item.checked ? "bg-emerald-600 border-emerald-600" : "border-gray-300 hover:border-emerald-600"
        }`}
      >
        {item.checked && <Check size={11} className="text-white" strokeWidth={3} />}
      </button>
      <span className={`text-sm flex-1 leading-snug ${item.checked ? "line-through text-gray-400" : "text-gray-700"}`}>
        {item.label}
      </span>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        {item.tag && <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{item.tag}</span>}
        {item.urgent && <AlertCircle size={15} className="text-red-500" />}
      </div>
    </div>
  );
}

function GearListCard({ essentials: initialEssentials, nutrition: initialNutrition }) {
  const [essentials, setEssentials] = useState(initialEssentials || fallbackEssentials);
  const [nutrition, setNutrition] = useState(initialNutrition || fallbackNutrition);

  const toggle = (setter) => (id) =>
    setter((items) => items.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i)));

  const allItems = [...essentials, ...nutrition];
  const checkedCount = allItems.filter((i) => i.checked).length;
  const progress = allItems.length ? Math.round((checkedCount / allItems.length) * 100) : 0;

  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col">
      <div className="flex items-center gap-2 mb-5">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3a7d44" strokeWidth="2">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
        <h2 className="font-bold text-gray-900 text-base">Gear List</h2>
      </div>
      <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-1">Essentials</p>
      <div className="mb-4">
        {essentials.map((item) => <GearItem key={item.id} item={item} onToggle={toggle(setEssentials)} />)}
      </div>
      <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-1">Nutrition</p>
      <div className="mb-6">
        {nutrition.map((item) => <GearItem key={item.id} item={item} onToggle={toggle(setNutrition)} />)}
      </div>
      <div className="mt-auto">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500">Packing Progress</span>
          <span className="text-xs font-bold text-gray-900">{progress}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
          <div className="bg-emerald-600 h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-bold py-3 rounded-xl transition-colors"
        >
          Open Full Checklist
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function TripsPage() {
  return (
    <AppLayout>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="px-4 sm:px-10 py-6 sm:py-10"
      >
        <motion.div variants={fadeUp} className="mb-8">
          <span className="text-xs font-semibold text-primary tracking-wide uppercase">Sri Lanka Trip Planner</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mt-1 mb-2">Trip Planner</h1>
          <p className="text-gray-500 text-base max-w-xl leading-relaxed">
            Organize your next expedition across the island — pick a free or paid campsite from Discover, map out your routes, invite your crew, and pack smart.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          <NewTripCard crew={fallbackCrew} />
          <JourneyCard days={fallbackDays} />
          <GearListCard essentials={fallbackEssentials} nutrition={fallbackNutrition} />
        </div>
      </motion.div>
    </AppLayout>
  );
}