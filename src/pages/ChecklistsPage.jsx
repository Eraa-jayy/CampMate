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
  Calendar,
  MapPin,
  Thermometer,
  ShoppingBag,
  Utensils,
  ShieldPlus,
  Wrench,
  ChevronRight,
  Plus,
  PlusCircle,
  Leaf,
  ArrowRight,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const navItems = [
  { icon: Compass, label: "Discover", path: "/" },
  { icon: LayoutGrid, label: "Trips", path: "/trips" },
  { icon: BookOpen, label: "Community", path: "/community" },
  { icon: ClipboardList, label: "Checklists", path: "/checklists" },
];

const initialCategories = [
  {
    id: "essentials",
    label: "Essentials",
    icon: ShoppingBag,
    items: [
      { id: "e1", label: "Expedition Map", checked: true },
      { id: "e2", label: "Valid ID & Permits", checked: false },
      { id: "e3", label: "Cash / Credit Card", checked: true },
      { id: "e4", label: "Smartphone + Powerbank", checked: true },
      { id: "e5", label: "Multitool", checked: false },
      { id: "e6", label: "Compass", checked: true },
    ],
  },
  {
    id: "food",
    label: "Food",
    icon: Utensils,
    items: [
      { id: "f1", label: "Water (3L/Day)", checked: true },
      { id: "f2", label: "Freeze-Dried Meals", checked: false },
      { id: "f3", label: "Energy Bars", checked: false },
    ],
  },
  {
    id: "safety",
    label: "Safety",
    icon: ShieldPlus,
    items: [
      { id: "s1", label: "First Aid Kit", checked: true },
      { id: "s2", label: "Emergency Whistle", checked: true },
    ],
  },
  {
    id: "gear",
    label: "Gear",
    icon: Wrench,
    items: [
      { id: "g1", label: "4-Season Tent", checked: false },
      { id: "g2", label: "Down Sleeping Bag", checked: false },
      { id: "g3", label: "Camping Stove", checked: false },
      { id: "g4", label: "Headlamp + Batteries", checked: false },
    ],
  },
];

// ─── Sidebar ─────────────────────────────────────────────────────────────────

function Sidebar() {
  return (
    <aside className="w-[212px] min-h-screen bg-white border-r border-gray-100 flex flex-col px-4 py-6 fixed top-0 left-0 z-40">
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

      <button className="w-full bg-[#1e3a1a] hover:bg-[#2d5a27] text-white text-sm font-bold py-3 rounded-xl transition-colors mb-4 flex items-center justify-center gap-2">
        <Plus size={14} />
        Plan New Trip
      </button>

      {/* Profile */}
      <div className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-xl px-3 py-3 mb-4">
        <div className="w-9 h-9 rounded-full bg-[#1e3a1a] flex items-center justify-center flex-shrink-0">
          <User size={15} className="text-white" />
        </div>
        <div>
          <p className="text-xs font-semibold text-gray-900">Explorer Profile</p>
          <p className="text-[10px] text-gray-400">Level 12 Camper</p>
        </div>
      </div>

      <div className="flex flex-col gap-1 border-t border-gray-100 pt-3">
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

// ─── Checklist Item ───────────────────────────────────────────────────────────

function CheckItem({ item, onToggle }) {
  return (
    <button
      onClick={() => onToggle(item.id)}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left ${
        item.checked
          ? "bg-[#3a7d44] text-white shadow-sm"
          : "bg-white border border-gray-100 text-gray-700 hover:border-gray-300"
      }`}
    >
      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition-colors ${
        item.checked ? "border-white/60 bg-white/20" : "border-gray-300"
      }`}>
        {item.checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <span className={item.checked ? "text-white" : "text-gray-700"}>{item.label}</span>
    </button>
  );
}

// ─── Category Column ──────────────────────────────────────────────────────────

function CategoryColumn({ category, onToggle, onAddItem }) {
  const [adding, setAdding] = useState(false);
  const [newItem, setNewItem] = useState("");
  const Icon = category.icon;
  const checked = category.items.filter((i) => i.checked).length;
  const total = category.items.length;

  const handleAdd = () => {
    if (newItem.trim()) {
      onAddItem(category.id, newItem.trim());
      setNewItem("");
      setAdding(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-1">
        <div className="w-8 h-8 rounded-xl bg-[#3a7d44]/15 flex items-center justify-center flex-shrink-0">
          <Icon size={15} className="text-[#3a7d44]" />
        </div>
        <span className="font-bold text-gray-900 text-sm">{category.label}</span>
        <span className="ml-auto text-xs text-gray-400 font-medium">{checked}/{total}</span>
      </div>

      {/* Items */}
      <div className="flex flex-col gap-2">
        {category.items.map((item) => (
          <CheckItem key={item.id} item={item} onToggle={onToggle} />
        ))}
      </div>

      {/* Add custom item */}
      {adding ? (
        <div className="mt-1">
          <input
            autoFocus
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            onBlur={() => { if (!newItem.trim()) setAdding(false); }}
            placeholder="Item name..."
            className="w-full border border-[#3a7d44] rounded-xl px-3 py-2 text-sm outline-none text-gray-700 placeholder-gray-400"
          />
          <div className="flex gap-2 mt-2">
            <button onClick={handleAdd} className="flex-1 bg-[#1e3a1a] text-white text-xs font-bold py-1.5 rounded-lg">Add</button>
            <button onClick={() => { setAdding(false); setNewItem(""); }} className="flex-1 bg-gray-100 text-gray-600 text-xs font-bold py-1.5 rounded-lg">Cancel</button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setAdding(true)}
          className="w-full border-2 border-dashed border-gray-200 hover:border-[#3a7d44] text-gray-400 hover:text-[#3a7d44] text-xs font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5"
        >
          <PlusCircle size={13} />
          Add Custom Item
        </button>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ChecklistsPage() {
  const [categories, setCategories] = useState(initialCategories);

  const handleToggle = (itemId) => {
    setCategories((cats) =>
      cats.map((cat) => ({
        ...cat,
        items: cat.items.map((item) =>
          item.id === itemId ? { ...item, checked: !item.checked } : item
        ),
      }))
    );
  };

  const handleAddItem = (catId, label) => {
    setCategories((cats) =>
      cats.map((cat) =>
        cat.id === catId
          ? {
              ...cat,
              items: [
                ...cat.items,
                { id: `${catId}-${Date.now()}`, label, checked: false },
              ],
            }
          : cat
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#f0f4f0] font-sans">
      <Sidebar />

      <main className="ml-[212px]">
        {/* Dark hero header */}
        <div className="bg-[#1e3a1a] px-10 pt-8 pb-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-white/40 text-xs font-medium mb-6">
            <span className="uppercase tracking-wider">Dashboard</span>
            <ChevronRight size={12} />
            <span className="uppercase tracking-wider text-white/70">Checklists</span>
          </div>

          <h1 className="text-5xl font-bold text-white mb-3">The Great Expedition</h1>
          <p className="text-white/60 text-sm leading-relaxed max-w-xl mb-7">
            Prepare for your upcoming mountain trek. Ensure every piece of gear is accounted for before you hit the trail.
          </p>

          {/* Meta pills */}
          <div className="flex items-center gap-3 flex-wrap">
            {[
              { icon: Calendar, label: "Oct 12 – 16" },
              { icon: MapPin, label: "14.2 Miles" },
              { icon: Thermometer, label: "45°F – 62°F" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 bg-white/10 border border-white/10 text-white text-xs font-medium px-4 py-2 rounded-full">
                <Icon size={13} className="text-white/60" />
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Checklist columns — overlap hero slightly */}
        <div className="px-10 -mt-4">
          <div className="grid grid-cols-4 gap-4">
            {categories.map((cat) => (
              <CategoryColumn
                key={cat.id}
                category={cat}
                onToggle={handleToggle}
                onAddItem={handleAddItem}
              />
            ))}
          </div>
        </div>

        {/* Bottom cards */}
        <div className="px-10 mt-5 pb-16 grid grid-cols-[1fr_320px] gap-4">
          {/* Expert Tip */}
          <div className="bg-[#d4ecd8] rounded-2xl p-6 flex items-center gap-6">
            <div className="w-36 h-36 rounded-xl overflow-hidden flex-shrink-0 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=300&q=80"
                alt="Pack tips"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="bg-[#1e3a1a] text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-wider inline-block mb-3">
                EXPERT TIP
              </span>
              <h3 className="text-gray-900 font-bold text-lg mb-2 leading-tight">
                The Golden Rule: Pack Heavy, Fly Light
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Place your heaviest items (stove, fuel, food) in the center of your backpack, close to your spine. This keeps your center of gravity balanced and prevents back strain on long treks.
              </p>
            </div>
          </div>

          {/* Sustainability */}
          <div className="bg-gray-100 rounded-2xl p-6 relative">
            <button className="absolute top-4 right-4 w-9 h-9 bg-[#1e3a1a] rounded-full flex items-center justify-center hover:bg-[#2d5a27] transition-colors shadow-md">
              <Plus size={16} className="text-white" />
            </button>
            <div className="flex items-center gap-2 mb-4">
              <Leaf size={15} className="text-gray-500" />
              <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">
                Sustainability
              </span>
            </div>
            <h3 className="text-gray-900 font-bold text-base mb-2">Leave No Trace</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Remember to pack a waste bag. Every wrapper brought into the wilderness must be brought back out.
            </p>
            <button className="flex items-center justify-between w-full group">
              <span className="text-gray-900 text-sm font-semibold">Learn environmental safety</span>
              <div className="w-7 h-7 rounded-full bg-gray-200 group-hover:bg-[#1e3a1a] flex items-center justify-center transition-colors">
                <ArrowRight size={13} className="text-gray-600 group-hover:text-white transition-colors" />
              </div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}