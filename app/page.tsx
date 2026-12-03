import { TaskList } from "@/components/task-list";
import { caller } from "@/server/router";
import Link from "next/link";

export default async function HomePage() {
  const tasks = await caller.listar();

  return (
    <>
      <div className="page-header">
        <h1>My tasks</h1>
        <Link href="/tasks/new" className="button">
          New task
        </Link>
      </div>
      <TaskList initialTasks={tasks} />
    </>
  );
}
