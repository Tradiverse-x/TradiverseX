import { Link } from "wouter";
import { User, CreditCard, Mail, Settings } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { user, logout } = useAuth();

  if (!user) return null;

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
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-1">Password</p>
            <p className="text-[12px] text-neutral-500">Contact us to change your password.</p>
            <a href="mailto:tradiverse.x@gmail.com?subject=Password Change Request" className="text-[12px] font-medium text-neutral-900 hover:underline">
              tradiverse.x@gmail.com
            </a>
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
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center text-[11px] font-bold px-2 py-1 bg-neutral-900 text-white rounded-full">Active — $29.99 / month</span>
              </div>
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
                <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-1">Cancel Subscription</p>
                <p className="text-[12px] text-neutral-500 mb-2">Access continues until the end of your billing period.</p>
                <a href="mailto:tradiverse.x@gmail.com?subject=Cancel Subscription" className="text-[12px] font-medium text-neutral-500 hover:text-neutral-900 hover:underline transition-colors">
                  Request cancellation via email →
                </a>
              </div>
            </>
          )}

          <div className="h-px bg-neutral-100" />

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-1">Pro Tools</p>
            {user.hasProTools ? (
              <span className="text-sm font-semibold text-neutral-800">Active — Lifetime Access</span>
            ) : (
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-500">Not activated</span>
                <Link href="/pro-tools" className="text-xs font-bold px-3 py-1.5 rounded-lg transition-colors" style={{ background: "rgba(212,160,23,0.1)", color: "#D4A017" }}>
                  Unlock
                </Link>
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
          <a href="mailto:tradiverse.x@gmail.com" className="text-sm font-semibold text-neutral-900 hover:underline">
            tradiverse.x@gmail.com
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
