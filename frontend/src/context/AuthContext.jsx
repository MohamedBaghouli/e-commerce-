import { createContext, useContext, useState, useEffect } from "react";
import { publicApi, authApi } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) {
      authApi
        .get("/users/me")
        .then(({ data }) => setUser(data))
        .catch(() => localStorage.removeItem("access_token"))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const { data } = await publicApi.post(
      "/auth/login",
      { email, password },
      { withCredentials: true }
    );
    localStorage.setItem("access_token", data.access_token);
    const profile = await authApi.get("/users/me");
    setUser(profile.data);
    return profile.data;
  };

  const register = async (formData) => {
    await publicApi.post("/auth/register", formData);
  };

  const logout = async () => {
    try {
      await authApi.post("/auth/logout");
    } catch {
      /* ignore */
    }
    localStorage.removeItem("access_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
