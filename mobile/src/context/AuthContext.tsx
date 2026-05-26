import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import { loginRequest, logoutRequest, setAccessToken } from "../api/client";
import type { LoginResponse, StaffUser } from "../types/auth";

type AuthContextValue = {
  isReady: boolean;
  isAuthenticated: boolean;
  user: StaffUser | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const ACCESS_TOKEN_KEY = "hospital.accessToken";
const REFRESH_TOKEN_KEY = "hospital.refreshToken";
const USER_KEY = "hospital.user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [user, setUser] = useState<StaffUser | null>(null);

  useEffect(() => {
    async function restoreSession() {
      const [accessToken, userJson] = await Promise.all([
        AsyncStorage.getItem(ACCESS_TOKEN_KEY),
        AsyncStorage.getItem(USER_KEY),
      ]);

      if (accessToken) {
        setAccessToken(accessToken);
      }

      if (userJson) {
        setUser(JSON.parse(userJson) as StaffUser);
      }

      setIsReady(true);
    }

    restoreSession();
  }, []);

  async function login(username: string, password: string) {
    const data = (await loginRequest(username, password)) as LoginResponse;

    await Promise.all([
      AsyncStorage.setItem(ACCESS_TOKEN_KEY, data.access),
      AsyncStorage.setItem(REFRESH_TOKEN_KEY, data.refresh),
      AsyncStorage.setItem(USER_KEY, JSON.stringify(data.user)),
    ]);

    setAccessToken(data.access);
    setUser(data.user);
  }

  async function logout() {
    try {
      await logoutRequest();
    } catch {
      // El backend no invalida JWT; cerramos sesión local aunque falle la petición.
    }

    await Promise.all([
      AsyncStorage.removeItem(ACCESS_TOKEN_KEY),
      AsyncStorage.removeItem(REFRESH_TOKEN_KEY),
      AsyncStorage.removeItem(USER_KEY),
    ]);

    setAccessToken("");
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        isReady,
        isAuthenticated: Boolean(user),
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider.");
  }
  return context;
}
