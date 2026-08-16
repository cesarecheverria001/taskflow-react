import { useEffect, useState } from "react";
import type { Category, Priority, Task } from "../types/Task";

interface TaskFormProps {
  onAddTask: (
    title: string,
    description: string,
    priority: Priority,
    category: Category,
  ) => void;
  editingTask?: Task | null;
  onUpdateTask?: (
    id: string,
    title: string,
    description: string,
    priority: Priority,
    category: Category,
  ) => void;
  onClose?: () => void;
}

export default function TaskForm({
  onAddTask,
  editingTask,
  onUpdateTask,
  onClose,
}: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("Media");
  const [category, setCategory] = useState<Category>("Trabajo");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setPriority(editingTask.priority);
      setCategory(editingTask.category);
    }
  }, [editingTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    if (editingTask && onUpdateTask) {
      onUpdateTask(editingTask.id, title, description, priority, category);
    } else {
      onAddTask(title, description, priority, category);
    }

    setTitle("");
    setDescription("");
    setPriority("Media");
    setCategory("Trabajo");

    onClose?.();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>{editingTask ? "Editar tarea" : "Nueva tarea"}</h2>

          <button type="button" className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <form className="task-form" onSubmit={handleSubmit}>
          <label>Título</label>

          <input
            type="text"
            placeholder="Ej. Preparar presentación"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <label>Descripción</label>

          <textarea
            placeholder="Describe la tarea..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <label>Prioridad</label>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option>Alta</option>
            <option>Media</option>
            <option>Baja</option>
          </select>

          <label>Categoría</label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
          >
            <option>Trabajo</option>
            <option>Personal</option>
            <option>Estudio</option>
          </select>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancelar
            </button>

            <button type="submit" className="save-btn">
              {editingTask ? "Guardar cambios" : "Agregar tarea"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
