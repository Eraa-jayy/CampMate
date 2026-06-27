import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Star,
  Bell,
  User,
  Search,
  Droplets,
  Users,
  Flame,
  WifiOff,
  Car,
  Bookmark,
  CloudSun,
  Wind,
  Thermometer,
  Camera,
  ChevronRight,
} from "lucide-react";

// ─── Mock Data ───────────────────────────────────────────────────────────────

const campsite = {
  name: "Pine Whisper Valley",
  difficulty: "Moderate",
  rating: 4.9,
  reviewCount: 124,
  description:
    "Located in the heart of the Olympic National Park, this secluded spot offers direct access to the Whispering Creek and panoramic ridge views.",
  about:
    "Experience the tranquility of a high-altitude meadow surrounded by ancient evergreens. Pine Whisper Valley is a premier destination for those seeking both solitude and adventure. The site features well-maintained pathways leading to a hidden waterfall just 1.5 miles from the trailhead.",
  about2:
    "Perfect for wildlife enthusiasts, the valley is home to elk herds and a diverse array of bird species. Evenings are clear and ideal for stargazing away from city lights.",
  price: 25,
  available: true,
  distance: "2h 45m drive",
  distanceFrom: "From Seattle, WA",
  recommendedFor: ["Backpackers", "Wildlife Photographers"],
};

const weather = {
  location: "Olympic National Park",
  temp: 14,
  conditions: "Partly Cloudy",
  wind: "12 km/h NW",
  humidity: "65%",
};

const facilities = [
  { icon: Droplets, label: "Potable Water" },
  { icon: Users, label: "Clean Toilets" },
  { icon: Flame, label: "Fire Pits" },
  { icon: WifiOff, label: "No Signal" },
];

const reviews = [
  {
    id: 1,
    name: "Marcus Thorne",
    rating: 4,
    avatar: "MT",
    avatarBg: "#4a6741",
    comment:
      "Absolutely breathtaking. The morning mist over the creek is something I'll never forget. Highly recommend the ridge trail for sunset.",
    time: "2 days ago",
  },
  {
    id: 2,
    name: "Sarah J.",
    rating: 5,
    avatar: "SJ",
    avatarBg: "#7a5c3e",
    comment:
      "Well worth the hike. The facilities were clean and the location is very peaceful. Make sure to bring warm gear as it gets chilly at night.",
    time: "1 week ago",
  },
];

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80",
    span: "large",
    alt: "Forest river",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80",
    span: "small",
    alt: "Campfire at night",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
    span: "small",
    alt: "Mountain peak",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=600&q=80",
    span: "small",
    alt: "Hiking boots",
  },
  {
    id: 5,
    src: null,
    span: "small",
    alt: "View all photos",
    isViewAll: true,
    count: 42,
  },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 px-6 py-3 flex items-center gap-8">
      <span className="font-bold text-lg text-gray-900 tracking-tight">
        CampMate
      </span>
      <div className="flex items-center gap-6 text-sm font-medium">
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
      <div className="ml-auto flex items-center gap-3">
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 w-52">
          <Search size={14} className="text-gray-400" />
          <span className="text-sm text-gray-400">Search campsites...</span>
        </div>
        <button className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
          <Bell size={18} className="text-gray-600" />
        </button>
        <button className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 transition-colors">
          <User size={18} className="text-gray-600" />
        </button>
      </div>
    </nav>
  );
}

function StarRating({ rating, size = 14 }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={i <= rating ? "text-amber-400 fill-amber-400" : "text-gray-300 fill-gray-200"}
        />
      ))}
    </div>
  );
}

function Hero() {
  return (
    <div className="relative h-[520px] mt-[53px] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&q=90"
        alt="Pine Whisper Valley"
        className="w-full h-full object-cover"
      />
      {/* gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* content */}
      <div className="absolute bottom-0 left-0 right-0 px-8 pb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="bg-[#2d5a27] text-white text-xs font-semibold px-3 py-1 rounded-full">
            {campsite.difficulty}
          </span>
          <div className="flex items-center gap-1.5">
            <Star size={14} className="text-amber-400 fill-amber-400" />
            <span className="text-white text-sm font-medium">
              {campsite.rating}{" "}
              <span className="text-white/70">
                ({campsite.reviewCount} reviews)
              </span>
            </span>
          </div>
        </div>
        <h1 className="text-5xl font-bold text-white mb-3 leading-tight">
          {campsite.name}
        </h1>
        <p className="text-white/80 text-base max-w-xl leading-relaxed">
          {campsite.description}
        </p>
      </div>
    </div>
  );
}

function WeatherCard() {
  return (
    <div className="bg-[#1e3a1a] text-white rounded-2xl p-5">
      <div className="flex items-start justify-between mb-1">
        <div>
          <p className="font-semibold text-base">Weather</p>
          <p className="text-white/60 text-xs mt-0.5">{weather.location}</p>
        </div>
        <CloudSun size={22} className="text-white/70 mt-0.5" />
      </div>
      <div className="mt-4 mb-5">
        <span className="text-6xl font-light">{weather.temp}°</span>
        <span className="text-white/60 text-lg ml-1">C</span>
      </div>
      <div className="border-t border-white/10 pt-4 space-y-2.5">
        {[
          { label: "Conditions", value: weather.conditions },
          { label: "Wind", value: weather.wind },
          { label: "Humidity", value: weather.humidity },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between items-center">
            <span className="text-white/50 text-sm">{label}</span>
            <span className="text-white text-sm font-medium">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BookingCard() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mt-4">
      <div className="flex items-baseline justify-between mb-4">
        <div>
          <span className="text-3xl font-bold text-gray-900">
            ${campsite.price}
          </span>
          <span className="text-gray-400 text-sm ml-1">/ night</span>
        </div>
        <span className="text-[#3a7d44] text-sm font-medium bg-[#3a7d44]/10 px-2.5 py-1 rounded-full">
          Available
        </span>
      </div>

      <button className="w-full bg-[#1e3a1a] hover:bg-[#2d5a27] text-white font-semibold py-3.5 rounded-xl transition-colors mb-3">
        Join Trip
      </button>
      <button
        onClick={() => setSaved(!saved)}
        className={`w-full border font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 ${
          saved
            ? "border-[#1e3a1a] bg-[#1e3a1a]/5 text-[#1e3a1a]"
            : "border-gray-200 text-gray-700 hover:border-gray-400"
        }`}
      >
        <Bookmark
          size={16}
          className={saved ? "fill-[#1e3a1a] text-[#1e3a1a]" : ""}
        />
        {saved ? "Saved" : "Save Location"}
      </button>

      <div className="mt-5 pt-5 border-t border-gray-100">
        <p className="text-gray-400 text-xs uppercase tracking-wider font-medium mb-3">
          Distance from you
        </p>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#3a7d44]/10 flex items-center justify-center flex-shrink-0">
            <Car size={16} className="text-[#3a7d44]" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">
              {campsite.distance}
            </p>
            <p className="text-xs text-gray-400">{campsite.distanceFrom}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-400 mb-1.5">Recommended for:</p>
        <p className="text-sm text-gray-900 font-medium">
          {campsite.recommendedFor.join(", ")}
        </p>
      </div>
    </div>
  );
}

function FacilityIcon({ icon: Icon, label }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-4 flex flex-col items-center gap-2.5 shadow-sm hover:shadow-md transition-shadow">
      <Icon size={22} className="text-[#3a7d44]" />
      <span className="text-xs text-gray-600 font-medium text-center leading-tight">
        {label}
      </span>
    </div>
  );
}

function ReviewCard({ review }) {
  return (
    <div className="flex gap-4 py-5 border-b border-gray-100 last:border-0">
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
        style={{ backgroundColor: review.avatarBg }}
      >
        {review.avatar}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="font-semibold text-sm text-gray-900">
            {review.name}
          </span>
          <StarRating rating={review.rating} size={12} />
        </div>
        <p className="text-sm text-gray-600 italic leading-relaxed mb-2">
          "{review.comment}"
        </p>
        <span className="text-xs text-gray-400">{review.time}</span>
      </div>
    </div>
  );
}

function Gallery() {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Explore the Valley
      </h2>
      <div className="grid grid-cols-3 grid-rows-2 gap-3 h-[380px]">
        {/* Large image – spans 2 rows on the left */}
        <div className="row-span-2 rounded-2xl overflow-hidden">
          <img
            src={galleryImages[0].src}
            alt={galleryImages[0].alt}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Top-right two */}
        {[galleryImages[1], galleryImages[2]].map((img) => (
          <div key={img.id} className="rounded-2xl overflow-hidden">
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))}

        {/* Bottom-right two */}
        <div className="rounded-2xl overflow-hidden">
          <img
            src={galleryImages[3].src}
            alt={galleryImages[3].alt}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="rounded-2xl overflow-hidden bg-[#1e3a1a] flex flex-col items-center justify-center cursor-pointer hover:bg-[#2d5a27] transition-colors group">
          <Camera size={24} className="text-white/60 group-hover:text-white transition-colors mb-2" />
          <span className="text-white text-sm font-medium">
            View all {galleryImages[4].count} photos
          </span>
        </div>
      </div>
    </section>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function CampsiteDetail() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <NavBar />
      <Hero />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-start">
          {/* ── Left column ── */}
          <div>
            {/* About */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                About this Location
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                {campsite.about}
              </p>
              <p className="text-gray-600 leading-relaxed text-sm">
                {campsite.about2}
              </p>

              {/* Facilities */}
              <div className="mt-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Facilities
                </h3>
                <div className="grid grid-cols-4 gap-3">
                  {facilities.map(({ icon, label }) => (
                    <FacilityIcon key={label} icon={icon} label={label} />
                  ))}
                </div>
              </div>
            </section>

            {/* Reviews */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7 mt-6">
              <div className="flex items-center justify-between mb-1">
                <h2 className="text-2xl font-bold text-gray-900">
                  Camper Reviews
                </h2>
                <button className="text-[#3a7d44] text-sm font-medium hover:underline">
                  Write a Review
                </button>
              </div>
              <div>
                {reviews.map((r) => (
                  <ReviewCard key={r.id} review={r} />
                ))}
              </div>
            </section>

            {/* Gallery */}
            <Gallery />
          </div>

          {/* ── Right column ── */}
          <div className="lg:sticky lg:top-20">
            <WeatherCard />
            <BookingCard />
          </div>
        </div>
      </div>
    </div>
  );
}
