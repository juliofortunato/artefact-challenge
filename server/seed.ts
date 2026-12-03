import type { Task } from "./router";

const HORA = 60 * 60 * 1000;
const diasAtras = (dias: number) => Date.now() - dias * 24 * HORA;

const TOTAL_TAREFAS_GERADAS = 200;

const acoes = [
  "Revisar",
  "Refatorar",
  "Testar",
  "Documentar",
  "Corrigir",
  "Otimizar",
  "Cobrir com testes",
  "Atualizar",
  "Validar",
  "Planejar",
  "Implementar",
  "Investigar",
];

const alvos = [
  "a listagem de tarefas",
  "o formulário de tarefa",
  "a página de edição",
  "o router do tRPC",
  "a mensagem de sucesso",
  "a página 404",
  "o layout base",
  "os estilos globais",
  "a exclusão de tarefas",
  "o tratamento de erros",
  "o schema do Zod",
  "a navegação entre páginas",
  "o README",
  "o lint do projeto",
];

const descricoes = [
  "Verificar o comportamento em telas pequenas.",
  "Alinhar com o restante do time antes de começar.",
  "Conferir casos de borda com campos vazios.",
  "Prioridade baixa, fazer quando sobrar tempo.",
  "Abrir um PR separado para facilitar a revisão.",
  "Medir antes e depois da mudança.",
];

// Generated oldest-first (listar reverses the array), one task every 6 hours,
// ending just before the hand-written tasks below. Deterministic, so the list
// looks the same on every restart.
const tarefasGeradas: Task[] = Array.from(
  { length: TOTAL_TAREFAS_GERADAS },
  (_, i) => {
    const numero = i + 1;
    return {
      id: crypto.randomUUID(),
      titulo: `#${numero} ${acoes[i % acoes.length]} ${alvos[(i * 5) % alvos.length]}`,
      descricao:
        i % 3 === 0 ? undefined : descricoes[(i * 7) % descricoes.length],
      dataCriacao: diasAtras(6) - (TOTAL_TAREFAS_GERADAS - numero) * 6 * HORA,
    };
  },
);

export const seedTasks: Task[] = [
  ...tarefasGeradas,
  {
    id: crypto.randomUUID(),
    titulo: "Configurar o projeto",
    descricao: "Instalar dependências e configurar o tRPC com Zod.",
    dataCriacao: diasAtras(5),
  },
  {
    id: crypto.randomUUID(),
    titulo: "Criar os endpoints de tarefas",
    descricao: "Listar, buscar, criar, atualizar e deletar.",
    dataCriacao: diasAtras(4),
  },
  {
    id: crypto.randomUUID(),
    titulo: "Testar a API no HTTPie",
    dataCriacao: diasAtras(3),
  },
  {
    id: crypto.randomUUID(),
    titulo: "Escrever a documentação",
    descricao: "Documentar os procedures e exemplos de requisição.",
    dataCriacao: diasAtras(2),
  },
  {
    id: crypto.randomUUID(),
    titulo: "Revisar validações",
    descricao: "Conferir limites de tamanho de título e descrição.",
    dataCriacao: diasAtras(1),
  },
];
