import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import HomeNavbar from "../components/layout/HomeNavbar";
import Footer from "../components/layout/Footer";
import { paidCampsites } from "../data/sriLankaCamping";
import { fadeUp, viewport } from "../utils/animations";

export default function PaidCampsitesPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-[#f7faf6]">
      <HomeNavbar />
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-28">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#3A7D44]">Paid Campsites</p>
          <h1 className="mt-2 text-3xl font-black text-gray-900 sm:text-4xl">Comfort-first camping and glamping stays</h1>
          <p className="mt-3 max-w-2xl text-sm text-gray-600 sm:text-base">Explore private campsites, eco lodges, luxury camping, and glamping experiences across Sri Lanka with facilities, bookings, and gallery previews.</p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {paidCampsites.map((site) => (
            <motion.article key={site.id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport} whileHover={{ y: -6, scale: 1.01 }} className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
              <img src={site.image} alt={site.name} className="h-48 w-full object-cover" />
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">{site.name}</h2>
                    <p className="text-sm text-gray-500">{site.district}, {site.province}</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-sm font-semibold text-[#3A7D44]">LKR {site.price.toLocaleString()}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{site.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {site.facilities.map((facility) => (
                    <span key={facility} className="rounded-full bg-[#E8F5E9] px-2.5 py-1 text-[11px] font-semibold text-[#2D5A27]">{facility}</span>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    <span className="text-sm font-semibold text-gray-900">{site.rating.toFixed(1)}</span>
                    <span className="text-sm text-gray-400">({site.reviewsCount} reviews)</span>
                  </div>
                  <div className="flex gap-2">
                    <a href={site.website} target="_blank" rel="noreferrer" className="rounded-full border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 hover:border-[#3A7D44] hover:text-[#3A7D44]">Website</a>
                    <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="rounded-full bg-[#3A7D44] px-3 py-2 text-sm font-semibold text-white hover:bg-[#2D5A27]">Book</a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
      <Footer />
    </motion.div>
  );
}
