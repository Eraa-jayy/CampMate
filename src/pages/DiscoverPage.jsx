import { useMemo, useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin, Search, Trees, Waves, Mountain,
  DollarSign, Filter, Compass, Star, LocateFixed,
  ChevronRight, Map
} from "lucide-react";
import AppLayout from "../components/layout/AppLayout";
import { fetchCampsites } from "../services/campService";
import { fadeUp, staggerContainer, viewport } from "../utils/animations";

// Removed "Popular" from categories
const categories = [
  { label: "All Spots", icon: Filter },
  { label: "Forest", icon: Trees },
  { label: "Beach", icon: Waves },
  { label: "Mountain", icon: Mountain },
  { label: "Budget", icon: DollarSign },
];

// Sample data for the requested categories in case the API is empty
const sampleCampsites = [
  { id: 's1', name: "Sinharaja Eco Reserve", type: "Forest", rating: 4.8, distance: "120 km", tags: '["Forest", "Wildlife"]', price: 3500, image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=800&auto=format&fit=crop", description: "Deep in the heart of the rainforest." },
  { id: 's2', name: "Mirissa Secret Cove", type: "Beach", rating: 4.6, distance: "45 km", tags: '["Beach", "Surf"]', price: 5000, image: "https://images.unsplash.com/photo-1504280390224-11e0417937be?q=80&w=800&auto=format&fit=crop", description: "Wake up to the sound of crashing waves." },
  { id: 's3', name: "Knuckles Peak Camp", type: "Mountain", rating: 4.9, distance: "180 km", tags: '["Mountain", "Hiking"]', price: 4000, image: "https://images.unsplash.com/photo-1517824806704-9040b037703b?q=80&w=800&auto=format&fit=crop", description: "Misty mountains and breathtaking views." },
  { id: 's4', name: "Ella Backpacker Base", type: "Budget", rating: 4.3, distance: "200 km", tags: '["Budget", "Train"]', price: 1500, image: "https://images.unsplash.com/photo-1537565266751-34ad6e4b9d07?q=80&w=800&auto=format&fit=crop", description: "Affordable stay with a great community vibe." }
];

function SearchBar({ query, onQueryChange, onSearch }) {
  return (
    <motion.form
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      onSubmit={onSearch}
      className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-4"
    >
      <div className="flex items-center gap-2 flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm">
        <MapPin size={15} className="text-gray-400 flex-shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search campsites in Sri Lanka..."
          className="flex-1 text-sm text-gray-700 outline-none placeholder-gray-400 bg-transparent"
        />
      </div>
      {/* Removed Add Dates Div */}
      <motion.button
        type="submit"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors"
      >
        <Search size={15} /> Explore
      </motion.button>
    </motion.form>
  );
}

function CategoryPills({ activeCategory, onSelectCategory }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="flex items-center gap-2 mt-6 flex-wrap">
      {categories.map(({ label, icon: Icon }) => (
        <motion.button
          key={label}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelectCategory(label)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
            activeCategory === label
              ? "bg-primary text-white border-primary"
              : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
          }`}
        >
          <Icon size={13} />{label}
        </motion.button>
      ))}
    </motion.div>
  );
}

function FeaturedSection({ campsites }) {
  if (!campsites || campsites.length === 0) return null;
  const large = campsites[0];
  const rest = campsites.slice(1, 3);

  return (
    <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="mt-10">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-sm font-semibold text-gray-700">Featured Expeditions</h2>
        <button className="flex items-center gap-1 text-sm text-emerald-600 font-medium hover:underline">
          View all <ChevronRight size={14} />
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-3 min-h-[340px]">
        <Link to={`/campsite/${large.id}`} className="relative rounded-2xl overflow-hidden cursor-pointer group min-h-[200px] lg:min-h-0">
          <img src={large.image} alt={large.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <span className="bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wider mb-2 inline-block">
              MEMBER CHOICE
            </span>
            <h3 className="text-white text-xl lg:text-2xl font-bold mb-1">{large.name}</h3>
            <p className="text-white/75 text-sm leading-relaxed">{large.description?.slice(0, 120)}...</p>
          </div>
        </Link>
        <div className="flex flex-col gap-3 min-h-[200px] lg:min-h-0">
          {rest.map((item) => (
            <Link
              key={item.id}
              to={`/campsite/${item.id}`}
              className="relative rounded-2xl overflow-hidden flex-1 cursor-pointer group min-h-[100px]"
            >
              <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white text-base font-bold leading-tight">{item.name}</h3>
                <p className="text-white/70 text-xs mt-0.5">{item.type}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function NearbyCard({ campsite }) {
  const tags = typeof campsite.tags === "string" ? JSON.parse(campsite.tags) : campsite.tags || [];
  const formatPrice = (value) =>
    new Intl.NumberFormat("en-LK", { style: "currency", currency: "LKR", maximumFractionDigits: 0 }).format(value || 0);

  return (
    <motion.div
      variants={fadeUp}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden card-shadow-hover cursor-pointer"
    >
      <Link to={`/campsite/${campsite.id}`}>
        <div className="h-[150px] overflow-hidden">
          <img src={campsite.image} alt={campsite.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        </div>
      </Link>
      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-semibold text-gray-900 text-sm">{campsite.name}</h3>
          <div className="flex items-center gap-1">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-xs font-medium text-gray-700">{campsite.rating}</span>
          </div>
        </div>
        <p className="text-xs text-gray-400 mb-3">{campsite.distance} &bull; {campsite.type}</p>
        <div className="flex gap-1.5 mb-3 flex-wrap">
          {tags.map((tag) => (
            <span key={tag} className="text-[10px] font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{tag}</span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-900">
            <span className="font-bold">{formatPrice(campsite.price)}</span>
            <span className="text-gray-400 font-normal">/night</span>
          </span>
          <span className="text-xs font-semibold text-primary-light hover:underline">Book Now</span>
        </div>
      </div>
    </motion.div>
  );
}

function ExplorerMapCard({ totalCampsites }) {
  return (
    <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="relative h-[150px] bg-[#e8f0e9]">
        <div className="absolute inset-0 opacity-40"
          style={{ backgroundImage: `repeating-linear-gradient(0deg, #c8d9c9 0px, #c8d9c9 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #c8d9c9 0px, #c8d9c9 1px, transparent 1px, transparent 40px)` }}
        />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 280 150" preserveAspectRatio="none">
          <path d="M0 80 Q70 60 140 90 Q210 120 280 70" stroke="#b8c9ba" strokeWidth="3" fill="none" />
          <path d="M0 40 Q90 30 180 50 Q230 60 280 45" stroke="#b8c9ba" strokeWidth="2" fill="none" />
          <path d="M60 0 Q80 40 70 80 Q65 110 80 150" stroke="#b8c9ba" strokeWidth="2" fill="none" />
          <path d="M180 0 Q190 50 185 100 Q182 130 195 150" stroke="#b8c9ba" strokeWidth="1.5" fill="none" />
        </svg>
        <div className="absolute top-10 left-[60%] w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-lg">
          <div className="w-2.5 h-2.5 bg-white rounded-full" />
        </div>
        <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full shadow flex items-center justify-center hover:bg-gray-50 transition-colors">
          <Map size={14} className="text-gray-600" />
        </button>
      </div>
      <div className="p-4">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
            <Compass size={15} className="text-white" />
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Island-wide Coverage</p>
            <p className="text-sm font-semibold text-gray-900">All Campsites in Sri Lanka</p>
            <p className="text-xs text-emerald-600 font-medium mt-0.5">{totalCampsites} Locations Mapped</p>
          </div>
        </div>
        <button className="w-full bg-primary hover:bg-primary-dark text-white text-sm font-semibold py-2.5 rounded-xl transition-colors">
          Open Full Map
        </button>
      </div>
    </motion.div>
  );
}

function NearbySection({ campsites }) {
  const [locationEnabled, setLocationEnabled] = useState(false);

  const requestLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocationEnabled(true);
        },
        (error) => {
          console.error("Error getting location: ", error);
          alert("Please enable location services in your browser to see nearby campsites.");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  return (
    <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewport} className="mt-10">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6">
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold text-gray-700">Nearby Your Location</h2>
            <button className="w-8 h-8 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <Filter size={14} className="text-gray-500" />
            </button>
          </div>

          {!locationEnabled ? (
            <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-6 text-center">
              <LocateFixed className="mx-auto text-blue-400 mb-3" size={32} />
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Discover Campsites Near You</h3>
              <p className="text-xs text-gray-500 mb-4 max-w-sm mx-auto">
                Please enable location services to gather data and show the best wilderness spots right around your current location.
              </p>
              <button 
                onClick={requestLocation}
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
              >
                Enable Location
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {campsites.map((c) => (
                <NearbyCard key={c.id} campsite={c} />
              ))}
            </div>
          )}
        </div>
        <div>
          <h2 className="text-sm font-semibold text-gray-700 mb-5">Explorer View</h2>
          <ExplorerMapCard totalCampsites={campsites.length} />
        </div>
      </div>
    </motion.section>
  );
}

export default function DiscoverPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [allCampsites, setAllCampsites] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Spots");

  useEffect(() => {
    const queryParam = new URLSearchParams(location.search).get("q") || "";
    setSearchInput(queryParam);
    setAppliedQuery(queryParam);
  }, [location.search]);

  useEffect(() => {
    fetchCampsites().then((data) => {
      // Merge fetched data with sample data to ensure categories exist
      setAllCampsites([...sampleCampsites, ...(data || [])]);
    }).catch(() => {
      setAllCampsites(sampleCampsites);
    });
  }, []);

  const filteredCampsites = useMemo(() => {
    let result = allCampsites;

    // Filter by Category
    if (activeCategory !== "All Spots") {
      result = result.filter(c => 
        c.type?.toLowerCase() === activeCategory.toLowerCase() || 
        c.tags?.toLowerCase().includes(activeCategory.toLowerCase())
      );
    }

    // Filter by Search Query
    const query = appliedQuery.trim().toLowerCase();
    if (query) {
      result = result.filter((campsite) => {
        const haystack = [
          campsite.name,
          campsite.location,
          campsite.province,
          campsite.district,
          campsite.type,
          campsite.description,
          typeof campsite.tags === 'string' ? campsite.tags : campsite.tags?.join(" "),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return haystack.includes(query);
      });
    }

    return result;
  }, [allCampsites, appliedQuery, activeCategory]);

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
        className="px-4 sm:px-8 pb-16 mt-6" 
      >
        {/* Removed Hero Header Section to standardize across pages */}
        <SearchBar query={searchInput} onQueryChange={setSearchInput} onSearch={handleSearch} />
        <CategoryPills activeCategory={activeCategory} onSelectCategory={setActiveCategory} />
        <FeaturedSection campsites={filteredCampsites} />
        <NearbySection campsites={filteredCampsites} />
      </motion.div>
    </AppLayout>
  );
}