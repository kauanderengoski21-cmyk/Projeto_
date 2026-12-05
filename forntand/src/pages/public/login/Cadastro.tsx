import { useState } from "react";
import style from "./Cadastro.module.css";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import { Service } from "../../../components/services/Service";

function Cadastro() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [nome, setNome] = useState("");
  const [mostrarInformacoes, setMostrarInformacoes] = useState(false);
  const [cadastrando, setCadastrando] = useState(false);

  async function exibirDados() {
    if (!validarDados({ email, senha, cnpj, nome })) return;

    setCadastrando(true);
    try {
      await Service.POST("login/cadastro", { email, senha, cnpj, nome });
      toast.success("Cadastro realizado com sucesso!");
      setEmail("");
      setSenha("");
      setCnpj("");
      setNome("");
      setTimeout(() => navigate("/login"), 2000);
    } catch (erro) {
      toast.error(
        erro instanceof Error
          ? `Erro ao cadastrar: ${erro.message}`
          : "Erro ao cadastrar. Tente novamente."
      );
    } finally {
      setCadastrando(false);
    }
  }

  function validarDados({
    email,
    senha,
    cnpj,
    nome,
  }: {
    email: string;
    senha: string;
    cnpj: string;
    nome: string;
  }) {
    if (!email.trim() || !senha.trim() || !cnpj.trim() || !nome.trim()) {
      toast.error("Por favor, preencha todos os campos!");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Email inválido.");
      return false;
    }
    if (senha.length < 8) {
      toast.error("A senha deve conter pelo menos 8 caracteres.");
      return false;
    }

    const cnpjLimpo = cnpj.replace(/[^\d]/g, "");
    if (cnpjLimpo.length !== 14) {
      toast.error("CNPJ deve conter 14 dígitos.");
      return false;
    }

    return true;
  }

  return (
    <div className={style.container}>
      <div className={style.quadrado}>
        <h1>Cadastro</h1>
        <p>Faça seu cadastro para acessar o sistema</p>

        <label htmlFor="email">Seu Email</label>
        <input
          id="email"
          type="email"
          placeholder="Digite seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="senha">Senha</label>
        <input
          id="senha"
          type="password"
          placeholder="Digite sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        <label htmlFor="cnpj">CNPJ</label>
        <input
          id="cnpj"
          type="text"
          placeholder="Digite o cnpj"
          value={cnpj}
          onChange={(e) => setCnpj(e.target.value)}
          required
        />

        <label htmlFor="nome">Nome</label>
        <input
          id="nome"
          type="text"
          placeholder="Digite seu nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <button onClick={exibirDados} disabled={cadastrando}>
          {cadastrando ? "Cadastrando..." : "Cadastrar"}
        </button>

        <div
          className={style.requisitosCadastro}
          id="requisitos-cadastro"
          hidden={!mostrarInformacoes}
        >
          <h2>O que você precisa para se cadastrar</h2>
          <ul>
            <li>Preencher todos os campos.</li>
            <li>Informar um e-mail válido.</li>
            <li>Criar uma senha com pelo menos 8 caracteres.</li>
            <li>Informar um CNPJ com 14 dígitos.</li>
          </ul>
        </div>

        <div className={style.linksRodape}>
          <button
            type="button"
            className={style.linkInformacoes}
            aria-expanded={mostrarInformacoes}
            aria-controls="requisitos-cadastro"
            onClick={() => setMostrarInformacoes((mostrar) => !mostrar)}
          >
            {mostrarInformacoes ? "Ocultar informações" : "Mais informações"}
          </button>
          <Link to="/login">voltar para o login</Link>
        </div>
      </div>

      <img
        src="https://www.gstatic.com/recaptcha/api2/logo_48.png"
        alt="Validação"
        className={style.captchaBadge}
      />
    </div>
  );
}

export default Cadastro;
