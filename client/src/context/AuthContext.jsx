import { createContext, useContext, useEffect, useState } from "react";
import { getMe, login as loginApi, register as registerApi } from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("lendwise_token");
    if (!token) {
      setLoading(false);
      return;
    }

    getMe()
      .then(({ user: nextUser }) => setUser(nextUser))
      .catch(() => {
        localStorage.removeItem("lendwise_token");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  async function login(payload) {
    const data = await loginApi(payload);
    localStorage.setItem("lendwise_token", data.token);
    setUser(data.user);
    return data.user;
  }

  async function register(payload) {
    const data = await registerApi(payload);
    localStorage.setItem("lendwise_token", data.token);
    setUser(data.user);
    return data.user;
  }

  function logout() {
    localStorage.removeItem("lendwise_token");
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: Boolean(user)
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
