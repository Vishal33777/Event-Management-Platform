import { createContext, useContext, useEffect, useState } from "react";

import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [organization, setOrganization] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrganization = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await api.get("/auth/me");

        setOrganization(data.organization);
      } catch {
        localStorage.removeItem("token");
        setOrganization(null);
      } finally {
        setLoading(false);
      }
    };

    loadOrganization();
  }, []);

  const register = async (formData) => {
    const { data } = await api.post("/auth/register", formData);

    localStorage.setItem("token", data.token);

    setOrganization(data.organization);

    return data;
  };

  const login = async (formData) => {
    const { data } = await api.post("/auth/login", formData);

    localStorage.setItem("token", data.token);

    setOrganization(data.organization);

    return data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setOrganization(null);
  };

  return (
    <AuthContext.Provider
      value={{
        organization,
        loading,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
