"use client";

import type { Task } from "@/server/router";
import { useState } from "react";

interface TaskListProps {
  initialTasks: Task[];
}

export function TaskList({ initialTasks }: TaskListProps) {
  const [tasks] = useState(initialTasks);

  return (
    <>
      {tasks.length === 0 && <p>Nenhuma tarefa cadastrada.</p>}
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task">
            <div>
              <strong>{task.titulo}</strong>
              {task.descricao && <p>{task.descricao}</p>}
              <small>Criada em {task.dataCriacao}</small>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
