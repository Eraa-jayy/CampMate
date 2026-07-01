import { motion } from "framer-motion";
import HomeNavbar from "../components/layout/HomeNavbar";
import Footer from "../components/layout/Footer";
import { guides } from "../data/sriLankaCamping";
import { fadeUp, viewport } from "../utils/animations";

export default function GuidesPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-[#f7faf6]">
      <HomeNavbar />
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-28">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#3A7D44]">Camping Guides</p>
          <h1 className="mt-2 text-3xl font-black text-gray-900 sm:text-4xl">Educational guides for responsible camping</h1>
          <p className="mt-3 max-w-2xl text-sm text-gray-600 sm:text-base">Prepare for your next adventure with practical guidelines on gear, safety, ethics, and weather for Sri Lanka’s diverse camping landscapes.</p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {guides.map((guide) => (
            <motion.div key={guide.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3A7D44]">{guide.category}</p>
              <h2 className="mt-2 text-xl font-semibold text-gray-900">{guide.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{guide.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </motion.div>
  );
}
