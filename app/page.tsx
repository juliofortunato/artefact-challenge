import { SuccessMessage } from "@/components/success-message";
import { TaskList } from "@/components/task-list";
import { caller } from "@/server/router";
import Link from "next/link";
import { Suspense } from "react";

interface HomePageProps {
  searchParams: Promise<{ ok?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const tasks = await caller.listar();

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

      <TaskList initialTasks={tasks} />
    </>
  );
}
