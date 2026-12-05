import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import Cadastro from "./pages/public/login/Cadastro";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Login from "./pages/public/login/Login";
import Principal from "./pages/private/principal/Principal";
import Seguranca from "./components/menu/Seguranca";
import Usuario from "./pages/public/login/Usuario";
import { AuthProvider, useAuth } from "./context/AuthContext";

function AppRouter() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("codigo");
    navigate("/login", { replace: true });
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate
            to={token ? "/principal" : "/login"}
            replace
          />
        />
      />

      <Route path="/principal" element={<Principal />} />

      <Route path="/cadastro" element={<Cadastro />} />

      <Route
        path="/usuario"
        element={
          <Seguranca>
            <Usuario />
          </Seguranca>
        }
      />

      <Route
        path="/login"
        element={
          token ? (
            <Navigate to="/" replace />
          ) : (
            <Login />
          )
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppRouter />
      <ToastContainer
        autoClose={3000}
        theme="dark"
        pauseOnHover={false}
        pauseOnFocusLoss={false}
        closeOnClick
      />
    </AuthProvider>
  );
}

export default App;
