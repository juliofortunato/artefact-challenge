const MESSAGES: Record<string, string> = {
  created: "Tarefa criada com sucesso.",
  updated: "Tarefa atualizada com sucesso.",
};

interface SuccessMessageProps {
  searchParams: Promise<{ ok?: string }>;
}

export async function SuccessMessage({ searchParams }: SuccessMessageProps) {
  const { ok } = await searchParams;
  const message = ok ? MESSAGES[ok] : undefined;

  if (!message) return null;

  return <p className="message ok">{message}</p>;
}
