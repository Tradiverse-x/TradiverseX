import { useState } from "react";
import { useLocation, Link } from "wouter";
import { useGoogleLogin } from "@react-oauth/google";
import { useAuth } from "@/context/AuthContext";
import { ArrowRight, Eye, EyeOff, X } from "lucide-react";
import AppFooter from "@/components/AppFooter";

const LOGO_URL = `${import.meta.env.BASE_URL}logo-full.png`;
const GOLD = "#C4912A";

type Mode = "login" | "signup" | null;

const GOOGLE_ENABLED = !!import.meta.env.VITE_GOOGLE_CLIENT_ID;

export default function LandingPage() {
  const { login, signup, loginWithGoogle, quickLogin } = useAuth();
  const [, navigate] = useLocation();
  const [mode, setMode] = useState<Mode>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleGoogleSuccess = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setGoogleLoading(true);
      try {
        const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });
        const profile = await res.json() as { email: string; name: string; picture?: string; sub: string };
        await loginWithGoogle({ email: profile.email, name: profile.name, picture: profile.picture, googleId: profile.sub });
        navigate("/");
      } catch {
        setError("Google sign-in failed. Please try again.");
      } finally {
        setGoogleLoading(false);
      }
    },
    onError: () => setError("Google sign-in was cancelled or failed."),
  });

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
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-0 px-4 py-10"
      style={{ background: "#000000" }}
    >
      {/* Logo */}
      <img
        src={LOGO_URL}
        alt="Tradiverse.X"
        className="w-[420px] sm:w-[540px] select-none"
        draggable={false}
      />

      {/* Centered card — pulled up to close logo's internal whitespace */}
      <div className="w-full max-w-sm flex flex-col items-center text-center mt-[-80px]">

        {/* Headline */}
        <h1 className="text-[26px] sm:text-[32px] font-black tracking-tight leading-tight mb-3" style={{ color: "#f5f5f5" }}>
          Learn trading the right way—finally.
        </h1>

        {/* Subtext */}
        <p className="text-[14px] mb-10 tracking-wide font-medium" style={{ color: "#555" }}>
          Structured. Visual. No confusion.
        </p>

        {/* Buttons */}
        {!mode && (
          <div className="w-full flex flex-col gap-3">
            {/* Google — shown only when client ID is configured */}
            {GOOGLE_ENABLED && (
              <>
                <button
                  onClick={() => handleGoogleSuccess()}
                  disabled={googleLoading}
                  className="w-full py-3.5 rounded-xl text-[14px] font-semibold flex items-center justify-center gap-2.5 transition-all duration-200 hover:scale-[1.015] active:scale-[0.98] disabled:opacity-60"
                  style={{
                    background: "#1a1a1a",
                    border: "1px solid #333",
                    color: "#d4d4d4",
                    boxShadow: "0 2px 0 #000, 0 4px 12px rgba(0,0,0,0.4)",
                  }}
                >
                  {googleLoading ? (
                    <div className="w-4 h-4 border-2 border-neutral-600 border-t-neutral-200 rounded-full animate-spin" />
                  ) : (
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  )}
                  Continue with Google
                </button>

                <div className="flex items-center gap-3 my-0.5">
                  <div className="flex-1 h-px" style={{ background: "#222" }} />
                  <span className="text-[11px] font-medium" style={{ color: "#444" }}>or</span>
                  <div className="flex-1 h-px" style={{ background: "#222" }} />
                </div>
              </>
            )}

            {/* Create Account — gold gradient */}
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

            {/* Log In — dark with silver-to-black gradient text */}
            <button
              onClick={() => openMode("login")}
              className="w-full py-4 rounded-xl text-[15px] font-bold flex items-center justify-center transition-all duration-200 hover:scale-[1.025] active:scale-[0.98]"
              style={{
                background: "linear-gradient(135deg, #1e1e1e 0%, #0a0a0a 100%)",
                border: "1px solid #2a2a2a",
                boxShadow: "0 4px 0 #000, 0 6px 18px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
              }}
            >
              <span style={{
                background: "linear-gradient(135deg, #e0e0e0 0%, #c8c8c8 30%, #909090 65%, #3a3a3a 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Log In
              </span>
            </button>

            {/* Demo access */}
            <button
              onClick={() => { quickLogin(); navigate("/"); }}
              className="w-full py-2.5 text-[12px] font-medium transition-colors"
              style={{ color: "#444" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#888")}
              onMouseLeave={e => (e.currentTarget.style.color = "#444")}
            >
              Continue with demo access →
            </button>
          </div>
        )}

        {/* Auth form */}
        {mode && (
          <div className="w-full">
            {/* Form header */}
            <div className="relative flex items-center justify-center mb-6">
              <p className="text-[13px] font-medium text-center" style={{ color: "#666" }}>
                {mode === "signup" ? "Start your structured trading journey." : "Welcome back."}
              </p>
              <button
                onClick={() => setMode(null)}
                className="absolute right-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                style={{ background: "#1a1a1a", border: "1px solid #333" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#252525")}
                onMouseLeave={e => (e.currentTarget.style.background = "#1a1a1a")}
              >
                <X className="w-3.5 h-3.5" style={{ color: "#777" }} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              {mode === "signup" && (
                <input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-[14px] outline-none transition-colors"
                  style={{
                    background: "#111",
                    border: "1px solid #2a2a2a",
                    color: "#e0e0e0",
                  }}
                  onFocus={e => (e.currentTarget.style.borderColor = "#444")}
                  onBlur={e => (e.currentTarget.style.borderColor = "#2a2a2a")}
                />
              )}
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl text-[14px] outline-none transition-colors"
                style={{
                  background: "#111",
                  border: "1px solid #2a2a2a",
                  color: "#e0e0e0",
                }}
                onFocus={e => (e.currentTarget.style.borderColor = "#444")}
                onBlur={e => (e.currentTarget.style.borderColor = "#2a2a2a")}
              />
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 pr-11 rounded-xl text-[14px] outline-none transition-colors"
                  style={{
                    background: "#111",
                    border: "1px solid #2a2a2a",
                    color: "#e0e0e0",
                  }}
                  onFocus={e => (e.currentTarget.style.borderColor = "#444")}
                  onBlur={e => (e.currentTarget.style.borderColor = "#2a2a2a")}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(v => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: "#555" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#888")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#555")}
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {error && (
                <p className="text-[12px] text-red-400 font-medium text-left px-1">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl text-[15px] font-bold text-neutral-900 mt-1 transition-all hover:scale-[1.02] disabled:opacity-60"
                style={{
                  background: "linear-gradient(135deg, #e8b84b 0%, #C4912A 45%, #a3731a 100%)",
                  boxShadow: "0 2px 12px rgba(196,145,42,0.25)",
                }}
              >
                {loading ? "Please wait…" : mode === "signup" ? "Create Account" : "Log In"}
              </button>

              <button
                type="button"
                onClick={() => openMode(mode === "login" ? "signup" : "login")}
                className="text-[12px] transition-colors mt-1"
                style={{ color: "#555" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#888")}
                onMouseLeave={e => (e.currentTarget.style.color = "#555")}
              >
                {mode === "login" ? "Don't have an account? Sign up" : "Already have an account? Log in"}
              </button>

              {mode === "login" && (
                <Link
                  href="/forgot-password"
                  className="text-[11px] transition-colors"
                  style={{ color: "#444" }}
                >
                  Forgot password?
                </Link>
              )}
            </form>
          </div>
        )}
      </div>

      <AppFooter dark />
    </div>
  );
}
