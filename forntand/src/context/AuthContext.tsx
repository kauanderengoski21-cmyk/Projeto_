import { createContext, useContext, useState, useEffect } from "react";
import { NavigateFunction } from "react-router-dom";

interface AuthContextType {
  token: string | null;
  login: (token: string, email: string, codigo: string | number) => void;
  logout: (navigate: NavigateFunction) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"));

  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, []);

  const login = (tokenValue: string, email: string, codigo: string | number) => {
    localStorage.setItem("token", tokenValue);
    localStorage.setItem("email", email);
    localStorage.setItem("codigo", String(codigo));
    setToken(tokenValue);
  };

  const logout = (navigate: NavigateFunction) => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("codigo");
    setToken(null);
    navigate("/login", { replace: true });
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider");
  }
  return context;
};