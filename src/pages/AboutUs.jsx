import { motion } from "framer-motion";
import HomeNavbar from "../components/layout/HomeNavbar";
import Footer from "../components/layout/Footer";
import { MapPin, Compass, Users, Shield, Sparkles } from "lucide-react";
import { fadeUp, staggerContainer } from "../utils/animations";

export default function AboutUs() {
  const features = [
    {
      Icon: MapPin,
      title: "Discover Hidden Places",
      desc: "Explore lesser-known camps in the Central Highlands, rainforests, and coastal regions.",
    },
    {
      Icon: Compass,
      title: "Plan Around Seasons",
      desc: "Choose the right timing for mountain treks, beach stays, and wildlife viewing.",
    },
    {
      Icon: Users,
      title: "Local Insight",
      desc: "Learn from travelers and guides who know Sri Lanka's landscapes intimately.",
    },
    {
      Icon: Shield,
      title: "Responsible Exploration",
      desc: "Travel with practical advice that respects nature, protected areas, and local communities.",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#f0f0eb]"
    >
      <HomeNavbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
            <Sparkles size={14} />
            About CampMate
          </div>
          <h1 className="text-3xl font-black text-gray-900">
            A calmer way to explore Sri Lanka's wild beauty.
          </h1>
          <p className="text-gray-600 mt-3 text-sm max-w-2xl mx-auto">
            CampMate is your trusted companion for discovering eco-friendly camping, scenic trails, and immersive nature escapes across Sri Lanka—from cloud forests and mountains to serene beaches.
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
              To make responsible travel easier by helping visitors discover meaningful camping experiences across Sri Lanka's national parks, highlands, and coastal landscapes.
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
              To become Sri Lanka's most trusted platform for eco-tourism, conservation-minded adventure, and nature-led stays.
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
            Whether you're a solo traveler, wildlife photographer, or weekend explorer, CampMate helps you experience Sri Lanka's wild beauty with thoughtful planning and trusted local insight.
          </p>
        </motion.div>
      </div>

      <Footer />
    </motion.div>
  );
}
