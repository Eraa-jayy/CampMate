import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import { useState } from "react";
import HomeNavbar from "../components/layout/HomeNavbar";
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

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl font-black text-gray-900">
            Contact CampMate
          </h1>
          <p className="text-gray-600 mt-2 text-sm max-w-xl mx-auto">
            Have questions, feedback, or need help planning your camping trip?
            We're here to help you explore nature better.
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
                className="w-full px-4 py-3 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#2d5f2d]"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#2d5f2d]"
                required
              />
              <textarea
                name="message"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                rows="5"
                className="w-full px-4 py-3 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#2d5f2d]"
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
                  University of Ruhuna, Matara
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="text-[#2d5f2d]" size={18} />
                  hello@campmate.com{" "}
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="text-[#2d5f2d]" size={18} />
                  +94 772 154 261
                </div>
              </div>
            </div>

            <div className="bg-[#2d5f2d] text-white rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-2">
                We're here for explorers
              </h3>
              <p className="text-sm text-green-100">
                Whether you're planning a weekend trip or a mountain adventure,
                CampMate helps you every step of the way.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
