import { SuccessMessage } from "@/components/success-message";
import { TaskList } from "@/components/task-list";
import { caller } from "@/server/router";
import Link from "next/link";
import { Suspense } from "react";

// SSR: a página é renderizada no servidor a cada requisição, já com a primeira
// página de tarefas. O resto é carregado pelo navegador (infinite scroll).
export const dynamic = "force-dynamic";

interface HomePageProps {
  searchParams: Promise<{ ok?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const { items, total } = await caller.listar({ skip: 0 });

  return (
    <>
      <div className="page-header">
        <h1>Minhas tarefas</h1>
        <Link href="/tasks/new" className="button">
          Nova tarefa
        </Link>
      </div>

      <Suspense fallback={null}>
        <SuccessMessage searchParams={searchParams} />
      </Suspense>

      <TaskList initialTasks={items} initialTotal={total} />
    </>
  );
}
