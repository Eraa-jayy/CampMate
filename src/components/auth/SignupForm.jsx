import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  getPasswordStrength,
} from "../../utils/validation";

const inputVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

const shakeVariants = {
  shake: {
    x: [0, -6, 6, -6, 6, 0],
    transition: { duration: 0.4 },
  },
};

export default function SignupForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const [toast, setToast] = useState(null);

  const strength = getPasswordStrength(form.password);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function validate() {
    const newErrors = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirmPassword: validateConfirmPassword(
        form.password,
        form.confirmPassword
      ),
    };
    setErrors(newErrors);
    const hasErrors = Object.values(newErrors).some(Boolean);
    if (hasErrors) setShake(true);
    return !hasErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);

    setToast({ type: "success", message: "Account created! Welcome to CampMate 🎉" });
    setTimeout(() => setToast(null), 3000);
  }

  return (
    <motion.div
      animate={shake ? "shake" : "idle"}
      variants={shakeVariants}
      onAnimationComplete={() => setShake(false)}
    >
      {/* TOAST */}
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className={`mb-6 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2 ${
            toast.type === "success"
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 size={16} />
          ) : (
            <AlertCircle size={16} />
          )}
          {toast.message}
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* FULL NAME */}
        <motion.div custom={0} variants={inputVariants} initial="hidden" animate="visible">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Full name
          </label>
          <div className="relative">
            <User
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="John Doe"
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-white text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-300 focus:ring-2 focus:ring-[#3A7D44]/30 ${
                errors.name
                  ? "border-red-400 focus:border-red-500"
                  : "border-gray-200 focus:border-[#3A7D44]"
              }`}
            />
          </div>
          {errors.name && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-1 text-xs text-red-500"
            >
              {errors.name}
            </motion.p>
          )}
        </motion.div>

        {/* EMAIL */}
        <motion.div custom={1} variants={inputVariants} initial="hidden" animate="visible">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Email address
          </label>
          <div className="relative">
            <Mail
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-white text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-300 focus:ring-2 focus:ring-[#3A7D44]/30 ${
                errors.email
                  ? "border-red-400 focus:border-red-500"
                  : "border-gray-200 focus:border-[#3A7D44]"
              }`}
            />
          </div>
          {errors.email && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-1 text-xs text-red-500"
            >
              {errors.email}
            </motion.p>
          )}
        </motion.div>

        {/* PASSWORD */}
        <motion.div custom={2} variants={inputVariants} initial="hidden" animate="visible">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Password
          </label>
          <div className="relative">
            <Lock
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Create a strong password"
              className={`w-full pl-10 pr-10 py-2.5 rounded-xl border bg-white text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-300 focus:ring-2 focus:ring-[#3A7D44]/30 ${
                errors.password
                  ? "border-red-400 focus:border-red-500"
                  : "border-gray-200 focus:border-[#3A7D44]"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-1 text-xs text-red-500"
            >
              {errors.password}
            </motion.p>
          )}

          {/* Password strength bar */}
          {form.password && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-2"
            >
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${strength.score}%` }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className={`h-full rounded-full ${strength.color}`}
                  />
                </div>
                <span className="text-[11px] font-medium text-gray-400 w-16 text-right">
                  {strength.label}
                </span>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* CONFIRM PASSWORD */}
        <motion.div custom={3} variants={inputVariants} initial="hidden" animate="visible">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Confirm password
          </label>
          <div className="relative">
            <Lock
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              className={`w-full pl-10 pr-10 py-2.5 rounded-xl border bg-white text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-300 focus:ring-2 focus:ring-[#3A7D44]/30 ${
                errors.confirmPassword
                  ? "border-red-400 focus:border-red-500"
                  : "border-gray-200 focus:border-[#3A7D44]"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              tabIndex={-1}
            >
              {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.confirmPassword && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-1 text-xs text-red-500"
            >
              {errors.confirmPassword}
            </motion.p>
          )}
        </motion.div>

        {/* SUBMIT */}
        <motion.div custom={4} variants={inputVariants} initial="hidden" animate="visible">
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#3A7D44] to-[#2D5A27] text-white text-sm font-semibold shadow-md shadow-emerald-900/20 hover:shadow-lg hover:shadow-emerald-900/30 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Creating account...
              </>
            ) : (
              "Create account"
            )}
          </motion.button>
        </motion.div>

        {/* TERMS */}
        <motion.p
          custom={5}
          variants={inputVariants}
          initial="hidden"
          animate="visible"
          className="text-xs text-gray-400 text-center leading-relaxed"
        >
          By creating an account, you agree to our{" "}
          <button type="button" className="text-[#3A7D44] hover:underline">
            Terms of Service
          </button>{" "}
          and{" "}
          <button type="button" className="text-[#3A7D44] hover:underline">
            Privacy Policy
          </button>
        </motion.p>

        {/* LOGIN LINK */}
        <motion.p
          custom={6}
          variants={inputVariants}
          initial="hidden"
          animate="visible"
          className="text-center text-sm text-gray-500"
        >
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[#3A7D44] font-semibold hover:text-[#2D5A27] hover:underline transition-all"
          >
            Sign in
          </Link>
        </motion.p>
      </form>
    </motion.div>
  );
}
