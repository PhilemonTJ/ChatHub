import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { writeAuthToken, writeChatUser } from "../authStorage";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

function ChatBubbleIcon() {
  return (
    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
    </svg>
  );
}

const inputClass =
  "w-full border border-gray-200 bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-500/15 outline-none px-4 py-3 rounded-xl text-sm text-gray-800 placeholder-gray-400 transition";

const btnPrimary =
  "w-full rounded-xl py-3 text-sm font-semibold bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white transition disabled:opacity-50 disabled:cursor-not-allowed";

const FEATURES = [
  { icon: "⚡", label: "Real-time messaging" },
  { icon: "🔒", label: "Secure & encrypted" },
  { icon: "🌐", label: "Public & private rooms" },
  { icon: "👥", label: "Friend system & DMs" },
];

export default function Login() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const resetState = () => {
    setError("");
    setMessage("");
  };

  const login = async () => {
    resetState();
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      writeAuthToken(res.data.token);
      if (res.data.user) writeChatUser(res.data.user);
      toast.success("Login successful");
      window.location.href = "/chat";
    } catch (e) {
      setError(e.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const requestReset = async () => {
    resetState();
    setLoading(true);
    try {
      const res = await api.post("/auth/password-reset/request", { email });
      setResetToken(res.data.resetToken || "");
      setMessage(
        res.data.resetToken
          ? "Reset token generated successfully"
          : res.data.message,
      );
    } catch (e) {
      setError(e.response?.data?.error || "Could not create reset token");
    } finally {
      setLoading(false);
    }
  };

  const confirmReset = async () => {
    resetState();
    setLoading(true);
    try {
      const res = await api.post("/auth/password-reset/confirm", {
        email,
        token: resetToken,
        newPassword,
      });
      setMessage(res.data.message || "Password updated successfully");
      setMode("login");
      setPassword("");
      setNewPassword("");
      setResetToken("");
    } catch (e) {
      setError(e.response?.data?.error || "Password reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Left hero panel */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-linear-to-br from-blue-600 via-indigo-600 to-violet-700">
        {/* Background blobs */}
        <motion.div
          className="absolute top-16 left-16 w-80 h-80 bg-white/10 rounded-full blur-3xl"
          animate={{ y: [0, 24, 0], x: [0, 16, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-16 right-12 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          animate={{ y: [0, -20, 0], x: [0, -14, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />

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
            Classic chat for teams,{" "}
            <span className="text-white/80">communities, and friends.</span>
          </motion.h1>

          <motion.p
            className="mt-4 text-white/70 text-sm max-w-sm leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            Real-time messaging, file sharing, and powerful room management
            — all in one modern platform.
          </motion.p>

          {/* Feature pills */}
          <motion.div
            className="mt-10 grid grid-cols-2 gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            {FEATURES.map((f) => (
              <div
                key={f.label}
                className="flex items-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3"
              >
                <span className="text-base">{f.icon}</span>
                <span className="text-sm text-white/90 font-medium">{f.label}</span>
              </div>
            ))}
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="mt-8 flex items-center gap-6 text-white/60 text-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
          >
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
              24/7 uptime
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-300 inline-block" />
              &lt; 1s message delivery
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-300 inline-block" />
              End-to-end secure
            </span>
          </motion.div>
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
              <h2 className="text-2xl font-bold text-gray-900">
                {mode === "login" ? "Welcome Back" : "Reset Password"}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {mode === "login"
                  ? "Sign in to continue to your account"
                  : "Enter your email and we'll send you a link to reset your password."}
              </p>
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
              <div className="bg-green-50 border border-green-100 text-green-700 text-sm px-4 py-3 rounded-xl mb-4 whitespace-pre-wrap">
                {message}
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Email
                </label>
                <input
                  className={inputClass}
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {mode === "login" ? (
                <>
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-semibold text-gray-600">
                        Password
                      </label>
                      <button
                        type="button"
                        className="text-xs text-blue-600 hover:text-blue-500 font-medium"
                        onClick={() => {
                          setMode("reset");
                          resetState();
                        }}
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        className={inputClass}
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !loading && email && password) login();
                        }}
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

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      id="remember"
                      type="checkbox"
                      className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500/30"
                    />
                    <label htmlFor="remember" className="text-xs text-gray-500 cursor-pointer">
                      Remember me
                    </label>
                  </div>

                  <button
                    className={btnPrimary}
                    onClick={login}
                    disabled={loading || !email || !password}
                  >
                    {loading ? "Signing in..." : "Sign in"}
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className={`${btnPrimary} bg-gray-800 hover:bg-gray-700`}
                    onClick={requestReset}
                    disabled={loading || !email}
                  >
                    {loading ? "Sending..." : "Send Reset Link"}
                  </button>

                  {resetToken && (
                    <>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">Reset Token</label>
                        <input
                          className={inputClass}
                          placeholder="Paste reset token"
                          value={resetToken}
                          onChange={(e) => setResetToken(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">New Password</label>
                        <input
                          className={inputClass}
                          type="password"
                          placeholder="New password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                        />
                      </div>
                      <button
                        type="button"
                        className={btnPrimary}
                        onClick={confirmReset}
                        disabled={loading || !resetToken || !newPassword}
                      >
                        {loading ? "Updating..." : "Reset Password"}
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    className="w-full text-sm text-blue-600 hover:text-blue-500 font-medium py-1"
                    onClick={() => {
                      setMode("login");
                      resetState();
                    }}
                  >
                    ← Back to sign in
                  </button>
                </>
              )}
            </div>

            {mode === "login" && (
              <p className="text-sm text-gray-500 mt-6 text-center">
                Don't have an account?{" "}
                <Link className="text-blue-600 font-semibold hover:text-blue-500" to="/register">
                  Register
                </Link>
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
