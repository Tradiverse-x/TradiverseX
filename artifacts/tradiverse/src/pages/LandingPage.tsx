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

    // --- Stars ---
    type Star = { x: number; y: number; r: number; base: number; phase: number; speed: number; gold: boolean };
    const stars: Star[] = [];
    const STAR_COUNT = 320;
    for (let i = 0; i < STAR_COUNT; i++) {
      const gold = Math.random() < 0.12;
      stars.push({
        x: Math.random(),
        y: Math.random(),
        r: gold ? 0.9 + Math.random() * 1.2 : 0.3 + Math.random() * 1.1,
        base: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        speed: 0.3 + Math.random() * 1.2,
        gold,
      });
    }

    // --- Sparkle bright stars ---
    type Sparkle = { x: number; y: number; r: number; phase: number; speed: number; gold: boolean };
    const sparkles: Sparkle[] = [];
    for (let i = 0; i < 18; i++) {
      sparkles.push({
        x: Math.random(),
        y: Math.random(),
        r: 1.4 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 1.0,
        gold: Math.random() < 0.5,
      });
    }

    // --- Shooting stars ---
    type Shoot = { x: number; y: number; len: number; speed: number; opacity: number; active: boolean; timer: number };
    const shoots: Shoot[] = Array.from({ length: 3 }, () => ({ x: 0, y: 0, len: 0, speed: 0, opacity: 0, active: false, timer: 0 }));

    function spawnShoot(s: Shoot) {
      s.x = 0.1 + Math.random() * 0.6;
      s.y = 0.05 + Math.random() * 0.4;
      s.len = 0.06 + Math.random() * 0.1;
      s.speed = 0.003 + Math.random() * 0.004;
      s.opacity = 1;
      s.active = true;
      s.timer = 0;
    }

    // stagger initial shoot timers
    shoots.forEach((s, i) => { s.timer = -(i * 90 + Math.random() * 60); });

    let t = 0;

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // --- Milky Way band ---
      const bandY = H * 0.42;
      const bandGrad = ctx.createLinearGradient(0, bandY - H * 0.28, 0, bandY + H * 0.28);
      bandGrad.addColorStop(0,   "rgba(0,0,0,0)");
      bandGrad.addColorStop(0.3, "rgba(30,20,8,0.18)");
      bandGrad.addColorStop(0.5, "rgba(45,30,10,0.22)");
      bandGrad.addColorStop(0.7, "rgba(30,20,8,0.18)");
      bandGrad.addColorStop(1,   "rgba(0,0,0,0)");
      ctx.fillStyle = bandGrad;
      ctx.fillRect(0, bandY - H * 0.28, W, H * 0.56);

      // A secondary cooler blue-white band
      const bandGrad2 = ctx.createLinearGradient(0, bandY - H * 0.18, 0, bandY + H * 0.18);
      bandGrad2.addColorStop(0,   "rgba(0,0,0,0)");
      bandGrad2.addColorStop(0.5, "rgba(10,15,30,0.10)");
      bandGrad2.addColorStop(1,   "rgba(0,0,0,0)");
      ctx.fillStyle = bandGrad2;
      ctx.fillRect(0, bandY - H * 0.18, W, H * 0.36);

      // --- Background stars ---
      for (const s of stars) {
        const alpha = s.base + (1 - s.base) * 0.5 * (1 + Math.sin(t * s.speed + s.phase));
        const px = s.x * W;
        const py = s.y * H;

        if (s.gold) {
          ctx.beginPath();
          ctx.arc(px, py, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(212,168,40,${alpha * 0.85})`;
          ctx.fill();
          // soft glow
          const grd = ctx.createRadialGradient(px, py, 0, px, py, s.r * 3.5);
          grd.addColorStop(0, `rgba(220,175,50,${alpha * 0.35})`);
          grd.addColorStop(1, "rgba(0,0,0,0)");
          ctx.beginPath();
          ctx.arc(px, py, s.r * 3.5, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(px, py, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(220,230,255,${alpha * 0.75})`;
          ctx.fill();
        }
      }

      // --- Sparkle bright stars (4-point cross shape) ---
      for (const sp of sparkles) {
        const alpha = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * sp.speed + sp.phase));
        const px = sp.x * W;
        const py = sp.y * H;
        const color = sp.gold ? `rgba(230,185,55,${alpha})` : `rgba(240,245,255,${alpha})`;
        const glowColor = sp.gold ? `rgba(220,170,40,${alpha * 0.4})` : `rgba(200,215,255,${alpha * 0.35})`;

        // glow halo
        const grd = ctx.createRadialGradient(px, py, 0, px, py, sp.r * 5);
        grd.addColorStop(0, glowColor);
        grd.addColorStop(1, "rgba(0,0,0,0)");
        ctx.beginPath();
        ctx.arc(px, py, sp.r * 5, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // 4-point star cross
        const arm = sp.r * 3.5;
        ctx.save();
        ctx.translate(px, py);
        ctx.fillStyle = color;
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

      // --- Shooting stars ---
      for (const s of shoots) {
        if (!s.active) {
          s.timer++;
          if (s.timer > 160 + Math.random() * 200) spawnShoot(s);
          continue;
        }
        s.x += s.speed;
        s.y += s.speed * 0.45;
        s.opacity -= 0.018;
        if (s.x > 1 || s.opacity <= 0) { s.active = false; s.timer = 0; continue; }

        const x1 = s.x * W;
        const y1 = s.y * H;
        const x0 = x1 - s.len * W;
        const y0 = y1 - s.len * W * 0.45;
        const grad = ctx.createLinearGradient(x0, y0, x1, y1);
        grad.addColorStop(0, "rgba(255,255,255,0)");
        grad.addColorStop(0.6, `rgba(220,200,100,${s.opacity * 0.6})`);
        grad.addColorStop(1, `rgba(255,255,255,${s.opacity})`);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();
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
const SILVER = "linear-gradient(135deg, #e8e8e8 0%, #c0c0c0 30%, #909090 65%, #606060 100%)";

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
    <div className="min-h-screen flex flex-col items-center justify-center gap-0 px-4 py-10" style={{ background: "#000", position: "relative" }}>
      <StarfieldCanvas />
      {/* Logo */}
      <img
        src={LOGO_URL}
        alt="Tradiverse.X"
        className="w-[420px] sm:w-[540px] select-none"
        draggable={false}
      />

      {/* Centered card */}
      <div className="w-full max-w-sm flex flex-col items-center text-center mt-[-80px]">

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
              className="w-full py-4 rounded-xl text-[15px] font-bold text-neutral-900 flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.025] active:scale-[0.98]"
              style={{
                background: GOLD,
                boxShadow: "0 4px 0 #7a5210, 0 6px 20px rgba(196,145,42,0.35), inset 0 1px 0 rgba(255,255,255,0.25)",
              }}
            >
              Create Account <ArrowRight className="w-4 h-4" />
            </button>

            {/* Log In — silver gradient background, dark text */}
            <button
              onClick={() => openMode("login")}
              className="w-full py-4 rounded-xl text-[15px] font-bold text-neutral-900 flex items-center justify-center transition-all duration-200 hover:scale-[1.025] active:scale-[0.98]"
              style={{
                background: SILVER,
                boxShadow: "0 4px 0 #404040, 0 6px 18px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.3)",
              }}
            >
              Log In
            </button>

            {/* Demo access */}
            <button
              onClick={() => { quickLogin(); navigate("/"); }}
              className="w-full py-2.5 text-[12px] font-medium transition-colors"
              style={{ color: "#555" }}
            >
              Continue with demo access →
            </button>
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

              {error && (
                <p className="text-[12px] text-red-400 font-medium text-left px-1">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl text-[15px] font-bold text-neutral-900 mt-1 transition-all hover:scale-[1.02] disabled:opacity-60"
                style={{
                  background: GOLD,
                  boxShadow: "0 2px 12px rgba(196,145,42,0.25)",
                }}
              >
                {loading ? "Please wait…" : mode === "signup" ? "Create Account" : "Log In"}
              </button>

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
          </div>
        )}
      </div>

      <AppFooter dark />
    </div>
  );
}
