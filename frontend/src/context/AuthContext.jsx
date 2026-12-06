// context/AuthContext.jsx - keeps track of the logged-in user across all pages
import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On first load: if a token is saved, ask the backend who is logged in
  useEffect(() => {
    const token = localStorage.getItem("campusfind_token");
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .get("/auth/me")
      .then((res) => setUser(res.data.user))
      .catch(() => localStorage.removeItem("campusfind_token")) // token expired or invalid
      .finally(() => setLoading(false));
  }, []);

  // Save the token and user after login or register
  const login = (token, userData) => {
    localStorage.setItem("campusfind_token", token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("campusfind_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Shortcut hook: const { user } = useAuth();
export const useAuth = () => useContext(AuthContext);
