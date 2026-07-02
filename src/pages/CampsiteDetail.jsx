import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Star, Bell, User, Search, Droplets, Users, Flame,
  WifiOff, Car, Bookmark, CloudSun, Camera, ArrowLeft,
} from "lucide-react";
import { fetchCampsiteById } from "../services/campService";
import { fadeUp, staggerContainer, viewport } from "../utils/animations";

function NavBar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 px-4 sm:px-6 py-3 flex items-center gap-4 sm:gap-8"
    >
      <Link to="/" className="font-bold text-lg text-gray-900 tracking-tight flex-shrink-0">CampMate</Link>
      <div className="hidden sm:flex items-center gap-6 text-sm font-medium">
        {["Discover", "Trips", "Feed", "Checklist"].map((item) => (
          <Link
            key={item}
            to={item === "Discover" ? "/discover" : item === "Trips" ? "/trips" : item === "Feed" ? "/community" : "/checklists"}
            className={`pb-0.5 transition-colors ${item === "Discover" ? "text-gray-900 border-b-2 border-gray-900" : "text-gray-400 hover:text-gray-700"}`}
          >
            {item}
          </Link>
        ))}
      </div>
      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <div className="hidden md:flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 w-44 lg:w-52">
          <Search size={14} className="text-gray-400" />
          <span className="text-sm text-gray-400">Search campsites...</span>
        </div>
        <button className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors" aria-label="Notifications">
          <Bell size={18} className="text-gray-600" />
        </button>
        <button className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 transition-colors" aria-label="User menu">
          <User size={18} className="text-gray-600" />
        </button>
      </div>
    </motion.nav>
  );
}

function Hero({ campsite }) {
  if (!campsite) return null;
  return (
    <div className="relative h-[400px] sm:h-[520px] mt-[53px] overflow-hidden">
      <img
        src={campsite.image || "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&q=90"}
        alt={campsite.name}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute bottom-0 left-0 right-0 px-4 sm:px-8 pb-8"
      >
        <Link to="/discover" className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm mb-4 transition-colors">
          <ArrowLeft size={14} /> Back to Discover
        </Link>
        <div className="flex items-center gap-3 mb-3 flex-wrap">
          <span className="bg-emerald-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {campsite.difficulty || "Moderate"}
          </span>
          <div className="flex items-center gap-1.5">
            <Star size={14} className="text-amber-400 fill-amber-400" />
            <span className="text-white text-sm font-medium">
              {campsite.rating} <span className="text-white/70">({campsite.review_count || campsite.reviewCount || 0} reviews)</span>
            </span>
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 leading-tight">{campsite.name}</h1>
        <p className="text-white/80 text-sm sm:text-base max-w-xl leading-relaxed">{campsite.description}</p>
        <p className="text-white/70 text-sm mt-2">{campsite.location || "Sri Lanka"} • {campsite.province || "Island escape"}</p>
      </motion.div>
    </div>
  );
}

function WeatherCard({ campsite }) {
  if (!campsite) return null;
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-primary text-white rounded-2xl p-5">
      <div className="flex items-start justify-between mb-1">
        <div>
          <p className="font-semibold text-base">Weather</p>
          <p className="text-white/60 text-xs mt-0.5">{campsite.weather_location || campsite.location || "Sri Lanka"}</p>
        </div>
        <CloudSun size={22} className="text-white/70 mt-0.5" />
      </div>
      <div className="mt-4 mb-5">
        <span className="text-5xl sm:text-6xl font-light">{campsite.weatherTemp || 20}°</span>
        <span className="text-white/60 text-lg ml-1">C</span>
      </div>
      <div className="border-t border-white/10 pt-4 space-y-2.5">
        {[
          { label: "Conditions", value: campsite.weatherConditions || "Temperate & calm" },
          { label: "Wind", value: campsite.weatherWind || "12 km/h" },
          { label: "Humidity", value: campsite.weatherHumidity || "70%" },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between items-center">
            <span className="text-white/50 text-sm">{label}</span>
            <span className="text-white text-sm font-medium">{value}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function BookingCard({ campsite }) {
  const [saved, setSaved] = useState(false);
  if (!campsite) return null;
  const formatPrice = (value) =>
    new Intl.NumberFormat("en-LK", { style: "currency", currency: "LKR", maximumFractionDigits: 0 }).format(value || 0);

  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mt-4">
      <div className="flex items-baseline justify-between mb-4">
        <div>
          <span className="text-2xl sm:text-3xl font-bold text-gray-900">{formatPrice(campsite.price)}</span>
          <span className="text-gray-400 text-sm ml-1">/ night</span>
        </div>
        <span className="text-emerald-600 text-sm font-medium bg-emerald-50 px-2.5 py-1 rounded-full">Available</span>
      </div>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3.5 rounded-xl transition-colors mb-3"
      >
        Join Trip
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setSaved(!saved)}
        className={`w-full border font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 ${
          saved ? "border-primary bg-primary/5 text-primary" : "border-gray-200 text-gray-700 hover:border-gray-400"
        }`}
      >
        <Bookmark size={16} className={saved ? "fill-primary text-primary" : ""} />
        {saved ? "Saved" : "Save Location"}
      </motion.button>
      <div className="mt-5 pt-5 border-t border-gray-100">
        <p className="text-gray-400 text-xs uppercase tracking-wider font-medium mb-3">Distance from you</p>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
            <Car size={16} className="text-emerald-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">{campsite.distance || "Accessible by road"}</p>
            <p className="text-xs text-gray-400">{campsite.location || "Sri Lanka"}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function FacilityIcon({ icon: Icon, label }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="bg-white border border-gray-100 rounded-xl p-4 flex flex-col items-center gap-2.5 shadow-sm card-shadow-hover">
      <Icon size={22} className="text-emerald-600" />
      <span className="text-xs text-gray-600 font-medium text-center leading-tight">{label}</span>
    </motion.div>
  );
}

function ReviewCard({ review }) {
  return (
    <div className="flex gap-4 py-5 border-b border-gray-100 last:border-0">
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
        style={{ backgroundColor: review.avatar_bg || "#4a6741" }}
      >
        {review.avatar || review.name?.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1 flex-wrap gap-1">
          <span className="font-semibold text-sm text-gray-900">{review.name}</span>
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={12} className={i <= review.rating ? "text-amber-400 fill-amber-400" : "text-gray-300 fill-gray-200"} />
            ))}
          </div>
        </div>
        <p className="text-sm text-gray-600 italic leading-relaxed mb-2">&ldquo;{review.comment || review.text}&rdquo;</p>
        <span className="text-xs text-gray-400">{review.time}</span>
      </div>
    </div>
  );
}

function Gallery({ images }) {
  const imgs = Array.isArray(images) && images.length
    ? images.map((src, index) => ({ id: index + 1, src: typeof src === "string" ? src : src.src || src.url }))
    : Array.from({ length: 4 }, (_, i) => ({
        id: i + 1,
        src: `https://images.unsplash.com/photo-${["1448375240586-882707db888b", "1504280390367-361c6d9f38f4", "1464822759023-fed622ff2c3b", "1510312305653-8ed496efae75"][i]}?w=600&q=80`,
      }));
  return (
    <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="mt-8 sm:mt-12">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Explore the Valley</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 grid-rows-[auto] sm:grid-rows-2 gap-3 min-h-[200px] sm:h-[380px]">
        <div className="row-span-1 sm:row-span-2 rounded-2xl overflow-hidden min-h-[150px]">
          <img src={imgs[0].src} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        </div>
        {imgs.slice(1, 3).map((img) => (
          <div key={img.id} className="rounded-2xl overflow-hidden min-h-[100px] sm:min-h-0">
            <img src={img.src} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
        ))}
        <div className="rounded-2xl overflow-hidden min-h-[100px] sm:min-h-0">
          <img src={imgs[3]?.src} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        </div>
        <div className="rounded-2xl overflow-hidden bg-primary flex flex-col items-center justify-center cursor-pointer hover:bg-primary-dark transition-colors group min-h-[100px]">
          <Camera size={24} className="text-white/60 group-hover:text-white transition-colors mb-2" />
          <span className="text-white text-sm font-medium">View all photos</span>
        </div>
      </div>
    </motion.section>
  );
}

function FacilitiesGrid({ facilities }) {
  const iconMap = { droplets: Droplets, users: Users, flame: Flame, "wifi-off": WifiOff, wifi: CloudSun };
  const items = facilities?.length ? facilities : [];
  const displayItems = items.length > 0
    ? items.map((f) => ({ ...f, icon: typeof f.icon === "string" ? (iconMap[f.icon] || Droplets) : (f.icon || Droplets) }))
    : [
        { icon: Droplets, label: "Potable Water" },
        { icon: Users, label: "Clean Toilets" },
        { icon: Flame, label: "Fire Pits" },
        { icon: WifiOff, label: "No Signal" },
      ];

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="grid grid-cols-2 sm:grid-cols-4 gap-3"
    >
      {displayItems.map((f) => (
        <motion.div key={f.label} variants={fadeUp}>
          <FacilityIcon icon={f.icon} label={f.label} />
        </motion.div>
      ))}
    </motion.div>
  );
}

export default function CampsiteDetail() {
  const { id } = useParams();
  const [campsite, setCampsite] = useState(null);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchCampsiteById(id).then((data) => {
      setCampsite(data);
      setReviews(data?.reviews || []);
    }).catch(() => {
      setCampsite(null);
      setReviews([]);
    });
  }, [id]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-gray-50 font-sans"
    >
      <NavBar />
      <Hero campsite={campsite} />
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
        }}
        className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 lg:gap-8 items-start">
          <div className="flex flex-col gap-6">
            <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-7">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">About this Location</h2>
              <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">{campsite?.description}</p>
              <div className="grid sm:grid-cols-2 gap-3 mb-5">
                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-[11px] uppercase tracking-wider text-gray-400">Region</p>
                  <p className="text-sm font-semibold text-gray-900">{campsite?.location || "Sri Lanka"}</p>
                </div>
                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-[11px] uppercase tracking-wider text-gray-400">Best Season</p>
                  <p className="text-sm font-semibold text-gray-900">{campsite?.bestSeason || "Year-round"}</p>
                </div>
                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-[11px] uppercase tracking-wider text-gray-400">Elevation</p>
                  <p className="text-sm font-semibold text-gray-900">{campsite?.elevation || "Varies"}</p>
                </div>
                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-[11px] uppercase tracking-wider text-gray-400">National Park</p>
                  <p className="text-sm font-semibold text-gray-900">{campsite?.nationalPark || "Protected landscape"}</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{campsite?.wildlifeInfo || "The surrounding environment is rich with endemic flora and wildlife, making it ideal for slow travel and outdoor discovery."}</p>
              <div className="mt-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Facilities</h3>
                <FacilitiesGrid facilities={campsite?.facilities || []} />
              </div>
            </motion.section>

            <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-7">
              <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Camper Reviews</h2>
                <button className="text-emerald-600 text-sm font-medium hover:underline">Write a Review</button>
              </div>
              <div>
                {(reviews || []).length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="text-gray-400 text-sm">No reviews yet. Be the first to share your experience!</p>
                  </div>
                ) : (
                  reviews.map((r) => <ReviewCard key={r.id} review={r} />)
                )}
              </div>
            </motion.section>

            <Gallery images={campsite?.gallery || []} />
          </div>

          <div className="lg:sticky lg:top-20">
            <WeatherCard campsite={campsite} />
            <BookingCard campsite={campsite} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
