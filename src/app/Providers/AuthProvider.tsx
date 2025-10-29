import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import type { AuthContexProps, AuthResponse, User } from "@/@types";

export const AuthProvider = ({ children }: AuthContexProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
  }, []);

  const login = (res: AuthResponse) => {
    setUser(res.data);
    setToken(res.token);
    localStorage.setItem("user", JSON.stringify(res.data));
    localStorage.setItem("token", res.token);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{ user, token, isAuthenticated: !!user, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
