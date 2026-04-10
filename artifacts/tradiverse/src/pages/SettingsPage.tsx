import { useState } from "react";
import { Link } from "wouter";
import { User, CreditCard, Mail, Settings, Eye, EyeOff, Check, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { STRIPE_LINKS } from "@/lib/stripeLinks";

function ChangePasswordForm({ onSuccess }: { onSuccess: () => void }) {
  const { changePassword } = useAuth();
  const [email, setEmail] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (newPass !== confirmPass) { setError("Passwords do not match."); return; }
    setLoading(true);
    const result = await changePassword(email, newPass);
    setLoading(false);
    if (result.error) { setError(result.error); return; }
    onSuccess();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 pt-1">
      {/* Email verify */}
      <div>
        <label className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-1 block">Verify your email</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Enter your account email"
          required
          className="w-full text-sm px-3 py-2.5 rounded-xl border border-neutral-200 bg-neutral-50 focus:outline-none focus:border-neutral-400 focus:bg-white transition-colors"
        />
      </div>

      {/* New password */}
      <div>
        <label className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-1 block">New password</label>
        <div className="relative">
          <input
            type={showNew ? "text" : "password"}
            value={newPass}
            onChange={e => setNewPass(e.target.value)}
            placeholder="Min. 6 characters"
            required
            className="w-full text-sm px-3 py-2.5 pr-10 rounded-xl border border-neutral-200 bg-neutral-50 focus:outline-none focus:border-neutral-400 focus:bg-white transition-colors"
          />
          <button type="button" onClick={() => setShowNew(!showNew)} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600">
            {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Confirm password */}
      <div>
        <label className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-1 block">Confirm new password</label>
        <div className="relative">
          <input
            type={showConfirm ? "text" : "password"}
            value={confirmPass}
            onChange={e => setConfirmPass(e.target.value)}
            placeholder="Re-enter new password"
            required
            className="w-full text-sm px-3 py-2.5 pr-10 rounded-xl border border-neutral-200 bg-neutral-50 focus:outline-none focus:border-neutral-400 focus:bg-white transition-colors"
          />
          <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600">
            {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {error && <p className="text-[12px] text-red-500 font-medium">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 rounded-xl bg-neutral-900 text-white text-sm font-bold hover:bg-neutral-700 transition-colors disabled:opacity-50"
      >
        {loading ? "Saving…" : "Save New Password"}
      </button>
    </form>
  );
}

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordChanged, setPasswordChanged] = useState(false);

  if (!user) return null;

  function handlePasswordSuccess() {
    setChangingPassword(false);
    setPasswordChanged(true);
    setTimeout(() => setPasswordChanged(false), 4000);
  }

  return (
    <div className="max-w-xl mx-auto py-4">
      <div className="flex items-center gap-2 mb-1">
        <Settings className="w-4 h-4 text-neutral-400" />
        <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Settings</p>
      </div>
      <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-6">Account Settings</h1>

      {/* Profile */}
      <section className="bg-white rounded-2xl border border-neutral-200 shadow-sm mb-4 overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-4 border-b border-neutral-100">
          <User className="w-4 h-4 text-neutral-400" />
          <p className="text-xs font-bold text-neutral-900 uppercase tracking-widest">Profile</p>
        </div>
        <div className="px-5 py-4 space-y-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-1">Name</p>
            <p className="text-sm font-semibold text-neutral-800">{user.name}</p>
          </div>
          <div className="h-px bg-neutral-100" />
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-1">Email</p>
            <p className="text-sm font-semibold text-neutral-800">{user.email}</p>
          </div>
          <div className="h-px bg-neutral-100" />

          {/* Password change */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400">Password</p>
              {!changingPassword && !passwordChanged && (
                <button
                  onClick={() => setChangingPassword(true)}
                  className="text-[11px] font-bold text-neutral-900 hover:underline transition-colors"
                >
                  Change
                </button>
              )}
            </div>

            {passwordChanged && (
              <div className="flex items-center gap-1.5 text-[12px] font-medium text-green-600">
                <Check className="w-3.5 h-3.5" />
                Password updated successfully
              </div>
            )}

            {!changingPassword && !passwordChanged && (
              <p className="text-[12px] text-neutral-400">••••••••</p>
            )}

            {changingPassword && (
              <>
                <ChangePasswordForm onSuccess={handlePasswordSuccess} />
                <button
                  onClick={() => setChangingPassword(false)}
                  className="mt-2 text-[11px] text-neutral-400 hover:text-neutral-600 transition-colors"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Billing */}
      <section className="bg-white rounded-2xl border border-neutral-200 shadow-sm mb-4 overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-4 border-b border-neutral-100">
          <CreditCard className="w-4 h-4 text-neutral-400" />
          <p className="text-xs font-bold text-neutral-900 uppercase tracking-widest">Billing</p>
        </div>
        <div className="px-5 py-4 space-y-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-2">Subscription Status</p>
            {user.isPremium ? (
              <span className="inline-flex items-center text-[11px] font-bold px-2 py-1 bg-neutral-900 text-white rounded-full">Active — $29.99 / month</span>
            ) : (
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-500">No active subscription</span>
                <Link href="/upgrade" className="text-xs font-bold px-3 py-1.5 bg-neutral-900 text-white rounded-lg hover:bg-neutral-700 transition-colors">
                  Upgrade
                </Link>
              </div>
            )}
          </div>

          {user.isPremium && (
            <>
              <div className="h-px bg-neutral-100" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-1">Manage Subscription</p>
                <p className="text-[12px] text-neutral-500 mb-2">Update billing, change plan, or cancel. Access continues until the end of your billing period.</p>
                {import.meta.env.VITE_STRIPE_PORTAL_URL ? (
                  <a
                    href={import.meta.env.VITE_STRIPE_PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold px-3 py-2 rounded-lg bg-neutral-100 text-neutral-700 hover:bg-neutral-200 transition-colors"
                  >
                    Manage Subscription →
                  </a>
                ) : (
                  <a href="mailto:support@tradiversehq.com?subject=Cancel Subscription" className="text-[12px] font-medium text-neutral-500 hover:text-neutral-900 hover:underline transition-colors">
                    Request cancellation via email →
                  </a>
                )}
              </div>
            </>
          )}

          <div className="h-px bg-neutral-100" />

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-1">Pro Tools</p>
            {user.hasProTools ? (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2 py-1 rounded-full" style={{ background: "rgba(212,160,23,0.1)", color: "#D4A017" }}>
                <Sparkles className="w-3 h-3" /> Active — Lifetime Access
              </span>
            ) : user.isPremium ? (
              <div className="rounded-xl border p-3" style={{ borderColor: "rgba(212,160,23,0.25)", background: "rgba(212,160,23,0.04)" }}>
                <p className="text-[11px] font-bold mb-0.5" style={{ color: "#D4A017" }}>Bundle offer for Premium members</p>
                <p className="text-[12px] text-neutral-600 mb-2">Add Pro Tools at your exclusive member rate — one-time, lifetime access.</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-sm font-extrabold text-neutral-900">$39.99</span>
                    <span className="text-xs text-neutral-400 line-through">$49.99</span>
                  </div>
                  <a
                    href={STRIPE_LINKS.proBundle}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold px-3 py-1.5 rounded-lg transition-colors"
                    style={{ background: "rgba(212,160,23,0.12)", color: "#D4A017" }}
                  >
                    Unlock Pro Tools
                  </a>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm text-neutral-500">Not activated</span>
                  <p className="text-[11px] text-neutral-400">$49.99 lifetime</p>
                </div>
                <a
                  href={STRIPE_LINKS.proFull}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold px-3 py-1.5 rounded-lg transition-colors"
                  style={{ background: "rgba(212,160,23,0.1)", color: "#D4A017" }}
                >
                  Unlock
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="bg-white rounded-2xl border border-neutral-200 shadow-sm mb-6 overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-4 border-b border-neutral-100">
          <Mail className="w-4 h-4 text-neutral-400" />
          <p className="text-xs font-bold text-neutral-900 uppercase tracking-widest">Support</p>
        </div>
        <div className="px-5 py-4">
          <p className="text-sm text-neutral-600 mb-1">Need help? We're here anytime.</p>
          <a href="mailto:support@tradiversehq.com" className="text-sm font-semibold text-neutral-900 hover:underline">
            support@tradiversehq.com
          </a>
        </div>
      </section>

      {/* Legal links */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/privacy-policy" className="text-[11px] text-neutral-400 hover:text-neutral-600 transition-colors">Privacy Policy</Link>
        <Link href="/terms-of-service" className="text-[11px] text-neutral-400 hover:text-neutral-600 transition-colors">Terms of Service</Link>
        <Link href="/refund-policy" className="text-[11px] text-neutral-400 hover:text-neutral-600 transition-colors">Refund Policy</Link>
      </div>

      {/* Sign out */}
      <button
        onClick={logout}
        className={cn("text-xs font-medium text-neutral-400 hover:text-neutral-600 transition-colors")}
      >
        Sign out of {user.email}
      </button>
    </div>
  );
}
