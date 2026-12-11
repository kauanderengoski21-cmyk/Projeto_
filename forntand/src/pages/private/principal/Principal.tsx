import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Principal.module.css";
import type { Caminhoes } from "../../../interfaces/Caminhoes";
import { Service } from "../../../components/services/Service";

function Principal() {
  const [veiculos, setVeiculos] = useState<Caminhoes[]>([]);
  const [pesquisa, setPesquisa] = useState("");
  const [mostrarAviso, setMostrarAviso] = useState(false);
  const [placaSelecionada, setPlacaSelecionada] = useState("");
  const [placaDeletando, setPlacaDeletando] = useState("");
  const [buscaRealizada, setBuscaRealizada] = useState(false);
  const [buscando, setBuscando] = useState(false);
  const [erroBusca, setErroBusca] = useState("");
  const [placaEditando, setPlacaEditando] = useState("");
  const [nomeEditado, setNomeEditado] = useState("");
  const [erroEdicao, setErroEdicao] = useState("");

  function lerChaveVeiculosDeletados() {
    const email = sessionStorage.getItem("email") || "conta-atual";
    return `veiculos-deletados:${email}`;
  }

  function lerVeiculosDeletados() {
    try {
      return JSON.parse(
        sessionStorage.getItem(lerChaveVeiculosDeletados()) || "[]"
      ) as string[];
    } catch {
      return [];
    }
  }

  function aplicarVeiculosDeletados(caminhoes: Caminhoes[]) {
    const placasDeletadas = lerVeiculosDeletados();
    return caminhoes.filter(
      (caminhao) => !placasDeletadas.includes(caminhao.tx_placa)
    );
  }

  function lerNomesSalvos() {
    try {
      return JSON.parse(
        localStorage.getItem("nomes-veiculos") || "{}"
      ) as Record<string, string>;
    } catch {
      return {};
    }
  }

  function aplicarNomesSalvos(caminhoes: Caminhoes[]) {
    const nomesSalvos = lerNomesSalvos();

    return caminhoes.map((caminhao) => ({
      ...caminhao,
      tx_descricao: nomesSalvos[caminhao.tx_placa] || caminhao.tx_descricao,
    }));
  }

  function iniciarEdicao(caminhao: Caminhoes) {
    setPlacaEditando(caminhao.tx_placa);
    setNomeEditado(caminhao.tx_descricao);
    setErroEdicao("");
  }

  function cancelarEdicao() {
    setPlacaEditando("");
    setNomeEditado("");
    setErroEdicao("");
  }

  function salvarNome(caminhao: Caminhoes) {
    const novoNome = nomeEditado.trim();

    if (!novoNome) {
      setErroEdicao("Digite um nome para o veículo.");
      return;
    }

    setVeiculos((items) =>
      items.map((item) =>
        item.tx_placa === caminhao.tx_placa
          ? { ...item, tx_descricao: novoNome }
          : item
      )
    );

    const nomesSalvos = lerNomesSalvos();
    localStorage.setItem(
      "nomes-veiculos",
      JSON.stringify({ ...nomesSalvos, [caminhao.tx_placa]: novoNome })
    );
    cancelarEdicao();
  }

  function confirmarExclusao() {
    if (!placaDeletando) return;

    const placasDeletadas = lerVeiculosDeletados();
    if (!placasDeletadas.includes(placaDeletando)) {
      sessionStorage.setItem(
        lerChaveVeiculosDeletados(),
        JSON.stringify([...placasDeletadas, placaDeletando])
      );
    }

    setVeiculos((items) =>
      items.filter((item) => item.tx_placa !== placaDeletando)
    );
    if (placaSelecionada === placaDeletando) {
      setPlacaSelecionada("");
    }
    setPlacaDeletando("");
  }

  async function buscarCaminhoes() {
    setBuscando(true);
    setErroBusca("");
    setPlacaSelecionada("");
    setPlacaDeletando("");
    setMostrarAviso(false);

    try {
      const respostaBackend = await Service.GET<Caminhoes[]>(
        "ordem-servico/buscarCaminhoes",
        { pesquisa: pesquisa.trim() }
      );

      setVeiculos(
        aplicarNomesSalvos(aplicarVeiculosDeletados(respostaBackend))
      );
    } catch (error) {
      console.error("Erro ao buscar caminhões:", error);
      setErroBusca("Não foi possível buscar os caminhões. Tente novamente.");
    } finally {
      setBuscaRealizada(true);
      setBuscando(false);
    }
  }

  const [produtos, setProdutos] = useState(15);
  const [entregas, setEntregas] = useState(120);
  const [abaAtiva, setAbaAtiva] = useState("inicio");

  const abas = ["inicio", "entregas"];

  const finalizarEntrega = () => {
    if (produtos > 0) {
      setProdutos((p) => p - 1);
      setEntregas((e) => e + 1);
      setVeiculos((items) =>
        items.filter((item) => item.tx_placa !== placaSelecionada)
      );
      setPlacaSelecionada("");
      setMostrarAviso(false);
    }
  };

  return (
    <div className={styles.container}>
      <nav className={styles.barraNavegacao}>
        <div className={styles.logo}>SISTEMA DE ESCOLTA</div>

        <div className={styles.menuAbas}>
          {abas.map((aba) => (
            <button
              type="button"
              key={aba}
              className={abaAtiva === aba ? styles.abaAtiva : styles.botaoAba}
              onClick={() => setAbaAtiva(aba)}
            >
              {aba.charAt(0).toUpperCase() + aba.slice(1)}
            </button>
          ))}
          <Link className={styles.botaoConta} to="/usuario">
            Minha conta
          </Link>
        </div>
      </nav>

      <main className={styles.conteudoPrincipal}>
        <div className={`${styles.cartaoPainel} ${abaAtiva === "inicio" ? styles.cartaoInicio : ""}`}>
          {abaAtiva === "inicio" && (
            <section className={styles.visaoGeral}>
              <header className={styles.introducaoInicio}>
                <p className={styles.rotuloPainel}>Central de operações</p>
                <h1>Segurança e controle em cada operação</h1>
                <p className={styles.subtituloSecao}>
                  Uma plataforma para acompanhar o transporte de cargas com
                  organização, monitoramento e atenção à segurança.
                </p>
              </header>

              <div className={styles.cartoesInformativos}>
                <article className={styles.cartaoInformativo}>
                  <span className={styles.numeroInformativo}>01</span>
                  <div>
                    <h2>Funcionamento</h2>
                    <p>
                      Gerencie o transporte de mercadorias de alto valor com
                      controle operacional e acompanhamento contínuo.
                    </p>
                  </div>
                </article>

                <article className={styles.cartaoInformativo}>
                  <span className={styles.numeroInformativo}>02</span>
                  <div>
                    <h2>Segurança e confiabilidade</h2>
                    <p>
                      Mantenha o foco na proteção das cargas e na resposta
                      rápida diante de eventos críticos.
                    </p>
                  </div>
                </article>
              </div>

              <footer className={styles.rodapeInicio}>
                <p>Consulte as operações e entregas em andamento.</p>
                <button
                  type="button"
                  className={styles.botaoInicio}
                  onClick={() => setAbaAtiva("entregas")}
                >
                  Acessar entregas
                  <span aria-hidden="true">→</span>
                </button>
              </footer>
            </section>
          )}

          {abaAtiva === "entregas" && (
            <section className={styles.painelEntregas}>
              <header className={styles.cabecalhoEntregas}>
                <div>
                  <p className={styles.rotuloPainel}>Operações</p>
                  <h1 className={styles.tituloEntregas}>Painel de Entregas</h1>
                </div>
                <span className={styles.indicadorSistema}>Sistema ativo</span>
              </header>

              <form
                className={styles.areaPesquisa}
                onSubmit={(event) => {
                  event.preventDefault();
                  buscarCaminhoes();
                }}
              >
                <label className={styles.pesquisaCampo}>
                  <span>Localizar caminhão</span>
                  <input
                    type="search"
                    placeholder="Digite a placa ou descrição"
                    className={styles.inputPesquisa}
                    value={pesquisa}
                    onChange={(e) => setPesquisa(e.target.value)}
                  />
                </label>
                <button type="submit" className={styles.botaoBuscar} disabled={buscando}>
                  {buscando ? "Buscando..." : "Buscar"}
                </button>
              </form>

              {erroBusca && (
                <p className={styles.estadoLista} role="status">
                  {erroBusca}
                </p>
              )}

              <div className={styles.gridStatus}>
                <div className={styles.cardStatus}>
                  <p>Em transporte</p>
                  <h2>{produtos}</h2>
                </div>

                <div className={styles.cardStatus}>
                  <p>Concluídas</p>
                  <h2>{entregas}</h2>
                </div>
              </div>

              <div className={styles.listaItens}>
                <div className={styles.cabecalhoLista}>
                  <h2>Caminhões encontrados</h2>
                  {veiculos.length > 0 && (
                    <span>{veiculos.length} {veiculos.length === 1 ? "resultado" : "resultados"}</span>
                  )}
                </div>

                {veiculos.map((caminhao) => (
                  <div
                    key={caminhao.tx_placa}
                    className={`${styles.itemLista} ${
                      placaSelecionada === caminhao.tx_placa ? styles.itemSelecionado : ""
                    }`}
                  >
                    {placaEditando === caminhao.tx_placa ? (
                      <form
                        className={styles.edicaoVeiculo}
                        onSubmit={(event) => {
                          event.preventDefault();
                          salvarNome(caminhao);
                        }}
                      >
                        <label htmlFor={`nome-${caminhao.tx_placa}`}>
                          Nome do veículo
                        </label>
                        <input
                          id={`nome-${caminhao.tx_placa}`}
                          className={styles.inputEdicao}
                          value={nomeEditado}
                          onChange={(event) => setNomeEditado(event.target.value)}
                          autoFocus
                        />
                        {erroEdicao && (
                          <span className={styles.erroEdicao} role="alert">
                            {erroEdicao}
                          </span>
                        )}
                        <div className={styles.acoesEdicao}>
                          <button
                            type="button"
                            className={styles.botaoCancelarEdicao}
                            onClick={cancelarEdicao}
                          >
                            Cancelar
                          </button>
                          <button type="submit" className={styles.botaoSalvarEdicao}>
                            Salvar
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <button
                          type="button"
                          className={styles.selecaoVeiculo}
                          onClick={() => {
                            setPlacaSelecionada(caminhao.tx_placa);
                            setMostrarAviso(false);
                          }}
                          aria-pressed={placaSelecionada === caminhao.tx_placa}
                        >
                          <div className={styles.infoLista}>
                            <span className={styles.nomeItem}>{caminhao.tx_descricao}</span>
                            <span className={styles.detalheItem}>
                              {caminhao.tx_placa}
                            </span>
                          </div>
                        </button>

                        <div className={styles.acoesVeiculo}>
                          <span className={styles.badgeStatus}>Em rota</span>
                          <button
                            type="button"
                            className={styles.botaoEditar}
                            onClick={() => iniciarEdicao(caminhao)}
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            className={styles.botaoDeletar}
                            onClick={() => setPlacaDeletando(caminhao.tx_placa)}
                          >
                            Deletar
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}

                {!buscaRealizada && veiculos.length === 0 && (
                  <p className={styles.estadoLista}>Faça uma busca para localizar os veículos em operação.</p>
                )}

                {buscaRealizada && veiculos.length === 0 && (
                  <p className={styles.estadoLista}>Nenhum caminhão encontrado para esta pesquisa.</p>
                )}
              </div>

              {placaDeletando && (
                <div className={styles.overlayExclusao}>
                  <section
                    className={styles.avisoExclusao}
                    role="alertdialog"
                    aria-modal="true"
                    aria-labelledby="titulo-confirmacao-exclusao"
                    aria-describedby="descricao-confirmacao-exclusao"
                  >
                    <div className={styles.conteudoAvisoExclusao}>
                      <span className={styles.iconeAvisoExclusao} aria-hidden="true">!</span>
                      <div>
                        <span className={styles.rotuloAvisoExclusao}>Confirmação necessária</span>
                        <strong id="titulo-confirmacao-exclusao">Excluir caminhão?</strong>
                      </div>
                    </div>
                    <p id="descricao-confirmacao-exclusao">
                      Tem certeza de que deseja excluir o caminhão{" "}
                      <strong>{placaDeletando}</strong> da lista atual?
                    </p>
                    <div className={styles.acoesAvisoExclusao}>
                      <button
                        type="button"
                        className={styles.botaoNao}
                        onClick={() => setPlacaDeletando("")}
                      >
                        Cancelar
                      </button>
                      <button
                        type="button"
                        className={styles.botaoDeletarConfirmar}
                        onClick={confirmarExclusao}
                      >
                        Excluir caminhão
                      </button>
                    </div>
                  </section>
                </div>
              )}

              <div className={styles.areaConclusao}>
                <button
                  type="button"
                  className={styles.botaoAcao}
                  disabled={!placaSelecionada}
                  onClick={() => setMostrarAviso(true)}
                >
                  Confirmar conclusão da entrega
                </button>
              </div>

              {mostrarAviso && (
                <div className={styles.aviso}>
                  <div>
                    <strong>Concluir entrega</strong>
                    <p>Confirma a conclusão do caminhão {placaSelecionada}?</p>
                  </div>
                  <div className={styles.acoesAviso}>
                    <button type="button" className={styles.botaoNao} onClick={() => setMostrarAviso(false)}>
                      Cancelar
                    </button>
                    <button type="button" className={styles.botaoSim} onClick={finalizarEntrega}>
                      Confirmar
                    </button>
                  </div>
                </div>
              )}

              <hr className={styles.divisor} />

              <h1 className={styles.tituloSecao}>Alertas de Segurança</h1>

              <hr className={styles.divisor} />

              <h1 className={styles.tituloSecao}>Relatórios Gerais</h1>

              <div className={styles.gridStatus}>
                {[
                  ["Eficiência Operacional", "98,4%"],
                  ["Alertas Resolvidos", "14/14"],
                ].map(([titulo, valor]) => (
                  <div key={titulo} className={styles.cardStatus}>
                    <p>{titulo}</p>
                    <h2>{valor}</h2>
                  </div>
                ))}
              </div>

              <div className={styles.blocoTexto}>
                <h3>Resumo de Desempenho</h3>
                <p>Tempo médio de resposta para alertas de risco: 3 minutos.</p>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

export default Principal;