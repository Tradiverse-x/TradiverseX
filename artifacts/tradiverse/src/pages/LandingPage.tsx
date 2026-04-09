import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/context/AuthContext";
import { ArrowRight, Eye, EyeOff, X } from "lucide-react";

const LOGO_URL = `${import.meta.env.BASE_URL}logo-full.png`;
const GOLD = "#C4912A";

type Mode = "login" | "signup" | null;

export default function LandingPage() {
  const { login, signup } = useAuth();
  const [, navigate] = useLocation();
  const [mode, setMode] = useState<Mode>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function openMode(m: Mode) {
    setMode(m);
    setEmail("");
    setPassword("");
    setName("");
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result =
      mode === "signup"
        ? await signup(email, password, name || email.split("@")[0])
        : await login(email, password);
    setLoading(false);
    if (result.error) {
      setError(result.error);
    } else {
      navigate("/");
    }
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-0 px-4 py-10">

      {/* Logo — lives outside the narrow column so it can be wide */}
      <img
        src={LOGO_URL}
        alt="Tradiverse.X"
        className="w-[520px] sm:w-[640px] select-none"
        draggable={false}
      />

      {/* Centered card — pulled up to close the image's internal whitespace */}
      <div className="w-full max-w-sm flex flex-col items-center text-center mt-[-100px]">

        {/* Headline */}
        <h1 className="text-[28px] sm:text-[34px] font-black text-neutral-950 tracking-tight leading-tight mb-3">
          Learn trading the right way—finally.
        </h1>

        {/* Subtext */}
        <p className="text-[15px] text-neutral-400 mb-10 tracking-wide font-medium">
          Structured. Visual. No confusion.
        </p>

        {/* Buttons */}
        {!mode && (
          <div className="w-full flex flex-col gap-3">
            {/* Create Account — gradient gold with depth */}
            <button
              onClick={() => openMode("signup")}
              className="w-full py-4 rounded-xl text-[15px] font-bold text-neutral-900 flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.025] active:scale-[0.98]"
              style={{
                background: "linear-gradient(135deg, #e8b84b 0%, #C4912A 45%, #a3731a 100%)",
                boxShadow: "0 4px 0 #7a5210, 0 6px 20px rgba(196,145,42,0.35), inset 0 1px 0 rgba(255,255,255,0.25)",
              }}
            >
              Create Account <ArrowRight className="w-4 h-4" />
            </button>

            {/* Log In — dark with depth */}
            <button
              onClick={() => openMode("login")}
              className="w-full py-4 rounded-xl text-[15px] font-semibold text-white flex items-center justify-center transition-all duration-200 hover:scale-[1.025] active:scale-[0.98]"
              style={{
                background: "linear-gradient(135deg, #2a2a2a 0%, #111111 100%)",
                boxShadow: "0 4px 0 #000000, 0 6px 18px rgba(0,0,0,0.30), inset 0 1px 0 rgba(255,255,255,0.08)",
              }}
            >
              Log In
            </button>
          </div>
        )}

        {/* Auth form */}
        {mode && (
          <div className="w-full">
            {/* Form header */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-[13px] text-neutral-400 font-medium">
                {mode === "signup" ? "Start your structured trading journey." : "Welcome back."}
              </p>
              <button
                onClick={() => setMode(null)}
                className="w-7 h-7 rounded-full flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 transition-colors"
              >
                <X className="w-3.5 h-3.5 text-neutral-500" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              {mode === "signup" && (
                <input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-[14px] text-neutral-800 placeholder:text-neutral-400 outline-none focus:border-neutral-400 transition-colors bg-neutral-50"
                />
              )}
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-[14px] text-neutral-800 placeholder:text-neutral-400 outline-none focus:border-neutral-400 transition-colors bg-neutral-50"
              />
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 pr-11 rounded-xl border border-neutral-200 text-[14px] text-neutral-800 placeholder:text-neutral-400 outline-none focus:border-neutral-400 transition-colors bg-neutral-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(v => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {error && (
                <p className="text-[12px] text-red-500 font-medium text-left px-1">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl text-[15px] font-bold text-neutral-900 mt-1 transition-all hover:scale-[1.02] hover:shadow-lg disabled:opacity-60"
                style={{ background: GOLD, boxShadow: "0 2px 12px rgba(196,145,42,0.22)" }}
              >
                {loading ? "Please wait…" : mode === "signup" ? "Create Account" : "Log In"}
              </button>

              <button
                type="button"
                onClick={() => openMode(mode === "login" ? "signup" : "login")}
                className="text-[12px] text-neutral-400 hover:text-neutral-600 transition-colors mt-1"
              >
                {mode === "login" ? "Don't have an account? Sign up" : "Already have an account? Log in"}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Footer */}
      <p className="mt-10 text-[11px] text-neutral-300 tracking-wide">
        © {new Date().getFullYear()} Tradiverse.X — All rights reserved
      </p>
    </div>
  );
}
