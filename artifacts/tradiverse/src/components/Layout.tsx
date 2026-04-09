import { useState } from "react";
import { Link, useLocation } from "wouter";
import { BookOpen, GraduationCap, Search, FileText, Menu, X, TrendingUp, ChevronRight, User, LogIn, Sparkles, Map, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/context/ProgressContext";

const navItems = [
  { href: "/", label: "Lessons", icon: BookOpen },
  { href: "/glossary", label: "Glossary", icon: Search },
  { href: "/quizzes", label: "Quizzes", icon: GraduationCap },
  { href: "/resources", label: "Resources", icon: FileText },
];

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const { completedLessons } = useProgress();
  const totalPath = 12;
  const pathCompleted = completedLessons.length;
  const pathPct = Math.min(100, Math.round((pathCompleted / totalPath) * 100));

  const isStartHere = location === "/start-here";
  const isPrograms = location.startsWith("/programs");

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-neutral-200 fixed top-0 left-0 h-full z-30 shadow-sm">
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-6 py-5 border-b border-neutral-100">
          <div className="w-8 h-8 bg-neutral-900 rounded-lg flex items-center justify-center shadow-sm">
            <TrendingUp className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <span className="text-[16px] font-extrabold text-neutral-900 tracking-tight leading-none">Tradiverse</span>
            <span className="text-[16px] font-extrabold leading-none" style={{ color: "#D4A017" }}>.X</span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {/* Start Here */}
          <div className="mb-1">
            <Link
              href="/start-here"
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all duration-150 group relative",
                isStartHere
                  ? "bg-neutral-900 text-white"
                  : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 border border-neutral-200 bg-neutral-50"
              )}
            >
              <Map className={cn("w-4 h-4 flex-shrink-0", isStartHere ? "text-white" : "text-neutral-500")} strokeWidth={1.8} />
              <span>Start Here</span>
              {pathPct > 0 && !isStartHere && (
                <span className="ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-neutral-200 text-neutral-600">{pathPct}%</span>
              )}
              {isStartHere && <ChevronRight className="w-3.5 h-3.5 ml-auto text-neutral-400" />}
            </Link>
            {pathPct > 0 && (
              <div className="mx-3 mt-1.5 h-1 bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-1 bg-neutral-900 rounded-full transition-all duration-500" style={{ width: `${pathPct}%` }} />
              </div>
            )}
          </div>

          <div className="pt-2">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 px-3 pb-2">Learn</p>
            {navItems.map(({ href, label, icon: Icon }) => {
              const isActive = location === href || (href !== "/" && location.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group",
                    isActive
                      ? "bg-neutral-900 text-white"
                      : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                  )}
                >
                  <Icon className={cn("w-4 h-4 flex-shrink-0", isActive ? "text-white" : "text-neutral-400 group-hover:text-neutral-700")} strokeWidth={1.8} />
                  {label}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto text-neutral-400" />}
                </Link>
              );
            })}
          </div>

          {/* Programs */}
          <div className="pt-3">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 px-3 pb-2">Programs</p>
            <Link
              href="/programs"
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all duration-150 group",
                isPrograms
                  ? "bg-neutral-900 text-white"
                  : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900"
              )}
            >
              <Zap className={cn("w-4 h-4 flex-shrink-0", isPrograms ? "text-white" : "text-neutral-500")} strokeWidth={1.8} />
              <span>Programs</span>
              <span className="ml-auto text-[8px] font-bold px-1.5 py-0.5 rounded-full" style={isPrograms ? {} : { background: "rgba(212,160,23,0.12)", color: "#D4A017" }}>
                {isPrograms ? "" : "NEW"}
              </span>
              {isPrograms && <ChevronRight className="w-3.5 h-3.5 ml-auto text-neutral-400" />}
            </Link>
          </div>

          {/* Account */}
          <div className="pt-3">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 px-3 pb-2">Account</p>
            {user ? (
              <>
                <Link
                  href="/account"
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150",
                    location === "/account" ? "bg-neutral-900 text-white" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                  )}
                >
                  <User className={cn("w-4 h-4", location === "/account" ? "text-white" : "text-neutral-400")} strokeWidth={1.8} />
                  Account
                  {location === "/account" && <ChevronRight className="w-3.5 h-3.5 ml-auto text-neutral-400" />}
                </Link>
                <button
                  onClick={logout}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 w-full transition-all"
                >
                  <LogIn className="w-4 h-4 text-neutral-400" strokeWidth={1.8} />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 transition-all">
                  <LogIn className="w-4 h-4 text-neutral-400" strokeWidth={1.8} />
                  Log In
                </Link>
                <Link href="/signup" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 transition-all">
                  <User className="w-4 h-4 text-neutral-400" strokeWidth={1.8} />
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </nav>

        {/* Footer */}
        <div className="px-4 pb-5">
          {user ? (
            <div className="bg-neutral-50 rounded-xl p-3 border border-neutral-200">
              <p className="text-[10px] font-semibold text-neutral-500 uppercase tracking-widest mb-0.5">Signed in</p>
              <p className="text-xs font-bold text-neutral-800 truncate">{user.name}</p>
              {user.isPremium ? (
                <span className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 bg-neutral-900 text-white rounded-full mt-1">
                  <Sparkles className="w-2 h-2" /> Premium
                </span>
              ) : (
                <Link href="/upgrade" className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 bg-neutral-200 text-neutral-600 rounded-full mt-1 hover:bg-neutral-300 transition-colors">
                  <Sparkles className="w-2 h-2" /> Upgrade
                </Link>
              )}
            </div>
          ) : (
            <div className="bg-neutral-50 rounded-xl p-3.5 border border-neutral-200">
              <p className="text-xs font-semibold text-neutral-800 mb-1">Start your path</p>
              <p className="text-[11px] text-neutral-500 leading-relaxed">Click <strong>Start Here</strong> for a guided journey from beginner to advanced.</p>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-neutral-200 shadow-sm">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-neutral-900 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex items-baseline">
              <span className="text-base font-extrabold text-neutral-900 tracking-tight leading-none">Tradiverse</span>
              <span className="text-base font-extrabold leading-none" style={{ color: "#D4A017" }}>.X</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {!user && (
              <Link href="/login" className="text-xs font-semibold px-3 py-1.5 border border-neutral-200 rounded-lg text-neutral-700 hover:bg-neutral-50 transition-colors">
                Login
              </Link>
            )}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-neutral-600 hover:bg-neutral-100 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="bg-white border-t border-neutral-100 px-3 py-2 space-y-0.5">
            <Link href="/start-here" onClick={() => setMobileOpen(false)}
              className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all", isStartHere ? "bg-neutral-900 text-white" : "text-neutral-700 hover:bg-neutral-50 border border-neutral-200")}>
              <Map className="w-4 h-4" /> Start Here
            </Link>
            {navItems.map(({ href, label, icon: Icon }) => {
              const isActive = location === href || (href !== "/" && location.startsWith(href));
              return (
                <Link key={href} href={href} onClick={() => setMobileOpen(false)}
                  className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all", isActive ? "bg-neutral-900 text-white" : "text-neutral-600 hover:bg-neutral-100")}>
                  <Icon className={cn("w-4 h-4", isActive ? "text-white" : "text-neutral-400")} strokeWidth={1.8} />
                  {label}
                </Link>
              );
            })}
            <Link href="/programs" onClick={() => setMobileOpen(false)}
              className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all", isPrograms ? "bg-neutral-900 text-white" : "text-neutral-700 hover:bg-neutral-100")}>
              <Zap className="w-4 h-4" /> Programs
            </Link>
            {user ? (
              <>
                <Link href="/account" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-600 hover:bg-neutral-100">
                  <User className="w-4 h-4 text-neutral-400" /> Account
                </Link>
                <button onClick={() => { logout(); setMobileOpen(false); }} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-600 hover:bg-neutral-100 w-full">
                  <LogIn className="w-4 h-4 text-neutral-400" /> Sign Out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-600 hover:bg-neutral-100">
                  <LogIn className="w-4 h-4 text-neutral-400" /> Log In
                </Link>
                <Link href="/signup" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-600 hover:bg-neutral-100">
                  <User className="w-4 h-4 text-neutral-400" /> Sign Up
                </Link>
              </>
            )}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 pt-14 lg:pt-0 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
