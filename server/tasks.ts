import { initTRPC, TRPCError } from "@trpc/server";
import { z } from "zod";

export type Task = {
  id: string;
  titulo: string;
  descricao?: string;
  dataCriacao: string;
};

const globalStore = globalThis as typeof globalThis & { taskStore?: Task[] };
const tasks = (globalStore.taskStore ??= []);

const taskInput = z.object({
  titulo: z
    .string()
    .trim()
    .min(1, "O título é obrigatório.")
    .max(120, "O título deve ter no máximo 120 caracteres."),
  descricao: z
    .string()
    .trim()
    .max(1000, "A descrição deve ter no máximo 1000 caracteres.")
    .optional(),
});

const t = initTRPC.create();

export const appRouter = t.router({
  listar: t.procedure.query(() => [...tasks].reverse()),
  buscar: t.procedure.input(z.object({ id: z.string() })).query(({ input }) => {
    const task = tasks.find((task) => task.id === input.id);
    if (!task)
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Tarefa não encontrada.",
      });
    return task;
  }),
  criar: t.procedure.input(taskInput).mutation(({ input }) => {
    const task: Task = {
      id: crypto.randomUUID(),
      ...input,
      dataCriacao: new Date().toISOString(),
    };
    tasks.push(task);
    return task;
  }),
  atualizar: t.procedure
    .input(taskInput.extend({ id: z.string() }))
    .mutation(({ input }) => {
      const task = tasks.find((task) => task.id === input.id);
      if (!task)
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Tarefa não encontrada.",
        });
      task.titulo = input.titulo;
      task.descricao = input.descricao;
      return task;
    }),
  deletar: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(({ input }) => {
      const idx = tasks.findIndex((task) => task.id === input.id);
      if (idx === -1)
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Tarefa não encontrada.",
        });
      tasks.splice(idx, 1);
      return { success: true };
    }),
});

export type AppRouter = typeof appRouter;
export const createCaller = t.createCallerFactory(appRouter);
