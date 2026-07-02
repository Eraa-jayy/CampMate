import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Heart, MessageCircle, Share2, Bookmark, Camera, Filter, Plus,
  ChevronDown,
} from "lucide-react";
import AppLayout from "../components/layout/AppLayout";
import { fetchPosts, fetchExplorers, fetchFeaturedPost } from "../services/api";
import { fadeUp, staggerContainer, viewport } from "../utils/animations";

const fallbackPost = (id, overrides = {}) => ({
  id,
  img: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=900&q=80",
  author: "Explorer",
  avatar: "EX",
  avatarBg: "#4a6741",
  location: "Sri Lanka",
  time: "2 days ago",
  title: "Adventure Awaits",
  body: "Exploring the great outdoors and connecting with nature.",
  likes: 42,
  comments: 7,
  ...overrides,
});

const fallbackExplorers = [
  { id: 1, name: "Nadeesha Perera", handle: "@nadeeshaexplores", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80" },
  { id: 2, name: "Kasun Fernando", handle: "@kasunhikes", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80" },
  { id: 3, name: "Dilani Wickramasinghe", handle: "@dilanicamper", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80" },
  { id: 4, name: "Ruwan Jayasuriya", handle: "@ruwanoutdoor", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80" },
];

function Avatar({ initials, bg, src, size = 32 }) {
  if (src) {
    return (
      <div className="rounded-full overflow-hidden flex-shrink-0" style={{ width: size, height: size }}>
        <img src={src} alt="" className="w-full h-full object-cover" />
      </div>
    );
  }
  return (
    <div
      className="rounded-full flex items-center justify-center text-white font-bold flex-shrink-0"
      style={{ width: size, height: size, backgroundColor: bg || "#4a6741", fontSize: `${Math.max(10, size * 0.35)}px` }}
    >
      {initials || "?"}
    </div>
  );
}

function LikeButton({ count, postId }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(count);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <button
      onClick={handleLike}
      className={`flex items-center gap-1.5 text-sm transition-colors ${liked ? "text-red-500" : "text-gray-500 hover:text-red-400"}`}
    >
      <Heart size={15} className={liked ? "fill-red-500" : ""} />
      <span className="text-xs font-medium">{likeCount}</span>
    </button>
  );
}

function FeaturedPost({ post }) {
  if (!post) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="relative rounded-2xl overflow-hidden h-[280px] sm:h-[320px] cursor-pointer group"
    >
      <img src={post.img || "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=900&q=80"} alt="" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-3">
          <Avatar initials={post.avatar} bg={post.avatar_bg || post.avatarBg} size={28} />
          <div className="text-xs">
            <span className="text-white font-semibold">{post.author}</span>
            <span className="text-white/50"> &bull; {post.location} &bull; {post.time}</span>
          </div>
        </div>
        <h2 className="text-white text-lg sm:text-xl font-bold leading-tight mb-2">{post.title}</h2>
        <p className="text-white/75 text-sm leading-relaxed mb-4 max-w-2xl">{post.body}</p>
        <div className="flex items-center gap-5">
          <LikeButton count={post.likes} postId={post.id} />
          <button className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors">
            <MessageCircle size={15} /><span className="text-xs font-medium">{post.comments}</span>
          </button>
          <button className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors">
            <Share2 size={15} /><span className="text-xs font-medium">Share</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function GridPost({ post }) {
  if (!post) return null;
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden cursor-pointer card-shadow-hover">
      <div className="relative h-[180px] sm:h-[200px] overflow-hidden">
        <img src={post.img} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        {post.badge && (
          <span className="absolute top-3 right-3 bg-black/60 text-white text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-sm">
            {post.badge}
          </span>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <Avatar initials={post.avatar} bg={post.avatar_bg || post.avatarBg} size={28} />
          <div className="min-w-0">
            <p className="text-xs font-semibold text-gray-900 truncate">{post.author}</p>
            <p className="text-[10px] text-gray-400 truncate">{post.location} &bull; {post.time}</p>
          </div>
        </div>
        <p className="text-xs text-gray-600 leading-relaxed mb-3 line-clamp-2">{post.body}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <LikeButton count={post.likes} postId={post.id} />
            <button className="flex items-center gap-1.5 text-gray-400 hover:text-gray-600 transition-colors">
              <MessageCircle size={13} /><span className="text-xs">{post.comments}</span>
            </button>
          </div>
          <button className="text-gray-300 hover:text-gray-600 transition-colors">
            <Bookmark size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function RisingExplorers({ explorers }) {
  const [followed, setFollowed] = useState({});
  const toggle = (id) => setFollowed((f) => ({ ...f, [id]: !f[id] }));
  const items = explorers?.length ? explorers : fallbackExplorers;
  if (!items.length) return null;

  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-primary rounded-2xl p-5 sm:p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-white font-bold text-base">Rising Explorers</h3>
        <button className="text-white/60 hover:text-white text-xs font-medium transition-colors">View All</button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {items.map((e) => (
          <div key={e.id} className="bg-white/10 rounded-xl p-3 flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/20">
              <img src={e.img} alt={e.name} className="w-full h-full object-cover" />
            </div>
            <div className="text-center min-w-0">
              <p className="text-white text-xs font-semibold leading-tight truncate">{e.name}</p>
              <p className="text-white/50 text-[10px] truncate">{e.handle}</p>
            </div>
            <button
              onClick={() => toggle(e.id)}
              className={`w-full text-xs font-semibold py-1.5 rounded-lg transition-colors ${
                followed[e.id] ? "bg-emerald-600 text-white" : "bg-white text-primary hover:bg-gray-100"
              }`}
            >
              {followed[e.id] ? "Following" : "Follow"}
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function BottomPost({ post }) {
  if (!post) return null;
  const tags = post.tags || [];
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="h-[250px] sm:h-[320px] overflow-hidden">
        <img src={post.img} alt="" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500" />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2.5">
            <Avatar initials={post.avatar} bg={post.avatar_bg || post.avatarBg} size={32} />
            <div>
              <p className="text-sm font-semibold text-gray-900">{post.author}</p>
              <p className="text-xs text-gray-400">{post.location}</p>
            </div>
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {tags.map((tag) => (
              <span key={tag} className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{post.title}</h2>
        <p className="text-sm text-gray-500 leading-relaxed mb-4">{post.body}</p>
        <div className="flex items-center gap-5">
          <LikeButton count={post.likes} postId={post.id} />
          <button className="flex items-center gap-1.5 text-gray-400 hover:text-gray-600 transition-colors">
            <MessageCircle size={15} /><span className="text-xs font-medium">{post.comments}</span>
          </button>
          <button className="flex items-center gap-1.5 text-gray-400 hover:text-gray-600 transition-colors">
            <Share2 size={15} /><span className="text-xs font-medium">Share</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function CommunityPage() {
  const [posts, setPosts] = useState([]);
  const [explorers, setExplorers] = useState([]);
  const [featured, setFeatured] = useState(null);

  useEffect(() => {
    fetchPosts().then(setPosts).catch(() => {
      setPosts([
        fallbackPost(1, {
          author: "Nadeesha Perera",
          avatar: "NP",
          location: "Ella, Uva",
          time: "3 hours ago",
          title: "Sunrise Over Ella Rock",
          body: "Woke up at 4:30am for the climb and it was completely worth it. Mist rolling through the valley below.",
          likes: 89,
          comments: 12,
          badge: "HOT",
        }),
        fallbackPost(2, {
          author: "Kasun Fernando",
          avatar: "KF",
          location: "Knuckles Range",
          time: "1 day ago",
          title: "Cloud Forest Trek",
          body: "The trail through the Knuckles was misty and cool the whole way. Spotted a purple-faced langur near the summit.",
          likes: 56,
          comments: 8,
        }),
        fallbackPost(3, {
          author: "Dilani Wickramasinghe",
          avatar: "DW",
          location: "Yala National Park",
          time: "2 days ago",
          title: "Dawn Safari Camp",
          body: "Camped just outside the buffer zone and woke up to elephants crossing the track at first light.",
          likes: 73,
          comments: 15,
        }),
        fallbackPost(4, {
          author: "Ruwan Jayasuriya",
          avatar: "RJ",
          location: "Horton Plains",
          time: "3 days ago",
          title: "World's End at Sunrise",
          body: "The 4km trek to World's End before the clouds roll in is one of the best short hikes on the island. Freezing but unforgettable.",
          likes: 124,
          comments: 23,
          tags: ["EPIC", "CHALLENGE"],
        }),
      ]);
    });
    fetchExplorers().then(setExplorers).catch(() => setExplorers(fallbackExplorers));
    fetchFeaturedPost().then(setFeatured).catch(() => {});
  }, []);

  const gridPosts = posts.slice(1, 3);
  const bottomPost = posts[3];

  return (
    <AppLayout>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="px-4 sm:px-8 pb-16"
      >
        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row sm:items-start justify-between mt-6 lg:mt-4 mb-6 gap-4">
          <div>
            <span className="text-xs font-semibold text-primary tracking-wide uppercase">Sri Lanka Community</span>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1 mb-1">Community Feed</h1>
            <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
              See what fellow explorers are up to across the island and get inspired for your next adventure.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <button className="flex items-center gap-2 border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium px-4 py-2 rounded-full transition-colors shadow-sm">
              <Filter size={13} />Filter
            </button>
            <button className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors shadow-sm">
              <Plus size={14} />Share Story
            </button>
          </div>
        </motion.div>

        <FeaturedPost post={featured || posts[0]} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
          {gridPosts.map((p) => p ? <GridPost key={p.id} post={p} /> : null)}
        </div>

        <div className="mt-5"><RisingExplorers explorers={explorers} /></div>
        <div className="mt-5">{bottomPost ? <BottomPost post={bottomPost} /> : null}</div>

        <motion.div variants={fadeUp} className="flex justify-center mt-8">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-semibold px-6 py-3 rounded-full transition-colors shadow-sm"
          >
            Explore More Adventures <ChevronDown size={14} />
          </motion.button>
        </motion.div>
      </motion.div>
    </AppLayout>
  );
}