import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import Cadastro from "./pages/public/login/Cadastro";
import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/public/login/Login";
import Principal from "./pages/private/principal/Principal";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Seguranca from "./components/menu/Seguranca";
import Usuario from "./pages/public/login/Usuario";

function App() {
  const token = sessionStorage.getItem("token");

  return (
    <Routes>
      <Route path="/" element={<Navigate to={token ? "/principal" : "/login"} replace />} />
      <Route
        path="/login"
        element={token ? <Navigate to="/principal" replace /> : <Login />}
      />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route
        path="/principal"
        element={
          <ProtectedRoute>
            <Principal />
          </ProtectedRoute>
        }
      />
      <Route
        path="/usuario"
        element={
          <ProtectedRoute>
            <Seguranca>
              <Usuario />
            </Seguranca>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
