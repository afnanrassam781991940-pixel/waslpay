import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User, UserRole } from '@/types';
import { currentUser, users } from '@/lib/mockData';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, role?: UserRole) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  function login(email: string, role?: UserRole) {
    const found = users.find((u) => u.email === email);
    if (found) {
      setUser(role ? { ...found, role } : found);
    } else {
      setUser({ ...currentUser, email });
    }
  }

  function logout() {
    setUser(null);
  }

  function switchRole(role: UserRole) {
    setUser((prev) => (prev ? { ...prev, role } : prev));
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
