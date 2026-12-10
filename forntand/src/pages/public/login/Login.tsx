import { useState } from "react";
import style from "./Login.module.css";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Service } from "../../../components/services/Service";
import type { loginInterface } from "../../../interfaces/Login";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function fazerLogin() {
    if (validarDados({ email, password })) {
      try {
        const parametrosParaEnviarBackend = {
          email,
          senha: password,
        };

        const respostaDoServidor: loginInterface = await Service.POST(
          "login/login",
          parametrosParaEnviarBackend
        );
        sessionStorage.setItem("token", respostaDoServidor.token);
        sessionStorage.setItem("email", email);
        sessionStorage.setItem("codigo", String(respostaDoServidor.codigo));
        sessionStorage.setItem(
          "tipoConta",
          respostaDoServidor.tipo ||
            respostaDoServidor.perfil ||
            respostaDoServidor.cargo ||
            String(respostaDoServidor.codigo)
        );
        Object.keys(sessionStorage).forEach((chave) => {
          if (chave.startsWith("veiculos-deletados:")) {
            sessionStorage.removeItem(chave);
          }
        });
        toast.success("Login realizado com sucesso!");
        navigate("/principal", { replace: true });
      } catch (erro) {
        toast.error(
          erro instanceof Error
            ? `Não foi possível fazer login: ${erro.message}`
            : "Não foi possível fazer login. Tente novamente."
        );
      }
    }
  }
  function validarDados({
    email,
    password,
  }: {
    email: string;
    password: string;
  }) {
    if (!email.trim() || !password.trim()) {
      toast.error("Por favor, preencha todos os campos!");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Email inválido.");
      return false;
    }

    if (password.length < 6) {
      toast.error("A senha deve conter pelo menos 6 caracteres.");
      return false;
    }

    return true;
  }

  return (
    <div className={style.conteiner}>
      <div className={style.acesso}>
        <h1>Login</h1>
        <p>Faça seu login para acessar o sistema</p>

        <label htmlFor="email">Seu Email</label>
        <input
          id="email"
          className={style.input}
          type="email"
          placeholder="Digite seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Senha</label>
        <input
          id="password"
          className={style.input}
          type="password"
          placeholder="Digite sua senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className={style.button} onClick={fazerLogin}>
          Acessar
        </button>

        <p className={style.recuperacaoSenha}>
          Não é possível redefinir a senha por esta tela. Entre em contato com
          o administrador do sistema para recuperar o acesso.
        </p>

        <div className={style.linksRodape}>
          <Link to="/cadastro">Cadastre-se</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
