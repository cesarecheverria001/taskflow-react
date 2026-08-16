import "./index.css";
import Header from "./components/Header";
import { initialTasks } from "./data/tasks";
import TaskCard from "./components/TaskCard";
import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import type { Task } from "./types/Task";
import DeleteConfirmModal from "./components/DeleteConfirmModal";


function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
  const savedTasks = localStorage.getItem("taskflow-tasks");

  return savedTasks ? JSON.parse(savedTasks) : initialTasks;
});

  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Todas");

  const addTask = (
    title: string,
    description: string,
    priority: "Alta" | "Media" | "Baja",
    category: "Trabajo" | "Personal" | "Estudio",
  ) => {
    setTasks((prev) => [
      {
        id: crypto.randomUUID(),
        title,
        description,
        priority,
        category,
        completed: false,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

const deleteTask = (id: string) => {
  const task = tasks.find((task) => task.id === id);

  if (!task) return;

  setTaskToDelete(task);
};

const confirmDelete = () => {
  if (!taskToDelete) return;

  setTasks((prev) =>
    prev.filter((task) => task.id !== taskToDelete.id)
  );

  setTaskToDelete(null);
};

  const updateTask = (
    id: string,
    title: string,
    description: string,
    priority: "Alta" | "Media" | "Baja",
    category: "Trabajo" | "Personal" | "Estudio",
  ) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              title,
              description,
              priority,
              category,
            }
          : task,
      ),
    );

    setEditingTask(null);
  };

  const toggleComplete = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "Todas" || task.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const pending = tasks.filter((t) => !t.completed).length;
  const completed = tasks.filter((t) => t.completed).length;
  const progress =
    tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0;

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <Header
        totalTasks={tasks.length}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
      />

      <main className="container">
        <section className="stats">
          <div className="card progress-card">
            <div className="card-icon progress-icon">📈</div>

            <h3>Progreso general</h3>

            <span>{progress}%</span>

            <p>
              {completed} de {tasks.length} tareas completadas
            </p>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="card">
            <div className="card-icon pending-icon">🕒</div>

            <h3>Pendientes</h3>

            <span>{pending}</span>

            <p>Tareas por hacer</p>
          </div>

          <div className="card">
            <div className="card-icon completed-icon">✅</div>

            <h3>Completadas</h3>

            <span>{completed}</span>

            <p>Tareas terminadas</p>
          </div>

          <div className="card">
            <div className="card-icon total-icon">📋</div>

            <h3>Total</h3>

            <span>{tasks.length}</span>

            <p>Todas las tareas</p>
          </div>
        </section>
        <button
          className="main-add-btn"
          onClick={() => {
            setEditingTask(null);
            setIsFormOpen(true);
          }}
        >
          + Nueva tarea
        </button>

        <section className="filters">
          <input
            type="text"
            placeholder="🔍 Buscar tareas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="category-filters">
            {["Todas", "Trabajo", "Personal", "Estudio"].map((category) => (
              <button
                key={category}
                className={categoryFilter === category ? "active" : ""}
                onClick={() => setCategoryFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {isFormOpen && (
          <TaskForm
            onAddTask={addTask}
            editingTask={editingTask}
            onUpdateTask={updateTask}
            onClose={() => {
              setIsFormOpen(false);
              setEditingTask(null);
            }}
          />
        )}

        {taskToDelete && (
  <DeleteConfirmModal
    task={taskToDelete}
    onConfirm={confirmDelete}
    onCancel={() => setTaskToDelete(null)}
  />
)}

        <section className="tasks">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={deleteTask}
                onToggleComplete={toggleComplete}
                onEdit={(task) => {
                  setEditingTask(task);
                  setIsFormOpen(true);
                }}
              />
            ))
          ) : (
            <div className="empty-state">
              <div className="empty-icon">🔎</div>

              <h3>No encontramos tareas</h3>

              <p>Intenta cambiar tu búsqueda o seleccionar otra categoría.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
