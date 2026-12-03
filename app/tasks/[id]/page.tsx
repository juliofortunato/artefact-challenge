import { TaskForm } from "@/components/task-form";
import { caller } from "@/server/router";
import { notFound } from "next/navigation";

interface EditTaskPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditTaskPage({ params }: EditTaskPageProps) {
  const { id } = await params;
  const task = await caller.buscar({ id }).catch(() => notFound());

  return (
    <>
      <h1>Editar tarefa</h1>
      <TaskForm task={task} />
    </>
  );
}
