import { Link, useNavigate } from "react-router-dom";
import style from "./Usuario.module.css";

function Usuario() {
  const navigate = useNavigate();
  const email = sessionStorage.getItem("email");
  const codigo = sessionStorage.getItem("codigo");
  const sessaoAtiva = Boolean(sessionStorage.getItem("token"));

  function sairDaConta() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("email");
    sessionStorage.removeItem("codigo");
    navigate("/login", { replace: true });
  }

  return (
    <div className={style.container}>
      <nav className={style.barraNavegacao} aria-label="Navegação principal">
        <div className={style.logo}>SISTEMA DE ESCOLTA</div>
        <div className={style.menuAbas}>
          <Link className={style.botaoInicio} to="/principal">
            Início
          </Link>
        </div>
      </nav>

      <main className={style.conteudoPrincipal}>
        <section className={style.cartao} aria-labelledby="titulo-conta">
          <div className={style.avatar} aria-hidden="true">
            {email?.charAt(0).toUpperCase() || "U"}
          </div>
          <h1 id="titulo-conta">Minha conta</h1>
          <p className={style.descricao}>
            Consulte as informações da sua conta no sistema de escolta.
          </p>

          <dl className={style.dados}>
            <div>
              <dt>Email</dt>
              <dd>{email || "Não informado"}</dd>
            </div>
            <div>
              <dt>Código da conta</dt>
              <dd>{codigo || "Não disponível"}</dd>
            </div>
            <div>
              <dt>Sessão</dt>
              <dd className={sessaoAtiva ? style.ativa : style.inativa}>
                {sessaoAtiva ? "Ativa" : "Inativa"}
              </dd>
            </div>
          </dl>

          <div className={style.acoes}>
            {sessaoAtiva ? (
              <button className={style.botaoSair} onClick={sairDaConta}>
                Sair da conta
              </button>
            ) : (
              <Link className={style.botaoSair} to="/login">
                Fazer login
              </Link>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Usuario;
