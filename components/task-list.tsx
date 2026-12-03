"use client";

import type { Task } from "@/server/router";
import Link from "next/link";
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
  const [tasks] = useState(initialTasks);
  const [message] = useState<Message | null>(
    initialMessage ? { text: initialMessage, type: "ok" } : null,
  );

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
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
