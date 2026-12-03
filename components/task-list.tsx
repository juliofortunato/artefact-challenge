"use client";

import { getErrorMessage, trpc } from "@/lib/trpc";
import type { Task } from "@/server/router";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Message = {
  text: string;
  type: "ok" | "error";
};

interface TaskListProps {
  initialTasks: Task[];
  initialMessage?: string;
}

export function TaskList({ initialTasks, initialMessage }: TaskListProps) {
  const router = useRouter();
  const [tasks, setTasks] = useState(initialTasks);
  const [message, setMessage] = useState<Message | null>(
    initialMessage ? { text: initialMessage, type: "ok" } : null,
  );
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string) {
    if (!confirm("Deseja excluir esta tarefa?")) return;

    setMessage(null);
    setDeletingId(id);

    try {
      await trpc.deletar.mutate({ id });
      setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
      router.replace("/", { scroll: false });
      setMessage({ text: "Tarefa excluída com sucesso.", type: "ok" });
    } catch (err) {
      setMessage({
        text: getErrorMessage(err, "Não foi possível excluir a tarefa."),
        type: "error",
      });
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <>
      {message && (
        <p role="status" className={`message ${message.type}`}>
          {message.text}
        </p>
      )}

      {tasks.length === 0 && <p>Nenhuma tarefa cadastrada.</p>}

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task">
            <div>
              <strong>{task.titulo}</strong>
              {task.descricao && <p>{task.descricao}</p>}
              <small>Criada em {task.dataCriacao}</small>
            </div>
            <div className="actions">
              <Link href={`/tasks/${task.id}`} className="button secondary">
                Editar
              </Link>
              <button
                className="button danger"
                disabled={deletingId === task.id}
                onClick={() => handleDelete(task.id)}
              >
                {deletingId === task.id ? "Excluindo..." : "Excluir"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
