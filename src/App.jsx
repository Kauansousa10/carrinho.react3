import { useState } from "react";
import "./App.css";

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [nomeTarefa, setNomeTarefa] = useState("");
  const [erro, setErro] = useState("");

  // Adiciona uma nova tarefa
  function adicionarTarefa() {
    if (!nomeTarefa.trim()) {
      setErro("Digite uma tarefa antes de adicionar.");
      return;
    }

    const novaTarefa = {
      id: Date.now(),
      nome: nomeTarefa.trim(),
      concluida: false,
    };

    setTarefas((tarefasAtuais) => [...tarefasAtuais, novaTarefa]);
    setNomeTarefa("");
    setErro("");
  }

  // Marca ou desmarca uma tarefa
  function concluirTarefa(id) {
    setTarefas((tarefasAtuais) =>
      tarefasAtuais.map((tarefa) =>
        tarefa.id === id
          ? { ...tarefa, concluida: !tarefa.concluida }
          : tarefa
      )
    );
  }

  // Exclui uma tarefa
  function removerTarefa(id) {
    setTarefas((tarefasAtuais) =>
      tarefasAtuais.filter((tarefa) => tarefa.id !== id)
    );
  }

  // Calcula tarefas concluídas
  const concluidas = tarefas.filter(
    (tarefa) => tarefa.concluida
  ).length;

  // Calcula o progresso
  const progresso =
    tarefas.length === 0
      ? 0
      : (concluidas / tarefas.length) * 100;

  return (
    <div className="app">
      <header className="cabecalho">
        <h1>MOVA</h1>
        <p>Organize suas tarefas e avance no seu dia.</p>
      </header>

      <main>
        <section className="painel">
          <h2>Minha rotina</h2>
          <p className="subtitulo">
            Pequenos passos fazem a diferença.
          </p>

          <div className="progresso">
            <div className="progresso-info">
              <span>Progresso do dia</span>
              <span>
                {concluidas} de {tarefas.length}
              </span>
            </div>

            <div className="barra">
              <div
                className="barra-preenchida"
                style={{ width: '${progresso}%' }}
              />
            </div>
          </div>

          <div className="adicionar">
            <input
              type="text"
              placeholder="Digite uma tarefa..."
              value={nomeTarefa}
              onChange={(e) => setNomeTarefa(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && adicionarTarefa()
              }
            />

            <button onClick={adicionarTarefa}>
              Adicionar
            </button>
          </div>

          {erro && <p className="erro">{erro}</p>}

          <div className="lista-tarefas">
            {tarefas.length === 0 ? (
              <p className="vazio">
                Nenhuma tarefa adicionada.
              </p>
            ) : (
              tarefas.map((tarefa) => (
                <div key={tarefa.id} className="tarefa">
                  <label className="tarefa-nome">
                    <input
                      type="checkbox"
                      checked={tarefa.concluida}
                      onChange={() => concluirTarefa(tarefa.id)}
                    />

                    <span
                      className={
                        tarefa.concluida ? "concluida" : ""
                      }
                    >
                      {tarefa.nome}
                    </span>
                  </label>

                  <button
                    className="remover"
                    onClick={() => removerTarefa(tarefa.id)}
                  >
                    Excluir
                  </button>
                </div>
              ))
            )}
          </div>

          <footer className="resumo">
            <span>
              {concluidas} tarefa(s) concluída(s)
            </span>
            <span>{Math.round(progresso)}%</span>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;