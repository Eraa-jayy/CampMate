import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Send, MessageCircle } from "lucide-react";
import { useState } from "react";
import HomeNavbar from "../components/layout/HomeNavbar";
import Footer from "../components/layout/Footer";
import { fadeUp, staggerContainer, buttonHover } from "../utils/animations";

export default function ContactUs() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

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
          className="text-center mb-10"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
            <MessageCircle size={14} />
            Get in touch
          </div>
          <h1 className="text-3xl font-black text-gray-900">
            Contact CampMate Sri Lanka
          </h1>
          <p className="text-gray-600 mt-2 text-sm max-w-xl mx-auto">
            Have questions about eco-camping, wildlife escapes, or the best regions to explore? We're here to help you plan a responsible Sri Lanka adventure.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid lg:grid-cols-2 gap-8"
        >
          <motion.div
            variants={fadeUp}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
          >
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Send us a message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-[#3A7D44] focus:ring-2 focus:ring-[#3A7D44]/20"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-[#3A7D44] focus:ring-2 focus:ring-[#3A7D44]/20"
                required
              />
              <textarea
                name="message"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                rows="5"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-[#3A7D44] focus:ring-2 focus:ring-[#3A7D44]/20"
                required
              />
              <motion.button
                {...buttonHover}
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#2d5f2d] text-white py-3 rounded-xl font-semibold hover:bg-[#1a3a2a] transition"
              >
                <Send size={16} />
                Send Message
              </motion.button>
            </form>
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Contact Info
              </h2>
              <div className="space-y-4 text-sm text-gray-600">
                <div className="flex items-center gap-3">
                  <MapPin className="text-[#2d5f2d]" size={18} />
                  Ella, Uva Province, Sri Lanka
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="text-[#2d5f2d]" size={18} />
                  hello@campmate.lk
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="text-[#2d5f2d]" size={18} />
                  +94 77 123 4567
                </div>
              </div>
            </div>

            <div className="bg-[#2d5f2d] text-white rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-2">
                We're here for explorers
              </h3>
              <p className="text-sm text-green-100">
                Whether you're planning a weekend stay in the highlands or a coastal nature getaway, CampMate helps you every step of the way.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <Footer />
    </motion.div>
  );
}
