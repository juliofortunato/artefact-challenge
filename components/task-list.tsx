"use client";

import { getErrorMessage, trpc } from "@/lib/trpc";
import type { Task } from "@/server/router";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useRef, useState } from "react";

type Message = {
  text: string;
  type: "ok" | "error";
};

function formatDate(timestamp: number) {
  return new Date(timestamp).toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "America/Sao_Paulo",
  });
}

interface TaskListProps {
  initialTasks: Task[];
  initialMessage?: string;
  initialTotal: number;
}

export function TaskList({
  initialTasks,
  initialMessage,
  initialTotal,
}: TaskListProps) {
  const router = useRouter();
  const [tasks, setTasks] = useState(initialTasks);
  const [total, setTotal] = useState(initialTotal);
  const [message, setMessage] = useState<Message | null>(
    initialMessage ? { text: initialMessage, type: "ok" } : null,
  );
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);

  const hasMore = tasks.length < total;

  async function loadMore() {
    setIsLoadingMore(true);
    setLoadFailed(false);

    try {
      const page = await trpc.listar.query({ skip: tasks.length });
      setTasks((currentTasks) => [...currentTasks, ...page.items]);
      setTotal(page.total);
    } catch (err) {
      setLoadFailed(true);
      setMessage({
        text: getErrorMessage(err, "Não foi possível carregar mais tarefas."),
        type: "error",
      });
    } finally {
      setIsLoadingMore(false);
    }
  }

  const onSentinelVisible = useEffectEvent(() => {
    loadMore();
  });

  // Esse useEffect cuida do infinite scroll: quando o elemento do final da lista aparece na tela,
  // carrega a próxima página. Se falhar, ele para de tentar sozinho e mostra um botão
  useEffect(() => {
    if (!hasMore || isLoadingMore || loadFailed || !sentinel.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) onSentinelVisible();
    });

    observer.observe(sentinel.current);

    return () => observer.disconnect();
  }, [hasMore, isLoadingMore, loadFailed, tasks.length]);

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
              <small>Criada em {formatDate(task.dataCriacao)}</small>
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

      {hasMore && (
        <div ref={sentinel} className="load-more">
          {loadFailed ? (
            <button className="button secondary" onClick={loadMore}>
              Tentar novamente
            </button>
          ) : (
            "Carregando mais tarefas..."
          )}
        </div>
      )}
    </>
  );
}
