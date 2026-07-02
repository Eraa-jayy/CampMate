import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Calendar, MapPin, Thermometer, ShoppingBag, Utensils,
  ShieldPlus, Wrench, ChevronRight, Plus, PlusCircle, Leaf, ArrowRight,
} from "lucide-react";
import AppLayout from "../components/layout/AppLayout";
import { fetchChecklistTemplates, addChecklistItem } from "../services/api";
import { fadeUp, staggerContainer, viewport } from "../utils/animations";

const iconMap = {
  "shopping-bag": ShoppingBag,
  "utensils": Utensils,
  "shield-plus": ShieldPlus,
  "wrench": Wrench,
};

const fallbackCategories = [
  {
    id: 1, name: "Shelter & Sleep", icon: "shopping-bag",
    items: [
      { id: 1, label: "Lightweight Tent", checked: false },
      { id: 2, label: "Sleeping Mat", checked: true },
      { id: 3, label: "Sarong / Camp Blanket", checked: false },
    ],
  },
  {
    id: 2, name: "Cooking & Food", icon: "utensils",
    items: [
      { id: 4, label: "Portable Gas Stove", checked: false },
      { id: 5, label: "Mess Kit", checked: true },
      { id: 6, label: "Water Purification Tablets", checked: false },
    ],
  },
  {
    id: 3, name: "Safety & First Aid", icon: "shield-plus",
    items: [
      { id: 7, label: "First Aid Kit", checked: true },
      { id: 8, label: "Emergency Blanket", checked: false },
      { id: 9, label: "Mosquito Repellent", checked: false },
      { id: 10, label: "Leech Socks", checked: false },
    ],
  },
  {
    id: 4, name: "Tools & Navigation", icon: "wrench",
    items: [
      { id: 11, label: "Multi-tool", checked: true },
      { id: 12, label: "Headlamp", checked: false },
      { id: 13, label: "Offline Trail Map", checked: false },
    ],
  },
];

function CheckItem({ item, onToggle }) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={() => onToggle(item.id)}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left ${
        item.checked ? "bg-emerald-600 text-white shadow-sm" : "bg-white border border-gray-100 text-gray-700 hover:border-gray-300"
      }`}
    >
      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition-colors ${item.checked ? "border-white/60 bg-white/20" : "border-gray-300"}`}>
        {item.checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <span className={item.checked ? "text-white" : "text-gray-700"}>{item.label}</span>
    </motion.button>
  );
}

function CategoryColumn({ category, onToggle, onAddItem }) {
  const [adding, setAdding] = useState(false);
  const [newItem, setNewItem] = useState("");
  const Icon = iconMap[category.icon] || ShoppingBag;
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
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col gap-3">
      <div className="flex items-center gap-2.5 mb-1">
        <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
          <Icon size={15} className="text-emerald-600" />
        </div>
        <span className="font-bold text-gray-900 text-sm">{category.name}</span>
        <span className="ml-auto text-xs text-gray-400 font-medium">{checked}/{total}</span>
      </div>
      <div className="flex flex-col gap-2">
        {category.items.map((item) => (
          <CheckItem key={item.id} item={item} onToggle={onToggle} />
        ))}
      </div>
      {adding ? (
        <div className="mt-1">
          <input
            autoFocus
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            onBlur={() => { if (!newItem.trim()) setAdding(false); }}
            placeholder="Item name..."
            className="w-full border border-emerald-600 rounded-xl px-3 py-2 text-sm outline-none text-gray-700 placeholder-gray-400"
          />
          <div className="flex gap-2 mt-2">
            <button onClick={handleAdd} className="flex-1 bg-primary text-white text-xs font-bold py-1.5 rounded-lg">Add</button>
            <button onClick={() => { setAdding(false); setNewItem(""); }} className="flex-1 bg-gray-100 text-gray-600 text-xs font-bold py-1.5 rounded-lg">Cancel</button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setAdding(true)}
          className="w-full border-2 border-dashed border-gray-200 hover:border-emerald-600 text-gray-400 hover:text-emerald-600 text-xs font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5"
        >
          <PlusCircle size={13} />Add Custom Item
        </button>
      )}
    </motion.div>
  );
}

export default function ChecklistsPage() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchChecklistTemplates()
      .then(setCategories)
      .catch(() => setCategories(fallbackCategories));
  }, []);

  const handleToggle = (itemId) => {
    setCategories((cats) =>
      cats.map((cat) => ({
        ...cat,
        items: cat.items.map((i) => (i.id === itemId ? { ...i, checked: !i.checked } : i)),
      }))
    );
  };

  const handleAddItem = (templateId, label) => {
    const newItem = { id: Date.now(), label, checked: false };
    setCategories((cats) =>
      cats.map((cat) =>
        cat.id === templateId
          ? { ...cat, items: [...cat.items, newItem] }
          : cat
      )
    );
    addChecklistItem(templateId, label).catch(() => {});
  };

  const displayCats = categories.length > 0 ? categories : fallbackCategories;

  return (
    <AppLayout>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <div className="bg-primary px-4 sm:px-10 pt-8 pb-10">
          <motion.div variants={fadeUp} className="flex items-center gap-2 text-white/40 text-xs font-medium mb-6">
            <span className="uppercase tracking-wider">Dashboard</span>
            <ChevronRight size={12} />
            <span className="uppercase tracking-wider text-white/70">Checklists</span>
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">Knuckles Range Expedition</motion.h1>
          <motion.p variants={fadeUp} className="text-white/60 text-sm leading-relaxed max-w-xl mb-7">
            Prepare for your upcoming cloud-forest trek. Ensure every piece of gear is accounted for before you hit the trail.
          </motion.p>
          <motion.div variants={fadeUp} className="flex items-center gap-3 flex-wrap">
            {[
              { icon: Calendar, label: "Oct 12 – 16" },
              { icon: MapPin, label: "22.8 km" },
              { icon: Thermometer, label: "16°C – 24°C" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 bg-white/10 border border-white/10 text-white text-xs font-medium px-4 py-2 rounded-full">
                <Icon size={13} className="text-white/60" />{label}
              </div>
            ))}
          </motion.div>
        </div>

        <div className="px-4 sm:px-10 -mt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {displayCats.map((cat) => (
              <CategoryColumn key={cat.id} category={cat} onToggle={handleToggle} onAddItem={handleAddItem} />
            ))}
          </div>
        </div>

        <div className="px-4 sm:px-10 mt-5 pb-16 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-[#d4ecd8] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-6">
            <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-xl overflow-hidden flex-shrink-0 shadow-md">
              <img src="https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=300&q=80" alt="Pack tips" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-wider inline-block mb-3">EXPERT TIP</span>
              <h3 className="text-gray-900 font-bold text-lg mb-2 leading-tight">Beat the Monsoon: Pack a Dry Bag</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Central and hill-country trails can turn wet fast. Line your pack with a dry bag and keep gear off the forest floor overnight.
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-gray-100 rounded-2xl p-6 relative">
            <button className="absolute top-4 right-4 w-9 h-9 bg-primary rounded-full flex items-center justify-center hover:bg-primary-dark transition-colors shadow-md">
              <Plus size={16} className="text-white" />
            </button>
            <div className="flex items-center gap-2 mb-4">
              <Leaf size={15} className="text-gray-500" />
              <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Sustainability</span>
            </div>
            <h3 className="text-gray-900 font-bold text-base mb-2">Leave No Trace</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">Remember to pack a waste bag and carry everything back out with you.</p>
            <button className="flex items-center justify-between w-full group">
              <span className="text-gray-900 text-sm font-semibold">Learn environmental safety</span>
              <div className="w-7 h-7 rounded-full bg-gray-200 group-hover:bg-primary flex items-center justify-center transition-colors">
                <ArrowRight size={13} className="text-gray-600 group-hover:text-white transition-colors" />
              </div>
            </button>
          </motion.div>
        </div>
      </motion.div>
    </AppLayout>
  );
}