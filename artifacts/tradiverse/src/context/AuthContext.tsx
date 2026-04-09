import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export interface User {
  email: string;
  name: string;
  isPremium: boolean;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  signup: (email: string, password: string, name: string) => Promise<{ error?: string }>;
  logout: () => void;
  activatePremium: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = "tradiverse_user";

function loadUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as User;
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

function getAccounts(): Record<string, { password: string; name: string; isPremium: boolean }> {
  try {
    const raw = localStorage.getItem("tradiverse_accounts");
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function saveAccounts(accounts: Record<string, { password: string; name: string; isPremium: boolean }>) {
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
    if (accounts[key]) {
      return { error: "An account with this email already exists." };
    }
    accounts[key] = { password, name, isPremium: false };
    saveAccounts(accounts);
    const newUser: User = { email: key, name, isPremium: false };
    setUser(newUser);
    saveUser(newUser);
    return {};
  };

  const login = async (email: string, password: string): Promise<{ error?: string }> => {
    const accounts = getAccounts();
    const key = email.toLowerCase().trim();
    const account = accounts[key];
    if (!account) {
      return { error: "No account found with that email." };
    }
    if (account.password !== password) {
      return { error: "Incorrect password." };
    }
    const loggedInUser: User = { email: key, name: account.name, isPremium: account.isPremium };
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
    const key = user.email;
    if (accounts[key]) {
      accounts[key].isPremium = true;
      saveAccounts(accounts);
    }
    const updated: User = { ...user, isPremium: true };
    setUser(updated);
    saveUser(updated);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, activatePremium }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
