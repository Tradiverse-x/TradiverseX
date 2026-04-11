import { useState, useEffect, useCallback } from "react";
import { useLocation } from "wouter";
import {
  Search, Shield, Check, X, Sparkles, Wrench, Loader2,
  AlertCircle, Clock, Users, TrendingUp, UserCheck, RefreshCw,
  Crown, Zap, ChevronRight, Calendar
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

const ADMIN_EMAIL = "shemar.anglin@gmail.com";
const API = import.meta.env.BASE_URL.replace(/\/$/, "");

interface UserRecord {
  email: string;
  name: string;
  isPremium: boolean;
  hasProTools: boolean;
  premiumExpiresAt?: string | null;
  createdAt?: string | null;
}

// ── API helpers ───────────────────────────────────────────────────────────────
async function fetchAllUsers(adminEmail: string): Promise<UserRecord[]> {
  const res = await fetch(`${API}/api/auth/admin/users?adminEmail=${encodeURIComponent(adminEmail)}`);
  if (!res.ok) throw new Error("Failed to load users");
  return res.json();
}

async function lookupUser(adminEmail: string, targetEmail: string): Promise<UserRecord> {
  const res = await fetch(`${API}/api/auth/admin/user/${encodeURIComponent(targetEmail)}?adminEmail=${encodeURIComponent(adminEmail)}`);
  if (!res.ok) { const err = await res.json().catch(() => ({})); throw new Error(err.error ?? "User not found"); }
  return res.json();
}

async function adminFetch(adminEmail: string, targetEmail: string, action: "grant" | "revoke", type: "premium" | "protools" | "both"): Promise<UserRecord> {
  const res = await fetch(`${API}/api/auth/admin/${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ adminEmail, targetEmail, type }),
  });
  if (!res.ok) { const err = await res.json().catch(() => ({})); throw new Error(err.error ?? "Request failed"); }
  return res.json();
}

async function adminGrantTrial(adminEmail: string, targetEmail: string): Promise<UserRecord> {
  const res = await fetch(`${API}/api/auth/admin/grant-trial`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ adminEmail, targetEmail }),
  });
  if (!res.ok) { const err = await res.json().catch(() => ({})); throw new Error(err.error ?? "Request failed"); }
  return res.json();
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  const hrs = Math.floor(mins / 60);
  const days = Math.floor(hrs / 24);
  if (days > 0) return `${days}d ago`;
  if (hrs > 0) return `${hrs}h ago`;
  if (mins > 0) return `${mins}m ago`;
  return "Just now";
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function isNew24h(iso: string | null | undefined): boolean {
  if (!iso) return false;
  return Date.now() - new Date(iso).getTime() < 24 * 60 * 60 * 1000;
}

function formatExpiry(iso: string) {
  const d = new Date(iso);
  const diffMs = d.getTime() - Date.now();
  if (diffMs <= 0) return "Expired";
  const hrs = Math.floor(diffMs / (1000 * 60 * 60));
  const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  return hrs > 0 ? `${hrs}h ${mins}m left` : `${mins}m left`;
}

// ── Sub-components ────────────────────────────────────────────────────────────
function StatCard({ label, value, sub, icon: Icon, accent }: { label: string; value: number | string; sub?: string; icon: typeof Users; accent?: string }) {
  return (
    <div className="bg-white rounded-2xl border border-neutral-200 px-5 py-4">
      <div className="flex items-start justify-between mb-3">
        <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">{label}</p>
        <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center", accent ?? "bg-neutral-100")}>
          <Icon className="w-3.5 h-3.5 text-neutral-600" />
        </div>
      </div>
      <p className="text-3xl font-extrabold text-neutral-900 leading-none">{value}</p>
      {sub && <p className="text-[11px] text-neutral-400 mt-1">{sub}</p>}
    </div>
  );
}

function PlanBadge({ isPremium, hasProTools, premiumExpiresAt }: { isPremium: boolean; hasProTools: boolean; premiumExpiresAt?: string | null }) {
  const isTrial = !!premiumExpiresAt && isPremium;
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {isPremium ? (
        <span className={cn("inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full",
          isTrial ? "bg-amber-100 text-amber-700" : "bg-neutral-900 text-white")}>
          <Crown className="w-2.5 h-2.5" />
          {isTrial ? "Trial" : "Premium"}
        </span>
      ) : null}
      {hasProTools ? (
        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
          <Zap className="w-2.5 h-2.5" />
          Pro
        </span>
      ) : null}
      {!isPremium && !hasProTools && (
        <span className="text-[10px] font-medium text-neutral-400">Free</span>
      )}
    </div>
  );
}

// ── Overview tab ──────────────────────────────────────────────────────────────
function OverviewTab({ users, onRefresh, loading }: { users: UserRecord[]; onRefresh: () => void; loading: boolean }) {
  const newToday = users.filter(u => isNew24h(u.createdAt));
  const premiumCount = users.filter(u => u.isPremium).length;
  const proCount = users.filter(u => u.hasProTools).length;
  const freeCount = users.filter(u => !u.isPremium && !u.hasProTools).length;

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard label="Total Users" value={users.length} sub="all time" icon={Users} />
        <StatCard label="New (24h)" value={newToday.length} sub={newToday.length === 1 ? "signup" : "signups"} icon={TrendingUp} accent="bg-green-100" />
        <StatCard label="Premium" value={premiumCount} sub={`${freeCount} free`} icon={Crown} accent="bg-neutral-900" />
        <StatCard label="Pro Tools" value={proCount} sub="lifetime" icon={Zap} accent="bg-blue-100" />
      </div>

      {/* Recent signups */}
      <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-neutral-100">
          <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">All Users — Newest First</p>
          <button
            onClick={onRefresh}
            disabled={loading}
            className="flex items-center gap-1.5 text-[11px] font-semibold text-neutral-500 hover:text-neutral-800 transition-colors"
          >
            <RefreshCw className={cn("w-3 h-3", loading && "animate-spin")} />
            Refresh
          </button>
        </div>

        {users.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <Users className="w-8 h-8 text-neutral-200 mx-auto mb-2" />
            <p className="text-sm text-neutral-400">No users yet</p>
          </div>
        ) : (
          <div className="divide-y divide-neutral-50">
            {users.map(u => (
              <div key={u.email} className="flex items-center gap-3 px-5 py-3 hover:bg-neutral-50 transition-colors">
                {/* Avatar */}
                <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-[12px] font-bold text-neutral-500">{u.name.charAt(0).toUpperCase()}</span>
                </div>

                {/* Name + email */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-[13px] font-semibold text-neutral-900 truncate">{u.name}</p>
                    {isNew24h(u.createdAt) && (
                      <span className="flex-shrink-0 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-green-100 text-green-700 uppercase tracking-wide">New</span>
                    )}
                  </div>
                  <p className="text-[11px] text-neutral-400 truncate">{u.email}</p>
                </div>

                {/* Plan */}
                <PlanBadge isPremium={u.isPremium} hasProTools={u.hasProTools} premiumExpiresAt={u.premiumExpiresAt} />

                {/* Date */}
                <div className="text-right flex-shrink-0 hidden sm:block">
                  {u.createdAt ? (
                    <>
                      <p className="text-[11px] font-medium text-neutral-500">{timeAgo(u.createdAt)}</p>
                      <p className="text-[10px] text-neutral-300">{formatDate(u.createdAt)}</p>
                    </>
                  ) : (
                    <p className="text-[11px] text-neutral-300">—</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Access tab ────────────────────────────────────────────────────────────────
function AccessTab({ adminEmail }: { adminEmail: string }) {
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<UserRecord | null>(null);
  const [searching, setSearching] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setSearching(true); setError(""); setSuccess(""); setFound(null);
    try { setFound(await lookupUser(adminEmail, query.trim())); }
    catch (err: unknown) { setError(err instanceof Error ? err.message : "User not found"); }
    finally { setSearching(false); }
  }

  async function handleAction(action: "grant" | "revoke", type: "premium" | "protools" | "both") {
    if (!found) return;
    const key = `${action}-${type}`;
    setLoading(key); setError(""); setSuccess("");
    try {
      const updated = await adminFetch(adminEmail, found.email, action, type);
      setFound(updated);
      const label = type === "both" ? "Full Access" : type === "premium" ? "Premium" : "Pro Tools";
      setSuccess(`${action === "grant" ? "Granted" : "Revoked"} ${label} for ${updated.email}`);
    } catch (err: unknown) { setError(err instanceof Error ? err.message : "Action failed"); }
    finally { setLoading(null); }
  }

  async function handleTrial() {
    if (!found) return;
    setLoading("trial"); setError(""); setSuccess("");
    try {
      const updated = await adminGrantTrial(adminEmail, found.email);
      setFound(updated);
      setSuccess(`24-hour trial granted to ${updated.email}`);
    } catch (err: unknown) { setError(err instanceof Error ? err.message : "Action failed"); }
    finally { setLoading(null); }
  }

  const trialActive = !!found?.premiumExpiresAt && found.isPremium && new Date(found.premiumExpiresAt) > new Date();

  return (
    <div className="max-w-xl space-y-5">
      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="email" value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Enter user email address..."
            className="w-full pl-9 pr-4 py-2.5 text-sm border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
          />
        </div>
        <button type="submit" disabled={searching || !query.trim()}
          className="flex items-center gap-2 bg-neutral-900 text-white text-sm font-semibold rounded-xl px-4 py-2.5 hover:bg-neutral-700 disabled:opacity-50 transition-colors">
          {searching ? <Loader2 className="w-4 h-4 animate-spin" /> : "Look Up"}
        </button>
      </form>

      {/* Feedback */}
      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />{error}
        </div>
      )}
      {success && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl px-4 py-3">
          <Check className="w-4 h-4 flex-shrink-0" />{success}
        </div>
      )}

      {/* User card */}
      {found && (
        <div className="bg-white border border-neutral-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-neutral-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center">
                <span className="text-[14px] font-bold text-neutral-500">{found.name.charAt(0).toUpperCase()}</span>
              </div>
              <div>
                <p className="font-bold text-neutral-900 text-sm">{found.name}</p>
                <p className="text-xs text-neutral-400">{found.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <PlanBadge isPremium={found.isPremium} hasProTools={found.hasProTools} premiumExpiresAt={found.premiumExpiresAt} />
              {trialActive && found.premiumExpiresAt && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 flex items-center gap-1">
                  <Clock className="w-2.5 h-2.5" />{formatExpiry(found.premiumExpiresAt)}
                </span>
              )}
            </div>
          </div>

          <div className="px-5 py-4 space-y-4">
            {/* Trial */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">Promo Trial</p>
              <button onClick={handleTrial} disabled={!!loading}
                className="flex items-center gap-1.5 text-xs font-bold bg-amber-500 text-white rounded-xl px-3 py-2 hover:bg-amber-600 disabled:opacity-50 transition-colors">
                {loading === "trial" ? <Loader2 className="w-3 h-3 animate-spin" /> : <Clock className="w-3 h-3" />}
                Grant 24h Free Trial
              </button>
            </div>

            <div className="h-px bg-neutral-100" />

            {/* Grant */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">Grant Access</p>
              <div className="flex flex-wrap gap-2">
                {!found.isPremium && (
                  <button onClick={() => handleAction("grant", "premium")} disabled={!!loading}
                    className="flex items-center gap-1.5 text-xs font-bold bg-neutral-900 text-white rounded-xl px-3 py-2 hover:bg-neutral-700 disabled:opacity-50 transition-colors">
                    {loading === "grant-premium" ? <Loader2 className="w-3 h-3 animate-spin" /> : <Crown className="w-3 h-3" />}
                    Grant Premium
                  </button>
                )}
                {!found.hasProTools && (
                  <button onClick={() => handleAction("grant", "protools")} disabled={!!loading}
                    className="flex items-center gap-1.5 text-xs font-bold bg-neutral-900 text-white rounded-xl px-3 py-2 hover:bg-neutral-700 disabled:opacity-50 transition-colors">
                    {loading === "grant-protools" ? <Loader2 className="w-3 h-3 animate-spin" /> : <Zap className="w-3 h-3" />}
                    Grant Pro Tools
                  </button>
                )}
                {(!found.isPremium || !found.hasProTools) && (
                  <button onClick={() => handleAction("grant", "both")} disabled={!!loading}
                    className="flex items-center gap-1.5 text-xs font-bold bg-neutral-900 text-white rounded-xl px-3 py-2 hover:bg-neutral-700 disabled:opacity-50 transition-colors">
                    {loading === "grant-both" ? <Loader2 className="w-3 h-3 animate-spin" /> : <Shield className="w-3 h-3" />}
                    Grant Full Access
                  </button>
                )}
                {found.isPremium && found.hasProTools && (
                  <p className="text-xs text-neutral-400 italic">Full access already active.</p>
                )}
              </div>
            </div>

            <div className="h-px bg-neutral-100" />

            {/* Revoke */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">Revoke Access</p>
              <div className="flex flex-wrap gap-2">
                {found.isPremium && (
                  <button onClick={() => handleAction("revoke", "premium")} disabled={!!loading}
                    className="flex items-center gap-1.5 text-xs font-bold border border-red-200 text-red-600 bg-red-50 rounded-xl px-3 py-2 hover:bg-red-100 disabled:opacity-50 transition-colors">
                    {loading === "revoke-premium" ? <Loader2 className="w-3 h-3 animate-spin" /> : <X className="w-3 h-3" />}
                    Revoke Premium
                  </button>
                )}
                {found.hasProTools && (
                  <button onClick={() => handleAction("revoke", "protools")} disabled={!!loading}
                    className="flex items-center gap-1.5 text-xs font-bold border border-red-200 text-red-600 bg-red-50 rounded-xl px-3 py-2 hover:bg-red-100 disabled:opacity-50 transition-colors">
                    {loading === "revoke-protools" ? <Loader2 className="w-3 h-3 animate-spin" /> : <X className="w-3 h-3" />}
                    Revoke Pro Tools
                  </button>
                )}
                {(found.isPremium || found.hasProTools) && (
                  <button onClick={() => handleAction("revoke", "both")} disabled={!!loading}
                    className="flex items-center gap-1.5 text-xs font-bold border border-red-200 text-red-600 bg-red-50 rounded-xl px-3 py-2 hover:bg-red-100 disabled:opacity-50 transition-colors">
                    {loading === "revoke-both" ? <Loader2 className="w-3 h-3 animate-spin" /> : <X className="w-3 h-3" />}
                    Revoke All
                  </button>
                )}
                {!found.isPremium && !found.hasProTools && (
                  <p className="text-xs text-neutral-400 italic">No access to revoke.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
type Tab = "overview" | "access";

export default function AdminPage() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [tab, setTab] = useState<Tab>("overview");
  const [allUsers, setAllUsers] = useState<UserRecord[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  if (!user || user.email !== ADMIN_EMAIL) {
    navigate("/today");
    return null;
  }

  const loadUsers = useCallback(async () => {
    setLoadingUsers(true);
    try { setAllUsers(await fetchAllUsers(user.email)); }
    catch { /* silent */ }
    finally { setLoadingUsers(false); }
  }, [user.email]);

  useEffect(() => { loadUsers(); }, [loadUsers]);

  const newToday = allUsers.filter(u => isNew24h(u.createdAt)).length;

  const tabs: { id: Tab; label: string; icon: typeof Users }[] = [
    { id: "overview", label: "Overview", icon: Users },
    { id: "access", label: "Access Management", icon: Shield },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="w-4 h-4 text-neutral-400" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Admin</span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900">Dashboard</h1>
            <p className="text-neutral-500 text-sm mt-1">
              {allUsers.length} total user{allUsers.length !== 1 ? "s" : ""}
              {newToday > 0 && (
                <span className="ml-2 inline-flex items-center gap-1 text-green-600 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                  {newToday} new today
                </span>
              )}
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
            <Calendar className="w-3 h-3" />
            {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-neutral-100 rounded-xl p-1 mb-6 w-fit">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all",
              tab === t.id ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500 hover:text-neutral-700"
            )}
          >
            <t.icon className="w-3.5 h-3.5" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {tab === "overview" && (
        <OverviewTab users={allUsers} onRefresh={loadUsers} loading={loadingUsers} />
      )}
      {tab === "access" && (
        <AccessTab adminEmail={user.email} />
      )}
    </div>
  );
}
