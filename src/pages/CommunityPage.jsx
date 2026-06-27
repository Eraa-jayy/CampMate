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
  Bell,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Camera,
  Filter,
  Plus,
  ChevronDown,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const navItems = [
  { icon: Compass, label: "Discover", path: "/" },
  { icon: LayoutGrid, label: "Trips", path: "/trips" },
  { icon: BookOpen, label: "Community", path: "/community" },
  { icon: ClipboardList, label: "Checklists", path: "/checklists" },
];

const featuredPost = {
  id: 1,
  author: "Arlo Bennett",
  location: "Zion National Park",
  time: "2h ago",
  avatar: "AB",
  avatarBg: "#4a6741",
  title: "Waking up above the clouds is worth every step of the hike.",
  body: "Spent the night at the West Rim Trail. The temperature dropped to 34 degrees but the view was absolutely worth the shivering. If you're planning this trip, bring extra wool socks!",
  likes: "1.2k",
  comments: 48,
  img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=85",
};

const gridPosts = [
  {
    id: 2,
    author: "Maya Sterling",
    location: "Blue Ridge Mountains",
    time: "5h ago",
    avatar: "MS",
    avatarBg: "#7a5c3e",
    body: "Finally mastered the art of pan-seared trout over an open flame. Secret ingredient? A little wild rosemary found near the stream.",
    likes: 425,
    comments: 12,
    badge: "Gear Talk",
    img: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=600&q=80",
    hasCamera: false,
  },
  {
    id: 3,
    author: "Jamie Rivers",
    location: "Silver Falls State Park",
    time: "8h ago",
    avatar: "JR",
    avatarBg: "#3a6b7a",
    body: "Mist for miles. The hike was muddy but the payoff at the bottom of the falls was purely cinematic. Highly recommend the Trail of Ten Falls.",
    likes: 890,
    comments: 31,
    badge: null,
    img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80",
    hasCamera: true,
  },
];

const explorers = [
  { id: 1, name: "Elena Woods", handle: "@elena_hikes", avatar: "EW", avatarBg: "#4a6741", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" },
  { id: 2, name: "Sam Peterson", handle: "@trail_bound", avatar: "SP", avatarBg: "#5c4a7a", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
  { id: 3, name: "Clara Finch", handle: "@grand_peak", avatar: "CF", avatarBg: "#7a3a3a", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" },
  { id: 4, name: "Marco Polo", handle: "@marco_wild", avatar: "MP", avatarBg: "#3a5a7a", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" },
];

const bottomPost = {
  id: 4,
  author: "Oliver Zhang",
  location: "Moraine Lake, Canada",
  time: "1d ago",
  avatar: "OZ",
  avatarBg: "#2d5a4a",
  title: "Glacial serenity at 5:00 AM.",
  body: "Waking up this early was a challenge, but seeing the lake without a single ripple was meditative. The silence in the Canadian Rockies hits differently in the autumn.",
  likes: "2.4k",
  comments: 102,
  tags: ["ADVENTURE", "WATER SPORTS"],
  img: "https://images.unsplash.com/photo-1542202229-7d93c33f5d07?w=1200&q=85",
};

// ─── Sidebar ─────────────────────────────────────────────────────────────────

function Sidebar() {
  return (
    <aside className="w-[140px] min-h-screen bg-white border-r border-gray-100 flex flex-col px-3 py-6 fixed top-0 left-0 z-40">
      <div className="mb-6">
        <span className="font-bold text-base text-gray-900 tracking-tight">CampMate</span>
      </div>

      {/* Profile */}
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 rounded-full bg-[#4a6741] flex items-center justify-center flex-shrink-0">
          <User size={13} className="text-white" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-gray-900 truncate leading-tight">Explorer Profile</p>
          <p className="text-[10px] text-gray-400 truncate">Level 12 Camper</p>
        </div>
      </div>

      <nav className="flex flex-col gap-0.5 flex-1">
        {navItems.map(({ icon: Icon, label, path }) => (
          <NavLink
            key={label}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-medium transition-all w-full text-left ${
                isActive ? "bg-[#3a7d44]/15 text-[#1e3a1a]" : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={14} className={isActive ? "text-[#3a7d44]" : "text-gray-400"} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <button className="w-full bg-[#1e3a1a] hover:bg-[#2d5a27] text-white text-xs font-bold py-2.5 rounded-xl transition-colors mb-4">
        Plan New Trip
      </button>

      <div className="flex flex-col gap-0.5 border-t border-gray-100 pt-3">
        {[{ icon: Settings, label: "Settings" }, { icon: HelpCircle, label: "Support" }].map(({ icon: Icon, label }) => (
          <button key={label} className="flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs text-gray-400 hover:text-gray-700 hover:bg-gray-50 transition-all w-full text-left">
            <Icon size={13} />
            {label}
          </button>
        ))}
      </div>
    </aside>
  );
}

function TopNav() {
  return (
    <nav className="fixed top-0 left-[140px] right-0 z-30 bg-white border-b border-gray-100 px-8 py-3.5 flex items-center">
      <div className="flex items-center gap-7 text-sm font-medium">
        {["Discover", "Trips", "Feed", "Checklist"].map((item) => (
          <a key={item} href="#" className={`pb-0.5 transition-colors ${item === "Feed" ? "text-gray-900 border-b-2 border-gray-900" : "text-gray-400 hover:text-gray-700"}`}>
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

// ─── Post Components ──────────────────────────────────────────────────────────

function Avatar({ initials, bg, img, size = 8 }) {
  if (img) {
    return (
      <div className={`w-${size} h-${size} rounded-full overflow-hidden flex-shrink-0`}>
        <img src={img} alt={initials} className="w-full h-full object-cover" />
      </div>
    );
  }
  return (
    <div
      className={`w-${size} h-${size} rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
      style={{ backgroundColor: bg }}
    >
      {initials}
    </div>
  );
}

function LikeButton({ count }) {
  const [liked, setLiked] = useState(false);
  return (
    <button onClick={() => setLiked(!liked)} className={`flex items-center gap-1.5 text-sm transition-colors ${liked ? "text-red-500" : "text-gray-500 hover:text-red-400"}`}>
      <Heart size={15} className={liked ? "fill-red-500" : ""} />
      <span className="text-xs font-medium">{count}</span>
    </button>
  );
}

function FeaturedPost({ post }) {
  return (
    <div className="relative rounded-2xl overflow-hidden h-[320px] cursor-pointer group">
      <img src={post.img} alt="" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 p-6">
        {/* Author */}
        <div className="flex items-center gap-2 mb-3">
          <Avatar initials={post.avatar} bg={post.avatarBg} size={7} />
          <div>
            <span className="text-white text-xs font-semibold">{post.author}</span>
            <span className="text-white/50 text-xs"> • {post.location} • {post.time}</span>
          </div>
        </div>
        <h2 className="text-white text-xl font-bold leading-tight mb-2">{post.title}</h2>
        <p className="text-white/75 text-sm leading-relaxed mb-4 max-w-2xl">{post.body}</p>
        <div className="flex items-center gap-5">
          <LikeButton count={post.likes} />
          <button className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors">
            <MessageCircle size={15} />
            <span className="text-xs font-medium">{post.comments}</span>
          </button>
          <button className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors">
            <Share2 size={15} />
            <span className="text-xs font-medium">Share</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function GridPost({ post }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
      {/* Image */}
      <div className="relative h-[200px] overflow-hidden">
        <img src={post.img} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        {post.badge && (
          <span className="absolute top-3 right-3 bg-black/60 text-white text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-sm">
            {post.badge}
          </span>
        )}
        {post.hasCamera && (
          <div className="absolute top-3 right-3 w-7 h-7 bg-black/40 backdrop-blur-sm rounded-lg flex items-center justify-center">
            <Camera size={14} className="text-white" />
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <Avatar initials={post.avatar} bg={post.avatarBg} size={7} />
          <div>
            <p className="text-xs font-semibold text-gray-900">{post.author}</p>
            <p className="text-[10px] text-gray-400">{post.location} • {post.time}</p>
          </div>
        </div>
        <p className="text-xs text-gray-600 leading-relaxed mb-3">{post.body}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <LikeButton count={post.likes} />
            <button className="flex items-center gap-1.5 text-gray-400 hover:text-gray-600 transition-colors">
              <MessageCircle size={13} />
              <span className="text-xs">{post.comments}</span>
            </button>
          </div>
          <button className="text-gray-300 hover:text-gray-600 transition-colors">
            <Bookmark size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

function RisingExplorers() {
  const [followed, setFollowed] = useState({});
  const toggle = (id) => setFollowed((f) => ({ ...f, [id]: !f[id] }));

  return (
    <div className="bg-[#1e3a1a] rounded-2xl p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-white font-bold text-base">Rising Explorers</h3>
        <button className="text-white/60 hover:text-white text-xs font-medium transition-colors">View All</button>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {explorers.map((e) => (
          <div key={e.id} className="bg-white/10 rounded-xl p-3 flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/20">
              <img src={e.img} alt={e.name} className="w-full h-full object-cover" />
            </div>
            <div className="text-center">
              <p className="text-white text-xs font-semibold leading-tight">{e.name}</p>
              <p className="text-white/50 text-[10px]">{e.handle}</p>
            </div>
            <button
              onClick={() => toggle(e.id)}
              className={`w-full text-xs font-semibold py-1.5 rounded-lg transition-colors ${
                followed[e.id]
                  ? "bg-[#3a7d44] text-white"
                  : "bg-white text-[#1e3a1a] hover:bg-gray-100"
              }`}
            >
              {followed[e.id] ? "Following" : "Follow"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function BottomPost({ post }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="h-[320px] overflow-hidden">
        <img src={post.img} alt="" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500" />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <Avatar initials={post.avatar} bg={post.avatarBg} size={8} />
            <div>
              <p className="text-sm font-semibold text-gray-900">{post.author}</p>
              <p className="text-xs text-gray-400">{post.location}</p>
            </div>
          </div>
          <div className="flex gap-1.5">
            {post.tags.map((tag) => (
              <span key={tag} className="text-[10px] font-bold text-[#3a7d44] bg-[#3a7d44]/10 px-2.5 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h2>
        <p className="text-sm text-gray-500 leading-relaxed mb-4">{post.body}</p>
        <div className="flex items-center gap-5">
          <LikeButton count={post.likes} />
          <button className="flex items-center gap-1.5 text-gray-400 hover:text-gray-600 transition-colors">
            <MessageCircle size={15} />
            <span className="text-xs font-medium">{post.comments}</span>
          </button>
          <button className="flex items-center gap-1.5 text-gray-400 hover:text-gray-600 transition-colors">
            <Share2 size={15} />
            <span className="text-xs font-medium">Share</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-[#f0f4f0] font-sans">
      <Sidebar />
      <TopNav />

      <main className="ml-[140px] pt-[53px] px-8 pb-16">
        {/* Header */}
        <div className="flex items-start justify-between mt-8 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Community Feed</h1>
            <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
              See what fellow explorers are up to and get inspired for your next adventure in the wild.
            </p>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <button className="flex items-center gap-2 border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium px-4 py-2 rounded-full transition-colors shadow-sm">
              <Filter size={13} />
              Filter
            </button>
            <button className="flex items-center gap-2 bg-[#1e3a1a] hover:bg-[#2d5a27] text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors shadow-sm">
              <Plus size={14} />
              Share Story
            </button>
          </div>
        </div>

        {/* Featured post */}
        <FeaturedPost post={featuredPost} />

        {/* Grid posts */}
        <div className="grid grid-cols-2 gap-5 mt-5">
          {gridPosts.map((p) => (
            <GridPost key={p.id} post={p} />
          ))}
        </div>

        {/* Rising Explorers */}
        <div className="mt-5">
          <RisingExplorers />
        </div>

        {/* Bottom post */}
        <div className="mt-5">
          <BottomPost post={bottomPost} />
        </div>

        {/* Load more */}
        <div className="flex justify-center mt-8">
          <button className="flex items-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-semibold px-6 py-3 rounded-full transition-colors shadow-sm">
            Explore More Adventures
            <ChevronDown size={14} />
          </button>
        </div>
      </main>
    </div>
  );
}