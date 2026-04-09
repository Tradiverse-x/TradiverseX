import { useState } from "react";
import { useLocation, Link } from "wouter";
import { User, LogOut, Sparkles, CheckCircle2, Crown, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function AccountPage() {
  const { user, logout, activatePremium } = useAuth();
  const [, navigate] = useLocation();
  const [showPremiumDemo, setShowPremiumDemo] = useState(false);

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-neutral-900">Account</h1>
        <p className="text-neutral-500 text-sm mt-1">Manage your Tradiverse membership</p>
      </div>

      {/* Profile card */}
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6 mb-4">
        <div className="flex items-center gap-4 mb-5">
          <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-base font-bold text-neutral-900">{user.name}</p>
            <p className="text-sm text-neutral-500">{user.email}</p>
          </div>
        </div>

        <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-neutral-500 uppercase tracking-widest mb-1">Current Plan</p>
              <div className="flex items-center gap-2">
                {user.isPremium ? (
                  <>
                    <Crown className="w-4 h-4 text-neutral-700" />
                    <span className="text-base font-bold text-neutral-900">Premium</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-neutral-900 text-white rounded-full">Active</span>
                  </>
                ) : (
                  <>
                    <span className="text-base font-bold text-neutral-900">Free</span>
                    <span className="text-[10px] font-medium px-2 py-0.5 bg-neutral-200 text-neutral-600 rounded-full">Limited Access</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Premium CTA or Status */}
      {user.isPremium ? (
        <div className="bg-neutral-900 rounded-2xl p-5 mb-4 text-white">
          <div className="flex items-center gap-3 mb-3">
            <Sparkles className="w-5 h-5 text-neutral-300" />
            <p className="font-bold">You have full access</p>
          </div>
          {["All 12 lessons unlocked", "All quizzes available", "All premium resources", "Full glossary access"].map((item) => (
            <div key={item} className="flex items-center gap-2 py-0.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
              <span className="text-xs text-neutral-300">{item}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 mb-4">
          <p className="text-sm font-bold text-neutral-900 mb-1">Upgrade to Premium</p>
          <p className="text-xs text-neutral-500 mb-4">Unlock all lessons, quizzes, and resources to accelerate your trading education.</p>
          <Link
            href="/upgrade"
            className="flex items-center justify-center gap-2 w-full bg-neutral-900 hover:bg-neutral-700 text-white font-semibold text-sm rounded-xl py-2.5 transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            View Premium Plans
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Developer testing */}
      <div className="bg-neutral-50 border border-dashed border-neutral-300 rounded-2xl p-4 mb-4">
        <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Developer / Testing Mode</p>
        <p className="text-xs text-neutral-500 mb-3">Use these to test premium flows without a real Stripe payment.</p>
        {!user.isPremium ? (
          <button
            onClick={() => { activatePremium(); setShowPremiumDemo(true); }}
            className="text-xs font-semibold px-4 py-2 bg-neutral-200 text-neutral-700 rounded-xl hover:bg-neutral-300 transition-colors"
          >
            Simulate Premium Access
          </button>
        ) : (
          <p className="text-xs text-neutral-400 font-medium">✓ Premium simulated. Reload to see premium features.</p>
        )}
        {showPremiumDemo && (
          <p className="mt-2 text-xs text-neutral-600 font-medium">Premium activated! Navigate to any locked lesson to test access.</p>
        )}
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 transition-colors"
      >
        <LogOut className="w-4 h-4" />
        Sign Out
      </button>
    </div>
  );
}
