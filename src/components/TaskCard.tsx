import type { Task } from "../types/Task";

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
}
export default function TaskCard({
  task,
  onDelete,
  onToggleComplete,
  onEdit,
}: TaskCardProps) {
  return (
    <article className="task-card">
      <div className="task-top">
        <h3>{task.title}</h3>

        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>

      <p>{task.description}</p>

      <div className="task-footer">
        <span>{task.category}</span>

        <button
          className={`status ${task.completed ? "completed" : "pending"}`}
          onClick={() => onToggleComplete(task.id)}
        >
          {task.completed ? "✅ Completada" : "🕒 Pendiente"}
        </button>
      </div>

      <div className="actions">
        <button onClick={() => onEdit(task)}>✏ Editar</button>
        <button onClick={() => onDelete(task.id)}>🗑 Eliminar</button>
      </div>
    </article>
  );
}
