import { useState, useEffect, useRef } from "react";
import { useLocation, Link } from "wouter";
import { useGoogleLogin } from "@react-oauth/google";
import { useAuth } from "@/context/AuthContext";
import { ArrowRight, Eye, EyeOff, X } from "lucide-react";
import AppFooter from "@/components/AppFooter";

function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Center-biased random: average of 3 gives bell-curve distribution around 0.5
    const cb = () => (Math.random() + Math.random() + Math.random()) / 3;

    type Star = { x: number; y: number; r: number; base: number; phase: number; speed: number };

    // Background stars — center-dense
    const stars: Star[] = [];
    for (let i = 0; i < 180; i++) {
      stars.push({
        x: cb(),
        y: cb(),
        r: 0.3 + Math.random() * 0.9,
        base: 0.1 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        speed: 0.25 + Math.random() * 0.9,
      });
    }

    // Sparkle 4-point stars — fewer, also center-biased
    type Sparkle = { x: number; y: number; r: number; phase: number; speed: number };
    const sparkles: Sparkle[] = [];
    for (let i = 0; i < 10; i++) {
      sparkles.push({
        x: cb(),
        y: cb(),
        r: 1.2 + Math.random() * 1.3,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.8,
      });
    }

    let t = 0;

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Background stars — twinkling
      for (const s of stars) {
        const alpha = s.base + (1 - s.base) * 0.5 * (1 + Math.sin(t * s.speed + s.phase));
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220,230,255,${alpha * 0.75})`;
        ctx.fill();
      }

      // Sparkle stars — twinkling 4-point cross
      for (const sp of sparkles) {
        const alpha = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * sp.speed + sp.phase));
        const px = sp.x * W;
        const py = sp.y * H;

        const grd = ctx.createRadialGradient(px, py, 0, px, py, sp.r * 5);
        grd.addColorStop(0, `rgba(200,215,255,${alpha * 0.3})`);
        grd.addColorStop(1, "rgba(0,0,0,0)");
        ctx.beginPath();
        ctx.arc(px, py, sp.r * 5, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        const arm = sp.r * 3.5;
        ctx.save();
        ctx.translate(px, py);
        ctx.fillStyle = `rgba(240,245,255,${alpha})`;
        for (let a = 0; a < 4; a++) {
          ctx.save();
          ctx.rotate((a * Math.PI) / 2);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(-sp.r * 0.25, arm * 0.15);
          ctx.lineTo(0, arm);
          ctx.lineTo(sp.r * 0.25, arm * 0.15);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      }

      t += 0.012;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}

const LOGO_URL = `${import.meta.env.BASE_URL}logo-full-v3.png`;
const GOLD = "linear-gradient(135deg, #e8b84b 0%, #C4912A 45%, #a3731a 100%)";
const SILVER = "linear-gradient(135deg, #ffffff 0%, #ebebeb 25%, #d0d0d0 60%, #a8a8a8 100%)";

type Mode = "login" | "signup" | null;

const GOOGLE_ENABLED = !!import.meta.env.VITE_GOOGLE_CLIENT_ID;

const DEMO_PARAM = "owner";

export default function LandingPage() {
  const { login, loginWithGoogle, quickLogin } = useAuth();
  const [, navigate] = useLocation();
  const [mode, setMode] = useState<Mode>(null);
  const showDemo = new URLSearchParams(window.location.search).get("access") === DEMO_PARAM;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  // Email verification step
  const [verifyStep, setVerifyStep] = useState(false);
  const [verifyCode, setVerifyCode] = useState("");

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
    setConfirmPassword("");
    setName("");
    setError("");
    setVerifyStep(false);
    setVerifyCode("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (mode === "signup") {
      if (!name.trim()) { setError("Please enter your name."); return; }
      if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
      if (password !== confirmPassword) { setError("Passwords don't match."); return; }
      setLoading(true);
      const res = await fetch("/api/auth/send-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.toLowerCase().trim(), name: name || email.split("@")[0] }),
      });
      const data = await res.json();
      setLoading(false);
      if (!res.ok) { setError(data.error ?? "Failed to send verification code."); return; }
      setVerifyStep(true);
      setVerifyCode("");
    } else {
      setLoading(true);
      const result = await login(email, password);
      setLoading(false);
      if (result.error) { setError(result.error); } else { navigate("/"); }
    }
  }

  async function handleVerifyAndSignup(e: React.FormEvent) {
    e.preventDefault();
    if (verifyCode.trim().length !== 6) { setError("Enter the 6-digit code from your email."); return; }
    setLoading(true);
    setError("");
    const res = await fetch("/api/auth/verify-and-signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.toLowerCase().trim(), code: verifyCode.trim(), password, name: name || email.split("@")[0] }),
    });
    const data = await res.json();
    if (!res.ok) { setLoading(false); setError(data.error ?? "Verification failed."); return; }
    // Auto-login with the new account
    const loginResult = await login(email, password);
    setLoading(false);
    if (loginResult.error) { setError("Account created! Please log in."); setMode("login"); } else { navigate("/"); }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-0 px-4 py-10" style={{ background: "#000", position: "relative" }}>
      {/* Top atmospheric glow */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: "110px", background: "linear-gradient(to bottom, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.10) 30%, rgba(255,255,255,0.03) 65%, transparent 100%)", pointerEvents: "none", zIndex: 50 }} />
      {/* Bottom atmospheric glow */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, height: "110px", background: "linear-gradient(to top, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.10) 30%, rgba(255,255,255,0.03) 65%, transparent 100%)", pointerEvents: "none", zIndex: 50 }} />
      <StarfieldCanvas />
      {/* Logo */}
      <img
        src={LOGO_URL}
        alt="Tradiverse.X"
        className="w-[420px] sm:w-[540px] select-none"
        draggable={false}
        style={{ position: "relative", zIndex: 1 }}
      />

      {/* Centered card */}
      <div className="w-full max-w-sm flex flex-col items-center text-center mt-[-80px]" style={{ position: "relative", zIndex: 1 }}>

        {/* Headline */}
        <h1 className="text-[28px] sm:text-[34px] font-black tracking-tight leading-tight mb-3" style={{ color: "#fff" }}>
          Learn trading the right way—finally.
        </h1>

        {/* Subtext */}
        <p className="text-[15px] mb-10 tracking-wide font-medium" style={{ color: "#888" }}>
          Structured. Visual. No confusion.
        </p>

        {/* Buttons */}
        {!mode && (
          <div className="w-full flex flex-col gap-3">
            {GOOGLE_ENABLED && (
              <>
                <button
                  onClick={() => handleGoogleSuccess()}
                  disabled={googleLoading}
                  className="w-full py-3.5 rounded-xl text-[14px] font-semibold flex items-center justify-center gap-2.5 transition-all duration-200 hover:scale-[1.015] active:scale-[0.98] disabled:opacity-60"
                  style={{
                    background: "#1a1a1a",
                    border: "1px solid #333",
                    color: "#ccc",
                    boxShadow: "0 2px 0 #000",
                  }}
                >
                  {googleLoading ? (
                    <div className="w-4 h-4 border-2 border-neutral-500 border-t-neutral-200 rounded-full animate-spin" />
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
                  <span className="text-[11px] font-medium" style={{ color: "#555" }}>or</span>
                  <div className="flex-1 h-px" style={{ background: "#222" }} />
                </div>
              </>
            )}

            {/* Create Account — gold gradient */}
            <button
              onClick={() => openMode("signup")}
              className="w-full py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
              style={{
                background: GOLD,
                boxShadow: "0 4px 24px rgba(196,145,42,0.7), 0 1px 0 rgba(255,220,100,0.3) inset",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 900,
                fontSize: "19px",
                letterSpacing: "-0.01em",
                color: "#1a1000",
              }}
            >
              Create Account <ArrowRight className="w-5 h-5" />
            </button>

            {/* Log In — silver gradient background, dark text */}
            <button
              onClick={() => openMode("login")}
              className="w-full py-3.5 rounded-xl flex items-center justify-center transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
              style={{
                background: SILVER,
                boxShadow: "0 4px 20px rgba(200,200,200,0.45), 0 1px 0 rgba(255,255,255,0.5) inset",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 900,
                fontSize: "19px",
                letterSpacing: "-0.01em",
                color: "#111",
              }}
            >
              Log In
            </button>

            {/* Demo access — owner only */}
            {showDemo && (
              <button
                onClick={() => { quickLogin(); navigate("/today"); }}
                className="w-full py-3 text-[13px] font-semibold rounded-xl transition-all"
                style={{
                  color: "#c8a84b",
                  background: "rgba(200,168,75,0.08)",
                  border: "1px solid rgba(200,168,75,0.25)",
                  letterSpacing: "0.01em",
                }}
              >
                View Demo
              </button>
            )}
          </div>
        )}

        {/* Auth form */}
        {mode && (
          <div className="w-full rounded-2xl p-5" style={{ background: "rgba(10,10,12,0.92)", border: "1px solid #222", backdropFilter: "blur(8px)" }}>
            <div className="relative flex items-center justify-center mb-6">
              <p className="text-[13px] font-medium text-center" style={{ color: "#888" }}>
                {mode === "signup" ? "Start your structured trading journey." : "Welcome back."}
              </p>
              <button
                onClick={() => setMode(null)}
                className="absolute right-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                style={{ background: "#1a1a1a", border: "1px solid #333" }}
              >
                <X className="w-3.5 h-3.5" style={{ color: "#888" }} />
              </button>
            </div>

            {/* Step 2: Verification code entry */}
            {verifyStep ? (
              <form onSubmit={handleVerifyAndSignup} className="flex flex-col gap-3">
                <div className="text-center mb-1">
                  <p className="text-[13px] font-medium" style={{ color: "#bbb" }}>
                    We sent a 6-digit code to
                  </p>
                  <p className="text-[13px] font-bold" style={{ color: "#C4912A" }}>{email}</p>
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Enter 6-digit code"
                  value={verifyCode}
                  onChange={e => setVerifyCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  maxLength={6}
                  autoFocus
                  className="w-full px-4 py-3.5 rounded-xl text-[22px] font-bold tracking-[0.25em] text-center outline-none transition-colors"
                  style={{ background: "#111", border: "1px solid #2a2a2a", color: "#C4912A" }}
                  onFocus={e => (e.currentTarget.style.borderColor = "#C4912A")}
                  onBlur={e => (e.currentTarget.style.borderColor = "#2a2a2a")}
                />
                {error && <p className="text-[12px] text-red-400 font-medium text-left px-1">{error}</p>}
                <button
                  type="submit"
                  disabled={loading || verifyCode.length !== 6}
                  className="w-full py-3.5 rounded-xl text-[15px] font-bold text-neutral-900 mt-1 transition-all hover:scale-[1.02] disabled:opacity-60"
                  style={{ background: GOLD, boxShadow: "0 2px 12px rgba(196,145,42,0.25)" }}
                >
                  {loading ? "Creating account…" : "Verify & Create Account"}
                </button>
                <button
                  type="button"
                  onClick={() => { setVerifyStep(false); setVerifyCode(""); setError(""); }}
                  className="text-[12px] transition-colors mt-1"
                  style={{ color: "#666" }}
                >
                  ← Back
                </button>
              </form>
            ) : (
              /* Step 1: Signup / login form */
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                {mode === "signup" && (
                  <input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl text-[14px] outline-none transition-colors"
                    style={{ background: "#111", border: "1px solid #2a2a2a", color: "#e0e0e0" }}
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
                  style={{ background: "#111", border: "1px solid #2a2a2a", color: "#e0e0e0" }}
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
                    style={{ background: "#111", border: "1px solid #2a2a2a", color: "#e0e0e0" }}
                    onFocus={e => (e.currentTarget.style.borderColor = "#444")}
                    onBlur={e => (e.currentTarget.style.borderColor = "#2a2a2a")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(v => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors"
                    style={{ color: "#555" }}
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {mode === "signup" && (
                  <div className="relative">
                    <input
                      type={showConfirmPass ? "text" : "password"}
                      placeholder="Confirm password"
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      required
                      className="w-full px-4 py-3 pr-11 rounded-xl text-[14px] outline-none transition-colors"
                      style={{ background: "#111", border: "1px solid #2a2a2a", color: "#e0e0e0" }}
                      onFocus={e => (e.currentTarget.style.borderColor = "#444")}
                      onBlur={e => (e.currentTarget.style.borderColor = "#2a2a2a")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPass(v => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors"
                      style={{ color: "#555" }}
                    >
                      {showConfirmPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                )}

                {error && (
                  <p className="text-[12px] text-red-400 font-medium text-left px-1">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl text-[15px] font-bold text-neutral-900 mt-1 transition-all hover:scale-[1.02] disabled:opacity-60"
                  style={{ background: GOLD, boxShadow: "0 2px 12px rgba(196,145,42,0.25)" }}
                >
                  {loading ? "Please wait…" : mode === "signup" ? "Send Verification Code" : "Log In"}
                </button>

                {mode === "signup" && (
                  <p className="text-[10px] text-center leading-relaxed px-1" style={{ color: "#444" }}>
                    By creating an account you agree to receive emails from Tradiverse.X including updates, tips, and platform news. You can unsubscribe at any time.
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => openMode(mode === "login" ? "signup" : "login")}
                  className="text-[12px] transition-colors mt-1"
                  style={{ color: "#666" }}
                >
                  {mode === "login" ? "Don't have an account? Sign up" : "Already have an account? Log in"}
                </button>

                {mode === "login" && (
                  <Link
                    href="/forgot-password"
                    className="text-[11px] transition-colors"
                    style={{ color: "#555" }}
                  >
                    Forgot password?
                  </Link>
                )}
              </form>
            )}
          </div>
        )}
      </div>

      <AppFooter dark />
    </div>
  );
}
