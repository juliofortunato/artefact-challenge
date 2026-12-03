# Taskly

Um gerenciador de tarefas simples feito com **Next.js** e **tRPC**. As tarefas ficam guardadas em memória no servidor.

Este projeto é a Parte 2 (Desafio Prático) do case. A ideia foi seguir a dica "menos é mais": cumprir todos os requisitos com o mínimo de peças.

## Como executar

Requisito: **Node.js 20.9 ou superior**.

```bash
npm install
npm run dev
```

Depois é só abrir [http://localhost:3000](http://localhost:3000).

Para rodar a versão de produção:

```bash
npm run build
npm start
```

> As tarefas ficam só em memória. Elas voltam para os dados de exemplo sempre que o servidor reinicia.

## Stack

- **Next.js 16** (App Router) e **React 19**
- **tRPC v11** para a comunicação entre front e back
- **Zod** para validar as entradas dos endpoints
- **TypeScript** e CSS puro, sem bibliotecas de UI

## Estrutura

```
app/
  page.tsx                 # Listagem de tarefas (SSR + infinite scroll)
  tasks/new/page.tsx       # Criação de tarefa
  tasks/[id]/page.tsx      # Edição de tarefa (SSR busca a tarefa pelo id)
  not-found.tsx            # Página 404 personalizada
  api/trpc/[trpc]/route.ts # Expõe o router do tRPC via HTTP
components/
  task-list.tsx            # Lista, exclusão e carregamento incremental
  task-form.tsx            # Formulário de criação/edição
  success-message.tsx      # Mensagem de sucesso após criar/editar
lib/
  trpc.ts                  # Cliente tRPC usado no navegador
server/
  router.ts                # Router do tRPC: modelo, validação e CRUD em memória
  seed.ts                  # Tarefas fictícias para desenvolvimento
```

## Como funciona

### Backend (tRPC)

Cada tarefa tem `id` (UUID gerado automaticamente), `titulo` (obrigatório), `descricao` (opcional) e `dataCriacao` (timestamp em milissegundos).

| Procedure   | Tipo     | Entrada                      | Retorno             |
| ----------- | -------- | ---------------------------- | ------------------- |
| `listar`    | query    | `{ skip }`                   | `{ items, total }`  |
| `buscar`    | query    | `{ id }`                     | a tarefa            |
| `criar`     | mutation | `{ titulo, descricao? }`     | a tarefa criada     |
| `atualizar` | mutation | `{ id, titulo, descricao? }` | a tarefa atualizada |
| `deletar`   | mutation | `{ id }`                     | `{ id }`            |

- **Validação:** o Zod remove espaços extras do título e não aceita título vazio, devolvendo um erro `BAD_REQUEST`.
- **Erros:** se uma tarefa não existe ao buscar, atualizar ou deletar, a API devolve `NOT_FOUND` com a mensagem "Tarefa não encontrada.".
- **Paginação:** `listar` devolve páginas de 10 tarefas, a partir de `skip`, junto com o `total`. É isso que alimenta o infinite scroll.

### Frontend

- **Listagem (`/`):** renderizada no servidor a cada requisição (SSR), já com a primeira página de tarefas. As próximas são carregadas pelo navegador quando o fim da lista aparece na tela, usando um `IntersectionObserver`. Se o carregamento falhar, a lista para de tentar e mostra um botão "Tentar novamente".
- **Exclusão:** feita direto na listagem, com confirmação. O botão mostra "Excluindo..." enquanto espera e depois aparece uma mensagem de sucesso ou de erro.
- **Criação e edição (`/tasks/new` e `/tasks/[id]`):** usam o mesmo formulário, com estado controlado por `useState`. O título é validado antes do envio, o botão fica desabilitado enquanto salva e os erros do backend aparecem no formulário. Depois de salvar, o usuário volta para a listagem com uma mensagem de sucesso.
- **Tarefa inexistente:** abrir `/tasks/<id>` com um id que não existe leva para a página 404.
