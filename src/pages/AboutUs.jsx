import { motion } from "framer-motion";
import HomeNavbar from "../components/layout/HomeNavbar";
import { MapPin, Compass, Users, Shield } from "lucide-react";
import { fadeUp, staggerContainer, cardHover } from "../utils/animations";

export default function AboutUs() {
  const features = [
    {
      Icon: MapPin,
      title: "Discover Hidden Places",
      desc: "Find unique and unexplored camping destinations easily.",
    },
    {
      Icon: Compass,
      title: "Smart Trip Planning",
      desc: "Plan your outdoor adventures with simple tools.",
    },
    {
      Icon: Users,
      title: "Community Driven",
      desc: "Learn from real campers and their experiences.",
    },
    {
      Icon: Shield,
      title: "Safe Exploration",
      desc: "Get safety insights and travel recommendations.",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#f0f0eb]"
    >
      <HomeNavbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl font-black text-gray-900">
            About CampMate
          </h1>
          <p className="text-gray-600 mt-3 text-sm max-w-2xl mx-auto">
            CampMate is your trusted companion for discovering breathtaking
            camping locations, planning adventures, and connecting with nature.
            We believe outdoor experiences should be simple, safe, and
            unforgettable.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-2 gap-6 mb-12"
        >
          <motion.div
            variants={fadeUp}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
          >
            <h2 className="text-lg font-bold text-gray-900 mb-2">
              Our Mission
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              To make camping accessible to everyone by providing a platform
              where users can discover, plan, and enjoy outdoor experiences
              effortlessly and safely.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
          >
            <h2 className="text-lg font-bold text-gray-900 mb-2">
              Our Vision
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              To become the world's most trusted camping and outdoor discovery
              platform, connecting millions of nature lovers globally.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">
            Why Choose CampMate?
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -6, backgroundColor: "#f0f7f2" }}
                className="bg-white border border-gray-100 rounded-2xl p-5 text-center shadow-sm transition"
              >
                <div className="flex justify-center mb-3 text-[#2d5f2d]">
                  <item.Icon size={22} />
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-500 mt-2">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="bg-[#2d5f2d] text-white rounded-2xl p-8 text-center"
        >
          <h2 className="text-xl font-bold mb-2">
            Built for Nature Lovers
          </h2>
          <p className="text-sm text-green-100 max-w-2xl mx-auto">
            Whether you're a solo traveler, photographer, or adventure seeker,
            CampMate helps you explore nature safely and meaningfully with
            trusted information and real experiences.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
