import { createContext, useContext, useEffect, useState } from "react";
import { AuthAPI } from "../api/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("streamflix_token"));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      setUser(null);
    }
  }, [token]);

  const login = async (username, password) => {
    setLoading(true);
    try {
      const { data } = await AuthAPI.login({ username, password });
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem("streamflix_token", data.token);
      return { success: true };
    } catch (err) {
      console.error(err);
      return { success: false, message: "Usuário ou senha inválidos" };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("streamflix_token");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
