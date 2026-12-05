import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import Cadastro from "./pages/public/login/Cadastro";
import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/public/login/Login";
import Principal from "./pages/private/principal/Principal";
import Seguranca from "./components/menu/Seguranca";
import Usuario from "./pages/public/login/Usuario";

function App() {
  const token = localStorage.getItem("token");

  return (
    <Routes>
      <Route path="/" element={<Navigate to={token ? "/principal" : "/login"} replace />} />
      <Route path="/login" element={token ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/principal" element={<Principal />} />
      <Route path="/usuario" element={<Seguranca><Usuario /></Seguranca>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
