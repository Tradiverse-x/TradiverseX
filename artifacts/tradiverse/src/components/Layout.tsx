import { useState } from "react";
import { Link, useLocation } from "wouter";
import { BookOpen, GraduationCap, Search, Menu, X, ChevronRight, User, LogIn, Sparkles, Zap, BookMarked, CalendarDays, BarChart2, Lock, LayoutDashboard, Settings, CreditCard, Activity, Brain } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/context/ProgressContext";
import AppFooter from "@/components/AppFooter";

const LOGO_URL = `${import.meta.env.BASE_URL}logo-icon.jpeg`;
const GOLD = "#D4A017";

const navItems = [
  { href: "/lessons",  label: "Lessons",  icon: BookOpen,      dataTour: "tour-lessons"  },
  { href: "/glossary", label: "Glossary", icon: Search,         dataTour: "tour-glossary" },
  { href: "/quizzes",  label: "Quizzes",  icon: GraduationCap, dataTour: "tour-quizzes"  },
];

const toolItems = [
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/simulator", label: "Simulator", icon: Activity },
];

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const { completedLessons } = useProgress();
  const totalPath = 18;
  const pathCompleted = completedLessons.length;
  const pathPct = Math.min(100, Math.round((pathCompleted / totalPath) * 100));

  const isToday = location === "/today";
  const isPrograms = location.startsWith("/programs");
  const hasProTools = user?.hasProTools ?? false;

  const SidebarNav = ({ onLinkClick }: { onLinkClick?: () => void }) => (
    <>
      {/* Today */}
      <div className="mb-2">
        <Link
          href="/today"
          onClick={onLinkClick}
          data-tour="tour-today"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all duration-150",
            isToday
              ? "bg-neutral-900 text-white"
              : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900"
          )}
        >
          <LayoutDashboard className={cn("w-4 h-4 flex-shrink-0", isToday ? "text-white" : "text-neutral-500")} strokeWidth={1.8} />
          <span>Today</span>
          {isToday && <ChevronRight className="w-3.5 h-3.5 ml-auto text-neutral-400" />}
        </Link>
      </div>

      {/* Learn */}
      <div className="pt-2">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 px-3 pb-2">Learn</p>
        {navItems.map(({ href, label, icon: Icon, dataTour }) => {
          const isActive = location === href || (href !== "/" && location.startsWith(href));
          return (
            <Link key={href} href={href} onClick={onLinkClick} data-tour={dataTour}
              className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group", isActive ? "bg-neutral-900 text-white" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900")}>
              <Icon className={cn("w-4 h-4 flex-shrink-0", isActive ? "text-white" : "text-neutral-400 group-hover:text-neutral-700")} strokeWidth={1.8} />
              {label}
              {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto text-neutral-400" />}
            </Link>
          );
        })}
        {/* Trading Journal — Premium */}
        {(() => {
          const isActive = location === "/journal" || location.startsWith("/journal");
          const isPremium = user?.isPremium ?? false;
          return (
            <Link href="/journal" onClick={onLinkClick} data-tour="tour-journal"
              className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group", isActive ? "bg-neutral-900 text-white" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900")}>
              <BookMarked className={cn("w-4 h-4 flex-shrink-0", isActive ? "text-white" : "text-neutral-400 group-hover:text-neutral-700")} strokeWidth={1.8} />
              <span>Trading Journal</span>
              {!isPremium && !isActive && <Lock className="w-3 h-3 ml-auto text-neutral-300" />}
              {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto text-neutral-400" />}
            </Link>
          );
        })()}
      </div>

      {/* Pro Tools */}
      <div className="pt-3" data-tour="tour-protools">
        <div className="flex items-center justify-between px-3 pb-2">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400">Pro Tools</p>
          {!hasProTools && (
            <Link href="/pro-tools" onClick={onLinkClick} className="text-[8px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: "rgba(212,160,23,0.1)", color: GOLD }}>
              Unlock
            </Link>
          )}
        </div>
        {toolItems.map(({ href, label, icon: Icon }) => {
          const isActive = location === href;
          const isSimulator = href === "/simulator";
          if (isSimulator) {
            return (
              <div key={href} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium cursor-not-allowed text-neutral-400 select-none">
                <Icon className="w-4 h-4 flex-shrink-0 text-neutral-300" strokeWidth={1.8} />
                <span>{label}</span>
                <span className="ml-auto text-[8px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: "rgba(212,160,23,0.12)", color: GOLD }}>COMING SOON</span>
              </div>
            );
          }
          return (
            <Link key={href} href={href} onClick={onLinkClick}
              className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group", isActive ? "bg-neutral-900 text-white" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900")}>
              <Icon className={cn("w-4 h-4 flex-shrink-0", isActive ? "text-white" : "text-neutral-400 group-hover:text-neutral-700")} strokeWidth={1.8} />
              <span>{label}</span>
              {!hasProTools && !isActive && <Lock className="w-3 h-3 ml-auto text-neutral-300" />}
              {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto text-neutral-400" />}
            </Link>
          );
        })}
      </div>

      {/* Mental Edge */}
      <div className="pt-3">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 px-3 pb-2">Mental Edge</p>
        {/* Mind Room — coming soon */}
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium cursor-not-allowed text-neutral-400 select-none">
          <Brain className="w-4 h-4 flex-shrink-0 text-neutral-300" strokeWidth={1.8} />
          <span>Mind Room</span>
          <span className="ml-auto text-[8px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: "rgba(212,160,23,0.12)", color: GOLD }}>COMING SOON</span>
        </div>
        {/* Daily Reflections */}
        {(() => {
          const isActive = location === "/reflections";
          return (
            <Link href="/reflections" onClick={onLinkClick}
              className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group", isActive ? "bg-neutral-900 text-white" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900")}>
              <BookOpen className={cn("w-4 h-4 flex-shrink-0", isActive ? "text-white" : "text-neutral-400 group-hover:text-neutral-700")} strokeWidth={1.8} />
              <span>Daily Reflections</span>
              {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto text-neutral-400" />}
            </Link>
          );
        })()}
      </div>

      {/* Programs */}
      <div className="pt-3">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 px-3 pb-2">Programs</p>
        <Link href="/programs" onClick={onLinkClick} data-tour="tour-programs"
          className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all duration-150 group", isPrograms ? "bg-neutral-900 text-white" : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900")}>
          <Zap className={cn("w-4 h-4 flex-shrink-0", isPrograms ? "text-white" : "text-neutral-500")} strokeWidth={1.8} />
          <span>Programs</span>
          {!isPrograms && (
            <span className="ml-auto text-[8px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: "rgba(212,160,23,0.12)", color: GOLD }}>NEW</span>
          )}
          {isPrograms && <ChevronRight className="w-3.5 h-3.5 ml-auto text-neutral-400" />}
        </Link>
      </div>

      {/* Membership & Pricing */}
      <div className="pt-3">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 px-3 pb-2">Membership</p>
        <Link href="/upgrade" onClick={onLinkClick}
          className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group", location === "/upgrade" ? "bg-neutral-900 text-white" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900")}>
          <CreditCard className={cn("w-4 h-4 flex-shrink-0", location === "/upgrade" ? "text-white" : "text-neutral-400 group-hover:text-neutral-700")} strokeWidth={1.8} />
          <span>Membership & Pricing</span>
          {location === "/upgrade" && <ChevronRight className="w-3.5 h-3.5 ml-auto text-neutral-400" />}
        </Link>
      </div>

      {/* Account */}
      <div className="pt-3">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 px-3 pb-2">Account</p>
        {user ? (
          <>
            <Link href="/account" onClick={onLinkClick}
              className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150", location === "/account" ? "bg-neutral-900 text-white" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900")}>
              <User className={cn("w-4 h-4", location === "/account" ? "text-white" : "text-neutral-400")} strokeWidth={1.8} />
              Account
              {location === "/account" && <ChevronRight className="w-3.5 h-3.5 ml-auto text-neutral-400" />}
            </Link>
            <Link href="/settings" onClick={onLinkClick}
              className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150", location === "/settings" ? "bg-neutral-900 text-white" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900")}>
              <Settings className={cn("w-4 h-4", location === "/settings" ? "text-white" : "text-neutral-400")} strokeWidth={1.8} />
              Settings
              {location === "/settings" && <ChevronRight className="w-3.5 h-3.5 ml-auto text-neutral-400" />}
            </Link>
            <button onClick={() => { logout(); onLinkClick?.(); }} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 w-full transition-all">
              <LogIn className="w-4 h-4 text-neutral-400" strokeWidth={1.8} />
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link href="/login" onClick={onLinkClick} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 transition-all">
              <LogIn className="w-4 h-4 text-neutral-400" strokeWidth={1.8} />
              Log In
            </Link>
            <Link href="/signup" onClick={onLinkClick} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 transition-all">
              <User className="w-4 h-4 text-neutral-400" strokeWidth={1.8} />
              Sign Up
            </Link>
          </>
        )}
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex w-full" style={{ overflowX: "clip" }}>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-neutral-200 fixed top-0 left-0 h-full z-30 shadow-sm">
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-6 py-5 border-b border-neutral-100">
          <img src={LOGO_URL} alt="Tradiverse.X" className="w-8 h-8 rounded-lg object-contain shadow-sm bg-black" />
          <div>
            <span className="text-[16px] font-extrabold text-neutral-900 tracking-tight leading-none">Tradiverse</span>
            <span className="text-[16px] font-extrabold leading-none" style={{ color: GOLD }}>.X</span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <SidebarNav />
        </nav>

        {/* Footer */}
        <div className="px-4 pb-5">
          {user ? (
            <div className="bg-neutral-50 rounded-xl p-3 border border-neutral-200">
              <p className="text-[10px] font-semibold text-neutral-500 uppercase tracking-widest mb-0.5">Signed in</p>
              <p className="text-xs font-bold text-neutral-800 truncate">{user.name}</p>
              <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                {user.isPremium ? (
                  <span className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 bg-neutral-900 text-white rounded-full">
                    <Sparkles className="w-2 h-2" /> Subscriber
                  </span>
                ) : (
                  <Link href="/upgrade" className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 bg-neutral-200 text-neutral-600 rounded-full hover:bg-neutral-300 transition-colors">
                    <Sparkles className="w-2 h-2" /> Subscribe
                  </Link>
                )}
                {user.hasProTools && (
                  <span className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: "rgba(212,160,23,0.12)", color: GOLD }}>
                    <Zap className="w-2 h-2" /> Pro Tools
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-neutral-50 rounded-xl p-3.5 border border-neutral-200">
              <p className="text-xs font-semibold text-neutral-800 mb-1">Start your path</p>
              <p className="text-[11px] text-neutral-500 leading-relaxed">Open <strong>Today</strong> for your daily guided trading plan.</p>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-neutral-200 shadow-sm">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2">
            <img src={LOGO_URL} alt="Tradiverse.X" className="w-7 h-7 rounded-lg object-contain shadow-sm bg-black" />
            <div className="flex items-baseline">
              <span className="text-base font-extrabold text-neutral-900 tracking-tight leading-none">Tradiverse</span>
              <span className="text-base font-extrabold leading-none" style={{ color: GOLD }}>.X</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {!user && (
              <Link href="/login" className="text-xs font-semibold px-3 py-1.5 border border-neutral-200 rounded-lg text-neutral-700 hover:bg-neutral-50 transition-colors">
                Login
              </Link>
            )}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="w-9 h-9 flex items-center justify-center rounded-lg text-neutral-600 hover:bg-neutral-100 transition-colors">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="bg-white border-t border-neutral-100 px-3 py-2 space-y-0.5 max-h-[80vh] overflow-y-auto">
            <SidebarNav onLinkClick={() => setMobileOpen(false)} />
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 pt-14 md:pt-0 min-h-screen flex flex-col" style={{ maxWidth: "100%", overflowX: "clip" }}>
        <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-5 md:px-6 py-6" style={{ boxSizing: "border-box", overflowX: "clip" }}>
          {children}
        </div>
        <AppFooter />
      </main>
    </div>
  );
}
