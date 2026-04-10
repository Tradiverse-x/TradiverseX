import { useState } from "react";
import { Link } from "wouter";
import { Eye, EyeOff, Check, ArrowLeft } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const GOLD = "#C4912A";
const GOLD_LIGHT = "#e8b84b";
const LOGO_URL = `${import.meta.env.BASE_URL}logo-full-v2.png`;

export default function ForgotPasswordPage() {
  const { changePassword } = useAuth();

  const [email, setEmail] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (newPass !== confirmPass) { setError("Passwords do not match."); return; }
    if (newPass.length < 6) { setError("Password must be at least 6 characters."); return; }
    setLoading(true);
    const result = await changePassword(email, newPass);
    setLoading(false);
    if (result.error) { setError(result.error); return; }
    setDone(true);
  }

  const inputClass = "w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-[14px] text-neutral-800 placeholder:text-neutral-400 outline-none focus:border-yellow-400 focus:bg-white transition-colors";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img src={LOGO_URL} alt="Tradiverse.X" className="h-12 object-contain" />
        </div>

        <div
          className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-7"
          style={{ boxShadow: "0 4px 24px rgba(196,145,42,0.08), 0 1px 4px rgba(0,0,0,0.06)" }}
        >
          {/* Gold top accent line */}
          <div className="h-0.5 rounded-full mb-6" style={{ background: `linear-gradient(90deg, ${GOLD}, ${GOLD_LIGHT}, ${GOLD})` }} />

          {done ? (
            /* Success state */
            <div className="text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(196,145,42,0.1)" }}>
                <Check className="w-6 h-6" style={{ color: GOLD }} />
              </div>
              <h2 className="text-lg font-bold text-neutral-900 mb-2">Password updated</h2>
              <p className="text-[13px] text-neutral-500 mb-6">Your password has been changed. You can now log in with your new credentials.</p>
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
                <h2 className="text-xl font-bold text-neutral-900 mb-1">Reset your password</h2>
                <p className="text-[13px] text-neutral-500">Enter your account email and choose a new password.</p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-1 block">Account email</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required className={inputClass} />
                </div>

                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-1 block">New password</label>
                  <div className="relative">
                    <input type={showNew ? "text" : "password"} value={newPass} onChange={e => setNewPass(e.target.value)} placeholder="Min. 6 characters" required className={inputClass + " pr-11"} />
                    <button type="button" onClick={() => setShowNew(!showNew)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600">
                      {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-1 block">Confirm new password</label>
                  <div className="relative">
                    <input type={showConfirm ? "text" : "password"} value={confirmPass} onChange={e => setConfirmPass(e.target.value)} placeholder="Re-enter new password" required className={inputClass + " pr-11"} />
                    <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600">
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {error && <p className="text-[12px] text-red-500 font-medium px-1">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl text-[15px] font-bold text-neutral-900 mt-1 transition-all hover:scale-[1.02] hover:shadow-lg disabled:opacity-50"
                  style={{ background: `linear-gradient(135deg, ${GOLD_LIGHT} 0%, ${GOLD} 100%)`, boxShadow: "0 2px 12px rgba(196,145,42,0.22)" }}
                >
                  {loading ? "Saving…" : "Set New Password"}
                </button>
              </form>
            </>
          )}
        </div>

        {!done && (
          <Link href="/" className="flex items-center justify-center gap-1.5 mt-5 text-[12px] text-neutral-400 hover:text-neutral-600 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to log in
          </Link>
        )}
      </div>
    </div>
  );
}
