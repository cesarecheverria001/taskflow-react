export type Priority = "Alta" | "Media" | "Baja";

export type Category = "Trabajo" | "Personal" | "Estudio";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  category: Category;
  completed: boolean;
  createdAt: string;
}