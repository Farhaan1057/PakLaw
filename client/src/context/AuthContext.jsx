
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { apiRequest } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    sessionStorage.removeItem("paklaw_token");
    setUser(null);
  }, []);

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      const token = sessionStorage.getItem("paklaw_token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const result = await apiRequest("/auth/me");

        if (active) {
          setUser(result.data.user);
        }
      } catch {
        sessionStorage.removeItem("paklaw_token");

        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    restoreSession();

    return () => {
      active = false;
    };
  }, []);

  const register = async (formData) => {
    const result = await apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify(formData),
    });

    const { token, user: registeredUser } = result.data;

    sessionStorage.setItem("paklaw_token", token);
    setUser(registeredUser);

    return registeredUser;
  };

  const login = async (credentials, isAdmin = false) => {
    const endpoint = isAdmin
      ? "/auth/admin/login"
      : "/auth/login";

    const result = await apiRequest(endpoint, {
      method: "POST",
      body: JSON.stringify(credentials),
    });

    const { token, user: loggedInUser } = result.data;

    sessionStorage.setItem("paklaw_token", token);
    setUser(loggedInUser);

    return loggedInUser;
  };

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    register,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
