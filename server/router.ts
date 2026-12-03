import { initTRPC, TRPCError } from "@trpc/server";
import { z } from "zod";
import { seedTasks } from "./seed";

export type Task = {
  id: string;
  titulo: string;
  descricao?: string;
  dataCriacao: number;
};

const globalStore = globalThis as typeof globalThis & { tasks?: Task[] };
const tasks = (globalStore.tasks ??= [...seedTasks]);

function findTask(id: string): Task {
  const task = tasks.find((task) => task.id === id);
  if (!task)
    throw new TRPCError({
      code: "NOT_FOUND",
      message: "Tarefa não encontrada.",
    });
  return task;
}

const t = initTRPC.create();

const idSchema = z.object({ id: z.string() });

const taskSchema = z.object({
  titulo: z.string().trim().min(1, "O título é obrigatório."),
  descricao: z.string().trim().optional(),
});

export const appRouter = t.router({
  listar: t.procedure.query(() => [...tasks].reverse()),

  buscar: t.procedure.input(idSchema).query(({ input }) => findTask(input.id)),

  criar: t.procedure.input(taskSchema).mutation(({ input }) => {
    const task: Task = {
      id: crypto.randomUUID(),
      ...input,
      dataCriacao: Date.now(),
    };
    tasks.unshift(task);
    return task;
  }),

  atualizar: t.procedure
    .input(taskSchema.extend({ id: z.string() }))
    .mutation(({ input }) => {
      const task = findTask(input.id);
      task.titulo = input.titulo;
      task.descricao = input.descricao;
      return task;
    }),

  deletar: t.procedure.input(idSchema).mutation(({ input }) => {
    const task = findTask(input.id);
    tasks.splice(tasks.indexOf(task), 1);
    return { id: task.id };
  }),
});

export type AppRouter = typeof appRouter;

export const caller = t.createCallerFactory(appRouter)({});
