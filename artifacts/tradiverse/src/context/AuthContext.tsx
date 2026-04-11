import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export interface User {
  email: string;
  name: string;
  isPremium: boolean;
  hasProTools: boolean;
  tourDone?: boolean;
  picture?: string;
  googleId?: string;
  referralCode?: string;
  premiumExpiresAt?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  loginDirect: (userData: User) => void;
  signup: (email: string, password: string, name: string) => Promise<{ error?: string }>;
  loginWithGoogle: (googleUser: { email: string; name: string; picture?: string; googleId: string }) => Promise<void>;
  quickLogin: () => void;
  logout: () => void;
  activatePremium: (token?: string) => void;
  activateProTools: (token?: string) => void;
  changePassword: (email: string, newPassword: string) => Promise<{ error?: string }>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

const SESSION_KEY = "tradiverse_session_email";
const DEMO_EMAIL  = "demo@tradiverse.x";

function getSessionEmail(): string | null {
  return localStorage.getItem(SESSION_KEY);
}
function setSessionEmail(email: string | null) {
  if (email) localStorage.setItem(SESSION_KEY, email);
  else localStorage.removeItem(SESSION_KEY);
}

async function fetchUser(email: string): Promise<User | null> {
  try {
    const res = await fetch(`/api/auth/user/${encodeURIComponent(email)}`);
    if (!res.ok) return null;
    return await res.json() as User;
  } catch {
    return null;
  }
}

// Demo account stored locally (never hits the server)
function getDemoUser(): User {
  return { email: DEMO_EMAIL, name: "Trader", isPremium: true, hasProTools: true };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // On mount: restore session
  useEffect(() => {
    const email = getSessionEmail();
    if (!email) { setIsLoading(false); return; }

    if (email === DEMO_EMAIL) {
      const storedDate = localStorage.getItem("tradiverse_demo_date");
      const today = new Date().toISOString().split("T")[0];
      if (storedDate !== today) {
        // Demo session expired — clear everything
        setSessionEmail(null);
        localStorage.removeItem("tradiverse_demo_date");
        localStorage.removeItem(`tradiverse_progress_${DEMO_EMAIL}`);
        setIsLoading(false);
        return;
      }
      setUser(getDemoUser());
      setIsLoading(false);
      return;
    }

    // Re-fetch from server to get latest premium status
    fetchUser(email).then(u => {
      if (u) setUser(u);
      else setSessionEmail(null); // stale session
      setIsLoading(false);
    });
  }, []);

  const refreshUser = async () => {
    if (!user || user.email === DEMO_EMAIL) return;
    const fresh = await fetchUser(user.email);
    if (fresh) setUser(fresh);
  };

  const signup = async (email: string, password: string, name: string): Promise<{ error?: string }> => {
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.toLowerCase().trim(), password, name }),
      });
      const data = await res.json();
      if (!res.ok) return { error: data.error ?? "Signup failed." };
      const newUser = data as User;
      setUser(newUser);
      setSessionEmail(newUser.email);
      localStorage.removeItem("tradiverse_tour_done");

      // Redeem referral code if present
      const refCode = localStorage.getItem("tradiverse_ref_code");
      if (refCode) {
        try {
          await fetch("/api/auth/referral/redeem", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ newUserEmail: newUser.email, referralCode: refCode }),
          });
        } catch { /* best-effort */ }
        localStorage.removeItem("tradiverse_ref_code");
      }

      return {};
    } catch {
      return { error: "Could not connect to server. Please try again." };
    }
  };

  const login = async (email: string, password: string): Promise<{ error?: string }> => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.toLowerCase().trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) return { error: data.error ?? "Login failed." };
      const loggedIn = data as User;
      setUser(loggedIn);
      setSessionEmail(loggedIn.email);
      return {};
    } catch {
      return { error: "Could not connect to server. Please try again." };
    }
  };

  const loginDirect = (userData: User) => {
    setUser(userData);
    setSessionEmail(userData.email);
  };

  const loginWithGoogle = async (gUser: { email: string; name: string; picture?: string; googleId: string }) => {
    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(gUser),
      });
      if (!res.ok) return;
      const data = await res.json() as User;
      setUser(data);
      setSessionEmail(data.email);
    } catch {
      // Silent fail for Google login
    }
  };

  const quickLogin = () => {
    const demo = getDemoUser();
    // Wipe ALL demo-user data so every demo session starts completely fresh
    const toRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      if (k.includes(DEMO_EMAIL)) toRemove.push(k);
    }
    // Also clear shared (non-user-specific) keys that carry state between sessions
    const sharedKeys = ["tradiverse_tour_done", "tradiverse_focus"];
    [...toRemove, ...sharedKeys].forEach(k => localStorage.removeItem(k));
    // Keep visited flag so demo lands on Today page, not the Beginner Path
    localStorage.setItem("tradiverse_visited", "1");
    setUser(demo);
    setSessionEmail(DEMO_EMAIL);
    localStorage.setItem("tradiverse_demo_date", new Date().toISOString().split("T")[0]);
  };

  const logout = () => {
    setUser(null);
    setSessionEmail(null);
  };

  const activatePremium = async (token?: string) => {
    if (!user) return;
    if (user.email !== DEMO_EMAIL) {
      try {
        const res = await fetch("/api/auth/activate-premium", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: user.email, token }),
        });
        if (!res.ok) return;
      } catch { /* best-effort */ }
    }
    setUser(u => u ? { ...u, isPremium: true } : u);
  };

  const activateProTools = async (token?: string) => {
    if (!user) return;
    if (user.email !== DEMO_EMAIL) {
      try {
        const res = await fetch("/api/auth/activate-protools", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: user.email, token }),
        });
        if (!res.ok) return;
      } catch { /* best-effort */ }
    }
    setUser(u => u ? { ...u, hasProTools: true } : u);
  };

  const changePassword = async (email: string, newPassword: string): Promise<{ error?: string }> => {
    if (!user) return { error: "Not logged in." };
    if (email.toLowerCase().trim() !== user.email) return { error: "Email does not match your account." };
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) return { error: data.error ?? "Password change failed." };
      return {};
    } catch {
      return { error: "Could not connect to server." };
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, loginDirect, signup, loginWithGoogle, quickLogin, logout, activatePremium, activateProTools, changePassword, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
