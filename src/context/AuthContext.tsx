import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { authApi } from '../api/authApi';
import type { User, LoginPayload, RegisterPayload } from '../types';

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;        // true saat memeriksa sesi awal
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Saat aplikasi pertama dibuka: jika ada token, cek ke backend lewat GET /auth/me
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setIsLoading(false);
      return;
    }
    authApi
      .me()
      .then((me) => setUser(me))
      .catch(() => {
        localStorage.removeItem('token');
        setUser(null);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const login = async (payload: LoginPayload) => {
    const { token, user } = await authApi.login(payload);
    localStorage.setItem('token', token);
    setUser(user);
  };

  const register = async (payload: RegisterPayload) => {
    // Umumnya registrasi lanjut dengan login. Sesuaikan jika backend mengembalikan token.
    await authApi.register(payload);
    await login({ email: payload.email, password: payload.password });
  };

  const logout = async () => {
    try {
      await authApi.logout();         
    } catch {
      // best-effort: walaupun gagal, sesi di browser tetap dihapus
    }
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: user !== null,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth harus dipakai di dalam AuthProvider');
  return ctx;
}