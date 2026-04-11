import { useState } from "react";
import { useLocation } from "wouter";
import { Search, Shield, Check, X, Sparkles, Wrench, Loader2, AlertCircle, Clock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

const ADMIN_EMAIL = "shemar.anglin@gmail.com";

interface UserRecord {
  email: string;
  name: string;
  isPremium: boolean;
  hasProTools: boolean;
  premiumExpiresAt?: string | null;
}

const API = import.meta.env.BASE_URL.replace(/\/$/, "");

async function adminFetch(adminEmail: string, targetEmail: string, action: "grant" | "revoke", type: "premium" | "protools" | "both") {
  const res = await fetch(`${API}/api/auth/admin/${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ adminEmail, targetEmail, type }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? "Request failed");
  }
  return res.json() as Promise<UserRecord>;
}

async function adminGrantTrial(adminEmail: string, targetEmail: string): Promise<UserRecord> {
  const res = await fetch(`${API}/api/auth/admin/grant-trial`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ adminEmail, targetEmail }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? "Request failed");
  }
  return res.json() as Promise<UserRecord>;
}

async function lookupUser(adminEmail: string, targetEmail: string): Promise<UserRecord> {
  const res = await fetch(`${API}/api/auth/admin/user/${encodeURIComponent(targetEmail)}?adminEmail=${encodeURIComponent(adminEmail)}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? "User not found");
  }
  return res.json() as Promise<UserRecord>;
}

function StatusBadge({ active, label, icon: Icon }: { active: boolean; label: string; icon: typeof Sparkles }) {
  return (
    <div className={cn(
      "flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full",
      active ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-400"
    )}>
      <Icon className="w-3 h-3" />
      {label}
      {active ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
    </div>
  );
}

function formatExpiry(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diffMs = d.getTime() - now.getTime();
  if (diffMs <= 0) return "Expired";
  const hrs = Math.floor(diffMs / (1000 * 60 * 60));
  const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  if (hrs > 0) return `${hrs}h ${mins}m remaining`;
  return `${mins}m remaining`;
}

export default function AdminPage() {
  const { user } = useAuth();
  const [, navigate] = useLocation();

  const [query, setQuery] = useState("");
  const [found, setFound] = useState<UserRecord | null>(null);
  const [searching, setSearching] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  if (!user || user.email !== ADMIN_EMAIL) {
    navigate("/today");
    return null;
  }

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setSearching(true);
    setError("");
    setSuccess("");
    setFound(null);
    try {
      const result = await lookupUser(user!.email, query.trim());
      setFound(result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "User not found");
    } finally {
      setSearching(false);
    }
  }

  async function handleAction(action: "grant" | "revoke", type: "premium" | "protools" | "both") {
    if (!found) return;
    const key = `${action}-${type}`;
    setLoading(key);
    setError("");
    setSuccess("");
    try {
      const updated = await adminFetch(user!.email, found.email, action, type);
      setFound(updated);
      const label = type === "both" ? "Full Access" : type === "premium" ? "Premium" : "Pro Tools";
      setSuccess(`${action === "grant" ? "Granted" : "Revoked"} ${label} for ${updated.email}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Action failed");
    } finally {
      setLoading(null);
    }
  }

  async function handleTrial() {
    if (!found) return;
    setLoading("trial");
    setError("");
    setSuccess("");
    try {
      const updated = await adminGrantTrial(user!.email, found.email);
      setFound(updated);
      setSuccess(`24-hour Premium trial granted to ${updated.email} — expires automatically.`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Action failed");
    } finally {
      setLoading(null);
    }
  }

  const hasTimedTrial = !!found?.premiumExpiresAt && !found?.isPremium;
  const trialActive = hasTimedTrial && new Date(found!.premiumExpiresAt!) > new Date();

  return (
    <div className="max-w-xl mx-auto py-8">
      <div className="flex items-center gap-2 mb-1">
        <Shield className="w-4 h-4 text-neutral-400" />
        <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Admin</p>
      </div>
      <h1 className="text-2xl font-bold text-neutral-900 mb-1">Access Management</h1>
      <p className="text-sm text-neutral-400 mb-8">Grant or revoke Premium and Pro Tools access for any account.</p>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="email"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Enter user email address..."
            className="w-full pl-9 pr-4 py-2.5 text-sm border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
          />
        </div>
        <button
          type="submit"
          disabled={searching || !query.trim()}
          className="flex items-center gap-2 bg-neutral-900 text-white text-sm font-semibold rounded-xl px-4 py-2.5 hover:bg-neutral-700 disabled:opacity-50 transition-colors"
        >
          {searching ? <Loader2 className="w-4 h-4 animate-spin" /> : "Look Up"}
        </button>
      </form>

      {/* Error / Success */}
      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3 mb-5">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {error}
        </div>
      )}
      {success && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl px-4 py-3 mb-5">
          <Check className="w-4 h-4 flex-shrink-0" />
          {success}
        </div>
      )}

      {/* User card */}
      {found && (
        <div className="bg-white border border-neutral-200 rounded-2xl shadow-sm overflow-hidden">
          {/* User info */}
          <div className="px-5 py-4 border-b border-neutral-100">
            <p className="font-bold text-neutral-900 text-sm">{found.name}</p>
            <p className="text-xs text-neutral-400 mt-0.5">{found.email}</p>
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              <StatusBadge active={found.isPremium} label="Premium" icon={Sparkles} />
              <StatusBadge active={found.hasProTools} label="Pro Tools" icon={Wrench} />
              {trialActive && found.premiumExpiresAt && (
                <div className="flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-700">
                  <Clock className="w-3 h-3" />
                  Trial: {formatExpiry(found.premiumExpiresAt)}
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="px-5 py-4 space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-3">Actions</p>

            {/* Promo trial */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-neutral-600">Promo Trial</p>
              <button
                onClick={handleTrial}
                disabled={!!loading}
                className="flex items-center gap-1.5 text-xs font-bold bg-amber-500 text-white rounded-xl px-3 py-2 hover:bg-amber-600 disabled:opacity-50 transition-colors"
              >
                {loading === "trial" ? <Loader2 className="w-3 h-3 animate-spin" /> : <Clock className="w-3 h-3" />}
                Grant 24h Free Trial
              </button>
              <p className="text-[10px] text-neutral-400">Sets Premium access for exactly 24 hours. Cuts off automatically — no action needed.</p>
            </div>

            <div className="h-px bg-neutral-100" />

            {/* Grant section */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-neutral-600">Grant Permanent Access</p>
              <div className="flex flex-wrap gap-2">
                {!found.isPremium && (
                  <button
                    onClick={() => handleAction("grant", "premium")}
                    disabled={!!loading}
                    className="flex items-center gap-1.5 text-xs font-bold bg-neutral-900 text-white rounded-xl px-3 py-2 hover:bg-neutral-700 disabled:opacity-50 transition-colors"
                  >
                    {loading === "grant-premium" ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                    Grant Premium
                  </button>
                )}
                {!found.hasProTools && (
                  <button
                    onClick={() => handleAction("grant", "protools")}
                    disabled={!!loading}
                    className="flex items-center gap-1.5 text-xs font-bold bg-neutral-900 text-white rounded-xl px-3 py-2 hover:bg-neutral-700 disabled:opacity-50 transition-colors"
                  >
                    {loading === "grant-protools" ? <Loader2 className="w-3 h-3 animate-spin" /> : <Wrench className="w-3 h-3" />}
                    Grant Pro Tools
                  </button>
                )}
                {(!found.isPremium || !found.hasProTools) && (
                  <button
                    onClick={() => handleAction("grant", "both")}
                    disabled={!!loading}
                    className="flex items-center gap-1.5 text-xs font-bold bg-neutral-900 text-white rounded-xl px-3 py-2 hover:bg-neutral-700 disabled:opacity-50 transition-colors"
                  >
                    {loading === "grant-both" ? <Loader2 className="w-3 h-3 animate-spin" /> : <Shield className="w-3 h-3" />}
                    Grant Full Access
                  </button>
                )}
                {found.isPremium && found.hasProTools && (
                  <p className="text-xs text-neutral-400 italic">User already has full access.</p>
                )}
              </div>
            </div>

            <div className="h-px bg-neutral-100" />

            {/* Revoke section */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-neutral-600">Revoke Access</p>
              <div className="flex flex-wrap gap-2">
                {found.isPremium && (
                  <button
                    onClick={() => handleAction("revoke", "premium")}
                    disabled={!!loading}
                    className="flex items-center gap-1.5 text-xs font-bold border border-red-200 text-red-600 bg-red-50 rounded-xl px-3 py-2 hover:bg-red-100 disabled:opacity-50 transition-colors"
                  >
                    {loading === "revoke-premium" ? <Loader2 className="w-3 h-3 animate-spin" /> : <X className="w-3 h-3" />}
                    Revoke Premium
                  </button>
                )}
                {found.hasProTools && (
                  <button
                    onClick={() => handleAction("revoke", "protools")}
                    disabled={!!loading}
                    className="flex items-center gap-1.5 text-xs font-bold border border-red-200 text-red-600 bg-red-50 rounded-xl px-3 py-2 hover:bg-red-100 disabled:opacity-50 transition-colors"
                  >
                    {loading === "revoke-protools" ? <Loader2 className="w-3 h-3 animate-spin" /> : <X className="w-3 h-3" />}
                    Revoke Pro Tools
                  </button>
                )}
                {(found.isPremium || found.hasProTools) && (
                  <button
                    onClick={() => handleAction("revoke", "both")}
                    disabled={!!loading}
                    className="flex items-center gap-1.5 text-xs font-bold border border-red-200 text-red-600 bg-red-50 rounded-xl px-3 py-2 hover:bg-red-100 disabled:opacity-50 transition-colors"
                  >
                    {loading === "revoke-both" ? <Loader2 className="w-3 h-3 animate-spin" /> : <X className="w-3 h-3" />}
                    Revoke All Access
                  </button>
                )}
                {!found.isPremium && !found.hasProTools && (
                  <p className="text-xs text-neutral-400 italic">User has no access to revoke.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
