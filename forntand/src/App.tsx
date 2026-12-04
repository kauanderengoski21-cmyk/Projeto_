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
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <Navigate
              to={localStorage.getItem("token") ? "/principal" : "/login"}
              replace
            />
          }
        />

        <Route
          path="/principal"
          element={
            <Seguranca>
              <Principal />
            </Seguranca>
          }
        />

        <Route
          path="/cadastro"
          element={
            <Seguranca>
              <Cadastro />
            </Seguranca>
          }
        />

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
            localStorage.getItem("token") ? (
              <Navigate to="/" replace />
            ) : (
              <Login />
            )
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <ToastContainer
        autoClose={3000}
        theme="dark"
        pauseOnHover={false}
        pauseOnFocusLoss={false}
        closeOnClick
      />
    </>
  );
}

export default App;
