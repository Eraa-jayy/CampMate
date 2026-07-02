import { useMemo, useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, Search, Trees, Tent, Star, Filter,
  Wallet, Leaf, ArrowUpRight, Layers,
} from "lucide-react";
import AppLayout from "../components/layout/AppLayout";
import { fetchCampsites } from "../services/campService";
import { fadeUp, staggerContainer, viewport } from "../utils/animations";

/* ---------- helpers ---------- */

const formatPrice = (value) =>
  new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency: "LKR",
    maximumFractionDigits: 0,
  }).format(value || 0);

const isFree = (campsite) => !campsite.price || Number(campsite.price) === 0;

/* ---------- small pieces ---------- */

function StatCard({ icon: Icon, label, value, accent }) {
  return (
    <motion.div
      variants={fadeUp}
      className="flex items-center gap-3 bg-white rounded-2xl border border-gray-100 shadow-sm p-4"
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${accent}`}>
        <Icon size={17} className="text-white" />
      </div>
      <div className="min-w-0">
        <p className="text-lg font-bold text-gray-900 leading-tight">{value}</p>
        <p className="text-xs text-gray-400 truncate">{label}</p>
      </div>
    </motion.div>
  );
}

function SearchBar({ query, onQueryChange, onSearch }) {
  return (
    <motion.form
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      onSubmit={onSearch}
      className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-6"
    >
      <div className="flex items-center gap-2 flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm">
        <MapPin size={15} className="text-gray-400 flex-shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search campsites, provinces, or districts"
          className="flex-1 text-sm text-gray-700 outline-none placeholder-gray-400 bg-transparent"
        />
      </div>
      <motion.button
        type="submit"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors"
      >
        <Search size={15} /> Search
      </motion.button>
    </motion.form>
  );
}

/* Segmented toggle — the one deliberately animated element on the page */
function SectionToggle({ active, onChange, freeCount, paidCount }) {
  const options = [
    { key: "free", label: "Free Camping", count: freeCount, icon: Leaf },
    { key: "paid", label: "Paid Camping", count: paidCount, icon: Wallet },
  ];

  return (
    <div className="relative inline-flex bg-gray-100 rounded-xl p-1 mt-6">
      {options.map((opt) => {
        const isActive = active === opt.key;
        return (
          <button
            key={opt.key}
            onClick={() => onChange(opt.key)}
            className="relative z-10 flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg transition-colors"
          >
            {isActive && (
              <motion.div
                layoutId="section-toggle-pill"
                className="absolute inset-0 bg-white rounded-lg shadow-sm -z-10"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <opt.icon size={13} className={isActive ? "text-primary" : "text-gray-400"} />
            <span className={isActive ? "text-gray-900" : "text-gray-500"}>{opt.label}</span>
            <span
              className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                isActive ? "bg-primary/10 text-primary" : "bg-gray-200 text-gray-500"
              }`}
            >
              {opt.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function SiteCard({ campsite }) {
  const tags = typeof campsite.tags === "string" ? JSON.parse(campsite.tags) : campsite.tags || [];
  const free = isFree(campsite);

  return (
    <motion.div
      layout
      variants={fadeUp}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden card-shadow-hover"
    >
      <Link to={`/campsite/${campsite.id}`}>
        <div className="h-[140px] overflow-hidden relative">
          <img
            src={campsite.image}
            alt={campsite.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
          <span
            className={`absolute top-2.5 left-2.5 text-[10px] font-bold px-2 py-1 rounded-full tracking-wide ${
              free ? "bg-emerald-600 text-white" : "bg-white/90 text-gray-800"
            }`}
          >
            {free ? "FREE ENTRY" : formatPrice(campsite.price) + "/night"}
          </span>
        </div>
      </Link>
      <div className="p-4">
        <div className="flex items-start justify-between mb-1 gap-2">
          <h3 className="font-semibold text-gray-900 text-sm leading-snug">{campsite.name}</h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-xs font-medium text-gray-700">{campsite.rating}</span>
          </div>
        </div>
        <p className="text-xs text-gray-400 mb-3">
          {campsite.location || campsite.district} &bull; {campsite.type}
        </p>
        <div className="flex gap-1.5 mb-3 flex-wrap">
          {tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
        <Link
          to={`/campsite/${campsite.id}`}
          className="flex items-center justify-between text-xs font-semibold text-primary-light hover:underline"
        >
          {free ? "View details" : "Book now"}
          <ArrowUpRight size={13} />
        </Link>
      </div>
    </motion.div>
  );
}

function EmptyState({ label }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 border border-dashed border-gray-200 rounded-2xl">
      <Tent size={22} className="text-gray-300 mb-2" />
      <p className="text-sm font-medium text-gray-500">No {label} matched your search</p>
      <p className="text-xs text-gray-400 mt-1">Try a different keyword or district</p>
    </div>
  );
}

function SitesSection({ title, subtitle, icon: Icon, accent, campsites }) {
  return (
    <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${accent}`}>
            <Icon size={14} className="text-white" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
            <p className="text-xs text-gray-400">{subtitle}</p>
          </div>
        </div>
        <span className="text-xs font-semibold text-gray-400">{campsites.length} sites</span>
      </div>

      {campsites.length === 0 ? (
        <EmptyState label={title.toLowerCase()} />
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {campsites.map((c) => (
            <SiteCard key={c.id} campsite={c} />
          ))}
        </motion.div>
      )}
    </motion.section>
  );
}

/* ---------- page ---------- */

export default function DiscoverPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [allCampsites, setAllCampsites] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [view, setView] = useState("free"); // "free" | "paid" | "all"

  useEffect(() => {
    const queryParam = new URLSearchParams(location.search).get("q") || "";
    setSearchInput(queryParam);
    setAppliedQuery(queryParam);
  }, [location.search]);

  useEffect(() => {
    fetchCampsites().then(setAllCampsites).catch(() => setAllCampsites([]));
  }, []);

  const campsites = useMemo(() => {
    const query = appliedQuery.trim().toLowerCase();
    if (!query) return allCampsites;

    return allCampsites.filter((campsite) => {
      const haystack = [
        campsite.name,
        campsite.location,
        campsite.province,
        campsite.district,
        campsite.type,
        campsite.description,
        campsite.tags?.join(" "),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [allCampsites, appliedQuery]);

  const freeSites = useMemo(() => campsites.filter(isFree), [campsites]);
  const paidSites = useMemo(() => campsites.filter((c) => !isFree(c)), [campsites]);

  const avgPaidPrice = useMemo(() => {
    if (paidSites.length === 0) return 0;
    return paidSites.reduce((sum, c) => sum + Number(c.price || 0), 0) / paidSites.length;
  }, [paidSites]);

  const provinceCount = useMemo(
    () => new Set(campsites.map((c) => c.province).filter(Boolean)).size,
    [campsites]
  );

  const handleSearch = (event) => {
    event.preventDefault();
    const trimmed = searchInput.trim();
    setAppliedQuery(trimmed);
    navigate(`/discover${trimmed ? `?q=${encodeURIComponent(trimmed)}` : ""}`);
  };

  return (
    <AppLayout showTopNav>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="px-4 sm:px-8 pb-16"
      >
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="mt-20 lg:mt-10">
          <motion.span variants={fadeUp} className="text-xs font-semibold text-primary tracking-wide uppercase">
            Sri Lanka Camping Dashboard
          </motion.span>
          <motion.h1 variants={fadeUp} className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mt-1 max-w-2xl">
            Free reserves and paid eco-stays, side by side.
          </motion.h1>
          <motion.p variants={fadeUp} className="text-gray-500 mt-2 text-sm sm:text-base max-w-lg leading-relaxed">
            Compare no-cost forest and coastal camping spots against managed paid sites, all across the island.
          </motion.p>
        </motion.div>

        <SearchBar query={searchInput} onQueryChange={setSearchInput} onSearch={handleSearch} />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6"
        >
          <StatCard icon={Leaf} label="Free sites available" value={freeSites.length} accent="bg-emerald-600" />
          <StatCard icon={Wallet} label="Paid sites available" value={paidSites.length} accent="bg-primary" />
          <StatCard
            icon={Trees}
            label="Avg. paid price / night"
            value={avgPaidPrice ? formatPrice(avgPaidPrice) : "—"}
            accent="bg-amber-500"
          />
          <StatCard icon={Layers} label="Provinces covered" value={provinceCount} accent="bg-slate-700" />
        </motion.div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <SectionToggle
            active={view}
            onChange={setView}
            freeCount={freeSites.length}
            paidCount={paidSites.length}
          />
          <button
            onClick={() => setView("all")}
            className={`mt-3 sm:mt-6 sm:ml-3 self-start flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg border transition-colors ${
              view === "all"
                ? "border-primary text-primary bg-primary/5"
                : "border-gray-200 text-gray-500 hover:border-gray-300"
            }`}
          >
            <Filter size={12} /> Show both
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            {(view === "free" || view === "all") && (
              <SitesSection
                title="Free Camping Sites"
                subtitle="Forest Department & wildlife reserve spots, no charge"
                icon={Leaf}
                accent="bg-emerald-600"
                campsites={freeSites}
              />
            )}
            {(view === "paid" || view === "all") && (
              <SitesSection
                title="Paid Camping Sites"
                subtitle="Managed eco-lodges and private campgrounds"
                icon={Wallet}
                accent="bg-primary"
                campsites={paidSites}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </AppLayout>
  );
}