import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Mail, Check } from "lucide-react";

const GOLD = "#C4912A";
const GOLD_LIGHT = "#e8b84b";
const LOGO_URL = `${import.meta.env.BASE_URL}logo-full-v2.png`;

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/password-reset/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError((data as { error?: string }).error ?? "Something went wrong.");
        return;
      }
      setSent(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-[14px] text-neutral-800 placeholder:text-neutral-400 outline-none focus:border-yellow-400 focus:bg-white transition-colors";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-8">
          <img src={LOGO_URL} alt="Tradiverse.X" className="h-12 object-contain" />
        </div>

        <div
          className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-7"
          style={{ boxShadow: "0 4px 24px rgba(196,145,42,0.08), 0 1px 4px rgba(0,0,0,0.06)" }}
        >
          <div className="h-0.5 rounded-full mb-6" style={{ background: `linear-gradient(90deg, ${GOLD}, ${GOLD_LIGHT}, ${GOLD})` }} />

          {sent ? (
            <div className="text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 bg-neutral-100">
                <Mail className="w-6 h-6 text-neutral-700" />
              </div>
              <h2 className="text-lg font-bold text-neutral-900 mb-2">Check your inbox</h2>
              <p className="text-[13px] text-neutral-500 leading-relaxed mb-6">
                If an account exists for <span className="font-semibold text-neutral-800">{email}</span>, we've sent a password reset link. Check your inbox (and spam folder).
              </p>
              <p className="text-[12px] text-neutral-400 mb-5">The link expires in 1 hour.</p>
              <Link
                href="/"
                className="inline-block w-full text-center py-3 rounded-xl text-[14px] font-bold text-neutral-900 transition-all hover:opacity-90"
                style={{ background: `linear-gradient(135deg, ${GOLD_LIGHT} 0%, ${GOLD} 100%)`, boxShadow: "0 2px 12px rgba(196,145,42,0.25)" }}
              >
                Back to Log In
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-5">
                <h2 className="text-xl font-bold text-neutral-900 mb-1">Forgot your password?</h2>
                <p className="text-[13px] text-neutral-500">Enter your account email and we'll send you a reset link.</p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-1 block">Account email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className={inputClass}
                  />
                </div>

                {error && <p className="text-[12px] text-red-500 font-medium px-1">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl text-[15px] font-bold text-neutral-900 mt-1 transition-all hover:scale-[1.02] hover:shadow-lg disabled:opacity-50"
                  style={{ background: `linear-gradient(135deg, ${GOLD_LIGHT} 0%, ${GOLD} 100%)`, boxShadow: "0 2px 12px rgba(196,145,42,0.22)" }}
                >
                  {loading ? "Sending…" : "Send Reset Link"}
                </button>
              </form>
            </>
          )}
        </div>

        {!sent && (
          <Link href="/" className="flex items-center justify-center gap-1.5 mt-5 text-[12px] text-neutral-400 hover:text-neutral-600 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to log in
          </Link>
        )}
      </div>
    </div>
  );
}
