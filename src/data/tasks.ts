import type { Task } from "../types/Task";

export const initialTasks: Task[] = [
  {
    id: crypto.randomUUID(),
    title: "Preparar entrevista Circle K",
    description: "Repasar React y TypeScript.",
    priority: "Alta",
    category: "Trabajo",
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Actualizar GitHub",
    description: "Subir TaskFlow.",
    priority: "Media",
    category: "Trabajo",
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Hacer ejercicio",
    description: "30 minutos.",
    priority: "Baja",
    category: "Personal",
    completed: false,
    createdAt: new Date().toISOString(),
  },
];