import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f4f6f1] flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl rounded-3xl border border-emerald-100 bg-white p-8 shadow-xl shadow-emerald-950/5 text-center"
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
          <Compass size={24} />
        </div>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">
          Page not found
        </p>
        <h1 className="mt-3 text-3xl font-black text-gray-900">
          The trail you’re looking for doesn’t exist.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-gray-600">
          The page may have moved or the link is outdated. Head back to the main trail and keep exploring.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3A7D44] to-[#2D5A27] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/15 transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft size={16} />
          Return home
        </Link>
      </motion.div>
    </div>
  );
}
