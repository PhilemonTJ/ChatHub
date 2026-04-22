import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { writeChatUser } from "../authStorage";
import { motion } from "framer-motion";

function ChatBubbleIcon() {
  return (
    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

const inputClass =
  "w-full border border-gray-200 bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-500/15 outline-none px-4 py-3 rounded-xl text-sm text-gray-800 placeholder-gray-400 transition";

const BENEFITS = [
  "Instant conversations that feel natural",
  "Your data stays private and protected",
  "Build a network that truly adds value",
  "Public rooms, private DMs, and more",
];

const FLOATING_BADGES = [
  { text: "💬 Live Chat Active", delay: 0, y: [0, -10, 0], pos: "top-20 right-16" },
  { text: "🟢 Real-time Presence", delay: 0.5, y: [0, 10, 0], pos: "bottom-28 left-16" },
  { text: "🔒 End-to-End Secure", delay: 1, x: [0, -8, 0], pos: "top-1/2 right-10" },
];

export default function Register() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const resetState = () => {
    setError("");
    setMessage("");
  };

  const register = async () => {
    resetState();

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/auth/register", { email, username, password });
      if (res.data.user) writeChatUser(res.data.user);
      setMessage("Account created! Redirecting...");
      setTimeout(() => {
        window.location.href = "/";
      }, 900);
    } catch (e) {
      setError(e.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const isDisabled = !email || !username || !password || !confirmPassword || !agreed || loading;

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Left hero panel */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-linear-to-br from-indigo-600 via-violet-600 to-purple-700">
        {/* Background blobs */}
        <motion.div
          className="absolute top-12 left-12 w-72 h-72 bg-white/10 rounded-full blur-3xl"
          animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-12 right-12 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          animate={{ y: [0, -20, 0], x: [0, -10, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/3 w-24 h-24 bg-white/15 rotate-45 rounded-2xl"
          animate={{ rotate: [45, 60, 45], scale: [1, 1.06, 1] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />

        {/* Floating badges */}
        {FLOATING_BADGES.map((badge) => (
          <motion.div
            key={badge.text}
            className={`absolute ${badge.pos} bg-white/15 backdrop-blur-md border border-white/25 px-4 py-2.5 rounded-xl text-xs text-white shadow-lg font-medium`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: badge.y || [0, 0, 0], x: badge.x || [0, 0, 0] }}
            transition={{ delay: badge.delay, duration: 6 + badge.delay, repeat: Infinity }}
          >
            {badge.text}
          </motion.div>
        ))}

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-14 text-white">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3 mb-10"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
              <ChatBubbleIcon />
            </div>
            <span className="text-2xl font-bold tracking-tight">ChatHub</span>
          </motion.div>

          <motion.h1
            className="text-4xl font-bold tracking-tight leading-tight"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Where Conversations Turn Into{" "}
            <span className="text-white/80">Opportunities</span>
          </motion.h1>

          <motion.p
            className="mt-4 text-white/70 text-sm max-w-sm leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            Discover people who think like you, collaborate in real-time, and build
            meaningful connections that go beyond just messages.
          </motion.p>

          {/* Benefits list */}
          <motion.ul
            className="mt-8 space-y-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            {BENEFITS.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-white/85">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  <CheckIcon />
                </div>
                {item}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* Right form panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <ChatBubbleIcon />
            </div>
            <span className="text-xl font-bold text-gray-900">ChatHub</span>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Create Account</h2>
              <p className="text-sm text-gray-500 mt-1">Join ChatHub today</p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 text-sm px-4 py-3 rounded-xl mb-4 flex items-center gap-2">
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            )}

            {message && (
              <div className="bg-green-50 border border-green-100 text-green-700 text-sm px-4 py-3 rounded-xl mb-4 flex items-center gap-2">
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {message}
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email</label>
                <input
                  className={inputClass}
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Username</label>
                <input
                  className={inputClass}
                  placeholder="yourUsername"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Password</label>
                <div className="relative">
                  <input
                    className={inputClass}
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                  >
                    {showPassword ? (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Confirm Password
                </label>
                <input
                  className={inputClass}
                  type="password"
                  placeholder="••••••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !isDisabled) register();
                  }}
                />
              </div>

              <div className="flex items-start gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setAgreed(!agreed)}
                  className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition ${
                    agreed
                      ? "bg-blue-600 border-blue-600"
                      : "border-gray-300 hover:border-blue-400"
                  }`}
                >
                  {agreed && <CheckIcon />}
                </button>
                <label
                  className="text-xs text-gray-500 leading-relaxed cursor-pointer"
                  onClick={() => setAgreed(!agreed)}
                >
                  I agree to the{" "}
                  <span className="text-blue-600 font-medium hover:underline">Terms of Service</span>
                  {" "}and{" "}
                  <span className="text-blue-600 font-medium hover:underline">Privacy Policy</span>
                </label>
              </div>

              <button
                className="w-full rounded-xl py-3 text-sm font-semibold bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white transition disabled:opacity-50 disabled:cursor-not-allowed mt-1"
                onClick={register}
                disabled={isDisabled}
              >
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </div>

            <p className="text-sm text-gray-500 mt-6 text-center">
              Already have an account?{" "}
              <Link className="text-blue-600 font-semibold hover:text-blue-500" to="/">
                Sign in
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
