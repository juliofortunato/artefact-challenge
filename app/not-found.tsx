import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>Página não encontrada</h1>
      <p>A tarefa pode ter sido excluída ou o servidor foi reiniciado.</p>
      <Link href="/">Voltar para a lista</Link>
    </>
  );
}
