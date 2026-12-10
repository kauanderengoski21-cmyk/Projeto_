import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

function isTokenValido(token: string | null): boolean {
  if (!token) return false;
  try {
    const partes = token.split(".");
    if (partes.length < 2) return true;
    const payload = partes[1];
    const decoded = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    const parsed = JSON.parse(decoded);
    if (parsed.exp && Date.now() >= parsed.exp * 1000) {
      return false;
    }
    return true;
  } catch {
    return true;
  }
}

function limparSessao() {
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("email");
  sessionStorage.removeItem("codigo");
  sessionStorage.removeItem("tipoConta");
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const token = sessionStorage.getItem("token");

  if (!isTokenValido(token)) {
    limparSessao();
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

export default ProtectedRoute;
