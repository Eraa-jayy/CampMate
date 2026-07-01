import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Trees, Compass, Mountain } from "lucide-react";

const floatAnimation = {
  animate: {
    y: [0, -12, 0],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
  },
};

const floatAnimation2 = {
  animate: {
    y: [0, 8, 0],
    transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
  },
};

const bgBlobAnimation = {
  animate: {
    scale: [1, 1.15, 1],
    rotate: [0, 6, 0],
    transition: { duration: 8, repeat: Infinity, ease: "easeInOut" },
  },
};

const pageVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen flex"
    >
      {/* LEFT BRANDING PANEL */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-[#3A7D44] via-[#2D5A27] to-[#1a3a1a] items-center justify-center p-12">
        {/* Animated gradient blobs */}
        <motion.div
          variants={bgBlobAnimation}
          animate="animate"
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl"
        />
        <motion.div
          variants={bgBlobAnimation}
          animate="animate"
          className="absolute -bottom-40 -left-32 w-[500px] h-[500px] rounded-full bg-emerald-300/10 blur-3xl"
          style={{ animationDelay: "-3s" }}
        />

        {/* Forest silhouette layer */}
        <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none">
          <svg
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <path
              fill="rgba(255,255,255,0.06)"
              d="M0,256L60,240C120,224,240,192,360,181.3C480,171,600,181,720,197.3C840,213,960,235,1080,224C1200,213,1320,171,1380,149.3L1440,128L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
            />
            <path
              fill="rgba(255,255,255,0.03)"
              d="M0,288L60,272C120,256,240,224,360,208C480,192,600,192,720,208C840,224,960,256,1080,250.7C1200,245,1320,203,1380,181.3L1440,160L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
            />
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center max-w-md">
          <motion.div variants={floatAnimation} animate="animate">
            <Link
              to="/"
              className="text-4xl font-black tracking-wide text-white inline-block"
            >
              CampMate
            </Link>
          </motion.div>

          <motion.p
            variants={floatAnimation2}
            animate="animate"
            className="mt-4 text-lg text-green-100/90 font-light leading-relaxed"
          >
            Explore nature. Discover camps. Plan adventures.
          </motion.p>

          <div className="mt-12 flex justify-center gap-6">
            <motion.div
              variants={floatAnimation}
              animate="animate"
              className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center"
            >
              <Trees size={28} className="text-green-200" />
            </motion.div>
            <motion.div
              variants={floatAnimation2}
              animate="animate"
              className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center"
              style={{ animationDelay: "-1.5s" }}
            >
              <Compass size={28} className="text-green-200" />
            </motion.div>
            <motion.div
              variants={floatAnimation}
              animate="animate"
              className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center"
              style={{ animationDelay: "-3s" }}
            >
              <Mountain size={28} className="text-green-200" />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-12 space-y-3"
          >
            {[
              "Discover 10,000+ campsites nationwide",
              "Plan trips with smart itineraries",
              "Join a community of outdoor enthusiasts",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-green-100/80">
                <span className="w-1.5 h-1.5 rounded-full bg-green-300/60 shrink-0" />
                {item}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* RIGHT FORM PANEL */}
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-gray-50 to-green-50 p-6 relative overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-emerald-200/20 blur-3xl pointer-events-none"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-emerald-300/20 blur-3xl pointer-events-none"
          animate={{ scale: [1.2, 1, 1.2], rotate: [0, -10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="w-full max-w-md relative z-10">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl font-black text-[#3A7D44]"
            >
              CampMate
            </motion.span>
          </div>

          {/* Form title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {title}
            </h1>
            <p className="mt-2 text-sm text-gray-500">{subtitle}</p>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-8"
          >
            {children}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
