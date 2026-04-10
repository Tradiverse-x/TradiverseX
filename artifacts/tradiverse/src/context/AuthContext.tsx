import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export interface User {
  email: string;
  name: string;
  isPremium: boolean;
  hasProTools: boolean;
  picture?: string;
  googleId?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  signup: (email: string, password: string, name: string) => Promise<{ error?: string }>;
  loginWithGoogle: (googleUser: { email: string; name: string; picture?: string; googleId: string }) => Promise<void>;
  quickLogin: () => void;
  logout: () => void;
  activatePremium: () => void;
  activateProTools: () => void;
  changePassword: (email: string, newPassword: string) => { error?: string };
}

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = "tradiverse_user";

type AccountRecord = { password?: string; name: string; isPremium: boolean; hasProTools: boolean; picture?: string; googleId?: string };

function loadUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as User;
    return { ...parsed, hasProTools: parsed.hasProTools ?? false };
  } catch {
    return null;
  }
}

function saveUser(user: User | null) {
  if (user) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function getAccounts(): Record<string, AccountRecord> {
  try {
    const raw = localStorage.getItem("tradiverse_accounts");
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function saveAccounts(accounts: Record<string, AccountRecord>) {
  localStorage.setItem("tradiverse_accounts", JSON.stringify(accounts));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = loadUser();
    setUser(stored);
    setIsLoading(false);
  }, []);

  const signup = async (email: string, password: string, name: string): Promise<{ error?: string }> => {
    const accounts = getAccounts();
    const key = email.toLowerCase().trim();
    if (accounts[key]) return { error: "An account with this email already exists." };
    accounts[key] = { password, name, isPremium: false, hasProTools: false };
    saveAccounts(accounts);
    // New members always get the tour
    localStorage.removeItem("tradiverse_tour_done");
    const newUser: User = { email: key, name, isPremium: false, hasProTools: false };
    setUser(newUser);
    saveUser(newUser);
    return {};
  };

  const login = async (email: string, password: string): Promise<{ error?: string }> => {
    const accounts = getAccounts();
    const key = email.toLowerCase().trim();
    const account = accounts[key];
    if (!account) return { error: "No account found with that email." };
    if (account.password !== password) return { error: "Incorrect password." };
    const loggedInUser: User = {
      email: key,
      name: account.name,
      isPremium: account.isPremium,
      hasProTools: account.hasProTools ?? false,
    };
    setUser(loggedInUser);
    saveUser(loggedInUser);
    return {};
  };

  const logout = () => {
    setUser(null);
    saveUser(null);
  };

  const activatePremium = () => {
    if (!user) return;
    const accounts = getAccounts();
    if (accounts[user.email]) {
      accounts[user.email].isPremium = true;
      saveAccounts(accounts);
    }
    const updated: User = { ...user, isPremium: true };
    setUser(updated);
    saveUser(updated);
  };

  const activateProTools = () => {
    if (!user) return;
    const accounts = getAccounts();
    if (accounts[user.email]) {
      accounts[user.email].hasProTools = true;
      saveAccounts(accounts);
    }
    const updated: User = { ...user, hasProTools: true };
    setUser(updated);
    saveUser(updated);
  };

  const changePassword = (email: string, newPassword: string): { error?: string } => {
    if (!user) return { error: "Not logged in." };
    if (email.toLowerCase().trim() !== user.email) return { error: "Email does not match your account." };
    if (newPassword.length < 6) return { error: "Password must be at least 6 characters." };
    const accounts = getAccounts();
    if (!accounts[user.email]) return { error: "Account not found." };
    accounts[user.email].password = newPassword;
    saveAccounts(accounts);
    return {};
  };

  const quickLogin = () => {
    const accounts = getAccounts();
    const key = "demo@tradiverse.x";
    // Demo account is a free (unpaid) subscriber
    accounts[key] = { name: "Trader", isPremium: false, hasProTools: false };
    saveAccounts(accounts);
    // Clear all progress for the demo account
    localStorage.removeItem(`tradiverse_progress_${key}`);
    // Always show the tour for demo so new visitors get oriented
    localStorage.removeItem("tradiverse_tour_done");
    const loggedInUser: User = { email: key, name: "Trader", isPremium: false, hasProTools: false };
    setUser(loggedInUser);
    saveUser(loggedInUser);
  };

  const loginWithGoogle = async (gUser: { email: string; name: string; picture?: string; googleId: string }) => {
    const accounts = getAccounts();
    const key = gUser.email.toLowerCase().trim();
    // Create account if first time, otherwise carry over existing plan status
    if (!accounts[key]) {
      accounts[key] = { name: gUser.name, isPremium: false, hasProTools: false, picture: gUser.picture, googleId: gUser.googleId };
    } else {
      // Update profile info from Google
      accounts[key].name = gUser.name;
      accounts[key].picture = gUser.picture;
      accounts[key].googleId = gUser.googleId;
    }
    saveAccounts(accounts);
    const loggedInUser: User = {
      email: key,
      name: accounts[key].name,
      isPremium: accounts[key].isPremium,
      hasProTools: accounts[key].hasProTools,
      picture: gUser.picture,
      googleId: gUser.googleId,
    };
    setUser(loggedInUser);
    saveUser(loggedInUser);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, loginWithGoogle, quickLogin, logout, activatePremium, activateProTools, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
