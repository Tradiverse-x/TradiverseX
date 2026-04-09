import { useState } from "react";
import { Link } from "wouter";
import { Eye, EyeOff, Check, ArrowLeft } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const GOLD = "#C4912A";
const LOGO_URL = `${import.meta.env.BASE_URL}logo-full.png`;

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

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (newPass !== confirmPass) { setError("Passwords do not match."); return; }
    if (newPass.length < 6) { setError("Password must be at least 6 characters."); return; }
    setLoading(true);
    const result = changePassword(email, newPass);
    setLoading(false);
    if (result.error) { setError(result.error); return; }
    setDone(true);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-neutral-950 px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img src={LOGO_URL} alt="Tradiverse.X" className="h-10 object-contain" />
        </div>

        <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-7">
          {done ? (
            /* Success state */
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                <Check className="w-6 h-6 text-green-400" />
              </div>
              <h2 className="text-lg font-bold text-white mb-2">Password updated</h2>
              <p className="text-[13px] text-neutral-400 mb-6">Your password has been changed. You can now log in with your new credentials.</p>
              <Link
                href="/"
                className="inline-block w-full text-center py-3 rounded-xl text-[14px] font-bold text-neutral-900 transition-all hover:opacity-90"
                style={{ background: GOLD }}
              >
                Back to Log In
              </Link>
            </div>
          ) : (
            /* Form */
            <>
              <div className="mb-6">
                <h2 className="text-lg font-bold text-white mb-1">Reset your password</h2>
                <p className="text-[13px] text-neutral-400">Enter your account email and choose a new password.</p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                {/* Email */}
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-neutral-500 mb-1 block">Account email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-neutral-700 bg-neutral-800 text-[14px] text-white placeholder:text-neutral-500 outline-none focus:border-neutral-500 transition-colors"
                  />
                </div>

                {/* New password */}
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-neutral-500 mb-1 block">New password</label>
                  <div className="relative">
                    <input
                      type={showNew ? "text" : "password"}
                      value={newPass}
                      onChange={e => setNewPass(e.target.value)}
                      placeholder="Min. 6 characters"
                      required
                      className="w-full px-4 py-3 pr-11 rounded-xl border border-neutral-700 bg-neutral-800 text-[14px] text-white placeholder:text-neutral-500 outline-none focus:border-neutral-500 transition-colors"
                    />
                    <button type="button" onClick={() => setShowNew(!showNew)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300">
                      {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Confirm password */}
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-neutral-500 mb-1 block">Confirm new password</label>
                  <div className="relative">
                    <input
                      type={showConfirm ? "text" : "password"}
                      value={confirmPass}
                      onChange={e => setConfirmPass(e.target.value)}
                      placeholder="Re-enter new password"
                      required
                      className="w-full px-4 py-3 pr-11 rounded-xl border border-neutral-700 bg-neutral-800 text-[14px] text-white placeholder:text-neutral-500 outline-none focus:border-neutral-500 transition-colors"
                    />
                    <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300">
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {error && <p className="text-[12px] text-red-400 font-medium px-1">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl text-[15px] font-bold text-neutral-900 mt-1 transition-all hover:opacity-90 disabled:opacity-50"
                  style={{ background: GOLD }}
                >
                  {loading ? "Saving…" : "Set New Password"}
                </button>
              </form>
            </>
          )}
        </div>

        {/* Back link */}
        {!done && (
          <Link href="/" className="flex items-center justify-center gap-1.5 mt-5 text-[12px] text-neutral-500 hover:text-neutral-300 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to log in
          </Link>
        )}
      </div>
    </div>
  );
}
