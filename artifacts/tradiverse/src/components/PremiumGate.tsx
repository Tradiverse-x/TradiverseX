import { Lock, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/context/AuthContext";

interface PremiumGateProps {
  children: React.ReactNode;
  isPremium?: boolean;
  title?: string;
}

export function PremiumBadge() {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-neutral-900 text-white border border-neutral-700 tracking-wide">
      <Sparkles className="w-2.5 h-2.5" />
      Premium
    </span>
  );
}

export function LockedOverlay({ title }: { title?: string }) {
  const { user } = useAuth();

  return (
    <div className="relative rounded-2xl border border-neutral-200 overflow-hidden">
      {/* Blurred content placeholder */}
      <div className="h-40 bg-gradient-to-b from-neutral-50 to-neutral-100 flex items-end justify-center pb-4">
        <div className="space-y-2 w-full px-6 opacity-30 select-none">
          <div className="h-3 bg-neutral-400 rounded-full w-3/4 mx-auto" />
          <div className="h-3 bg-neutral-400 rounded-full w-1/2 mx-auto" />
          <div className="h-3 bg-neutral-400 rounded-full w-2/3 mx-auto" />
        </div>
      </div>

      {/* Lock overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm">
        <div className="w-10 h-10 bg-neutral-900 rounded-full flex items-center justify-center mb-3 shadow-lg">
          <Lock className="w-5 h-5 text-white" />
        </div>
        <p className="text-sm font-bold text-neutral-900 mb-0.5">Premium Content</p>
        {title && <p className="text-xs text-neutral-500 mb-4 text-center px-4">{title}</p>}
        {!user ? (
          <div className="flex gap-2">
            <Link href="/login" className="text-xs font-semibold px-4 py-2 border border-neutral-300 rounded-xl hover:bg-neutral-50 transition-colors">
              Log In
            </Link>
            <Link href="/signup" className="text-xs font-semibold px-4 py-2 bg-neutral-900 text-white rounded-xl hover:bg-neutral-700 transition-colors">
              Sign Up Free
            </Link>
          </div>
        ) : (
          <Link href="/upgrade" className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 bg-neutral-900 text-white rounded-xl hover:bg-neutral-700 transition-colors">
            <Sparkles className="w-3 h-3" />
            Unlock Premium
          </Link>
        )}
      </div>
    </div>
  );
}

export function PremiumCardBadge() {
  return (
    <div className="absolute top-3 right-3 flex items-center gap-1 bg-neutral-900 text-white text-[10px] font-bold px-2 py-1 rounded-full">
      <Lock className="w-2.5 h-2.5" />
      Premium
    </div>
  );
}

export default function PremiumGate({ children, isPremium, title }: PremiumGateProps) {
  const { user } = useAuth();
  if (!isPremium || user?.isPremium) return <>{children}</>;
  return <LockedOverlay title={title} />;
}
