import { initTRPC } from "@trpc/server";

export type Task = {
  id: string;
  titulo: string;
  descricao?: string;
  dataCriacao: string;
};

const globalStore = globalThis as typeof globalThis & { taskStore?: Task[] };
const tasks = (globalStore.taskStore ??= []);

const t = initTRPC.create();

export const appRouter = t.router({
  listar: t.procedure.query(() => [...tasks].reverse()),
});

export type AppRouter = typeof appRouter;
export const createCaller = t.createCallerFactory(appRouter);
