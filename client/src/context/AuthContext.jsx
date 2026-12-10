import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";

import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [organization, setOrganization] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = Boolean(organization);

  // ================= CLEAR SESSION =================

  const clearSession = useCallback(() => {
    localStorage.removeItem("token");
    setOrganization(null);
  }, []);

  // ================= SAVE SESSION =================

  const saveSession = useCallback((data) => {
    if (!data.token || !data.organization) {
      throw new Error("Invalid authentication response");
    }

    localStorage.setItem("token", data.token);
    setOrganization(data.organization);

    return data;
  }, []);

  // ================= LOAD ORGANIZATION =================

  const loadOrganization = useCallback(
    async (signal) => {
      const token = localStorage.getItem("token");

      if (!token) {
        setOrganization(null);
        setLoading(false);
        return;
      }

      try {
        const { data } = await api.get("/auth/me", {
          signal,
        });

        if (!signal?.aborted && localStorage.getItem("token") === token) {
          setOrganization(data.organization);
        }
      } catch (error) {
        if (signal?.aborted) return;

        if (localStorage.getItem("token") === token) {
          if ([401, 403].includes(error.response?.status)) {
            clearSession();
          } else {
            console.error("Unable to load organization:", error.message);
          }
        }
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [clearSession],
  );

  // ================= INITIALIZE AUTH =================

  useEffect(() => {
    const controller = new AbortController();

    loadOrganization(controller.signal);

    return () => controller.abort();
  }, [loadOrganization]);

  // ================= REGISTER =================

  const register = useCallback(
    async (formData) => {
      const { data } = await api.post("/auth/register", formData);

      return saveSession(data);
    },
    [saveSession],
  );

  // ================= LOGIN =================

  const login = useCallback(
    async (formData) => {
      const { data } = await api.post("/auth/login", formData);

      return saveSession(data);
    },
    [saveSession],
  );

  // ================= LOGOUT =================

  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  // ================= REFRESH ORGANIZATION =================

  const refreshOrganization = useCallback(async () => {
    await loadOrganization();
  }, [loadOrganization]);

  // ================= MULTI-TAB SESSION SYNC =================

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key !== "token" && event.key !== null) {
        return;
      }

      if (!localStorage.getItem("token")) {
        setOrganization(null);
        setLoading(false);
      } else {
        setLoading(true);
        loadOrganization();
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [loadOrganization]);

  // ================= CONTEXT VALUE =================

  const contextValue = useMemo(
    () => ({
      organization,
      loading,
      isAuthenticated,
      register,
      login,
      logout,
      refreshOrganization,
    }),
    [
      organization,
      loading,
      isAuthenticated,
      register,
      login,
      logout,
      refreshOrganization,
    ],
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

// ================= CUSTOM AUTH HOOK =================

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
