"use client";

import { getErrorMessage, trpc } from "@/lib/trpc";
import type { Task } from "@/server/router";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";

interface TaskFormProps {
  task?: Task;
}

export function TaskForm({ task }: TaskFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(task?.titulo ?? "");
  const [description, setDescription] = useState(task?.descricao ?? "");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      setError("O título é obrigatório.");
      return;
    }

    setError("");
    setIsSaving(true);

    try {
      if (task)
        await trpc.atualizar.mutate({
          id: task.id,
          titulo: title,
          descricao: description,
        });
      else await trpc.criar.mutate({ titulo: title, descricao: description });
      router.push(task ? "/?ok=updated" : "/?ok=created");
    } catch (err) {
      setError(getErrorMessage(err, "Não foi possível salvar a tarefa."));
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="title">Título *</label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="description">Descrição</label>
        <textarea
          id="description"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
      </div>

      {error && (
        <p role="alert" className="message error">
          {error}
        </p>
      )}

      <div className="actions">
        <Link href="/" className="button secondary">
          Cancelar
        </Link>
        <button type="submit" className="button" disabled={isSaving}>
          {isSaving ? "Salvando..." : "Salvar"}
        </button>
      </div>
    </form>
  );
}
