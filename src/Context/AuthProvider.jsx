import { AuthContext } from "./AuthContext";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);
  const baseURL = import.meta.env.VITE_API_BASE_URL;

  // FakeStoreAPI Login
  const login = async (username, password) => {
    setAuthLoading(true);
    try {
      const res = await axios.post(`${baseURL}/auth/login`, {
        username,
        password,
      });
      // FakeStore returns a JWT token
      localStorage.setItem("token", res.data.token);
      setUser({ username });
      toast.success("Welcome back!");
      return true;
    } catch (err) {
      console.error(err);
      toast.error("Invalid credentials...");
      return false;
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    toast.info("Logged out");
  };

  const contextValue = {
    user,
    login,
    logout,
    authLoading,
    baseURL
  };
  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};
