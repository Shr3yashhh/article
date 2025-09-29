import React, { useEffect, useState } from "react";
import axios from "axios";
import AuthContext, { type User } from "./auth-context";
import { miniCMSFetch } from "@/utils";

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const isAuth = !!user && !!token;

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
      axios.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;
    }
  }, []);

  const login = (userData: User, tokenData: string) => {
    setUser(userData);
    setToken(tokenData);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", tokenData);
    axios.defaults.headers.common["Authorization"] = `Bearer ${tokenData}`;
  };

  const logout = async () => {
    try {
      await miniCMSFetch.get("/auth/logout");
      setUser(null);
      setToken(null);
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      delete axios.defaults.headers.common["Authorization"];
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, token, isAuth, login, logout, setUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
