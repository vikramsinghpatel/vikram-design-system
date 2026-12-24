import { useState, type FormEvent } from "react";
import { Badge, Button, Input } from "../../components/ui";

export function KanbanBoardPattern() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Audit current experience", status: "todo", owner: "Aarav" },
    { id: 2, title: "Prepare content outline", status: "todo", owner: "Maya" },
    { id: 3, title: "Build responsive header", status: "progress", owner: "Rohan" },
    { id: 4, title: "Review dashboard UI", status: "progress", owner: "Ishita" },
    { id: 5, title: "Project kickoff", status: "done", owner: "Aarav" },
  ]);
  const [newTask, setNewTask] = useState("");
  const columns = [{ id: "todo", title: "To do" }, { id: "progress", title: "In progress" }, { id: "done", title: "Done" }];
  const addTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = newTask.trim();
    if (!title) return;
    setTasks((items) => [...items, { id: Math.max(0, ...items.map((item) => item.id)) + 1, title, status: "todo", owner: "You" }]);
    setNewTask("");
  };
  return <div className="space-y-4">
    <form onSubmit={addTask} className="flex flex-col gap-2 sm:flex-row">
      <div className="min-w-0 flex-1"><Input label="New task" placeholder="Add a task to the board…" value={newTask} onChange={(event) => setNewTask(event.target.value)} /></div>
      <Button type="submit" size="md" disabled={!newTask.trim()} className="self-end">Add task</Button>
    </form>
    <div className="grid gap-3 md:grid-cols-3">
      {columns.map((column) => {
        const columnTasks = tasks.filter((task) => task.status === column.id);
        return <section key={column.id} aria-label={column.title} className="min-w-0 rounded-lg bg-surface-muted p-3">
          <div className="mb-3 flex items-center justify-between"><h3 className="text-xs font-semibold">{column.title}</h3><Badge>{columnTasks.length}</Badge></div>
          <ul className="space-y-2">
            {columnTasks.map((task) => <li key={task.id} className="rounded-md border border-border bg-surface p-3">
              <p className="text-xs font-medium">{task.title}</p>
              <div className="mt-2 flex items-center justify-between gap-2"><span className="text-[10px] text-foreground-secondary">{task.owner}</span>
                <label className="sr-only" htmlFor={`kanban-status-${task.id}`}>Move {task.title}</label>
                <select id={`kanban-status-${task.id}`} aria-label={`Move ${task.title}`} value={task.status} onChange={(event) => setTasks((items) => items.map((item) => item.id === task.id ? { ...item, status: event.target.value } : item))} className="max-w-[125px] rounded-md border border-border bg-surface px-2 py-1 text-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus">
                  {columns.map((option) => <option key={option.id} value={option.id}>{option.title}</option>)}
                </select>
              </div>
            </li>)}
            {!columnTasks.length && <li className="rounded-md border border-dashed border-border px-3 py-5 text-center text-[11px] text-foreground-tertiary">No tasks in this stage.</li>}
          </ul>
        </section>;
      })}
    </div>
    <p role="status" className="text-[11px] text-foreground-secondary">{tasks.length} tasks across {columns.length} workflow stages.</p>
  </div>;
}
