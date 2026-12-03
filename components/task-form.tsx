"use client";

import type { Task } from "@/server/router";
import Link from "next/link";
import { useState } from "react";

interface TaskFormProps {
  task?: Task;
}

export function TaskForm({ task }: TaskFormProps) {
  const [title, setTitle] = useState(task?.titulo ?? "");
  const [description, setDescription] = useState(task?.descricao ?? "");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  return (
    <form onSubmit={() => {}} noValidate>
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
