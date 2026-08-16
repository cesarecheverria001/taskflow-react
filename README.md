# 🚀 TaskFlow

TaskFlow es una aplicación web de gestión de tareas desarrollada con React y TypeScript.

El proyecto fue creado como parte de mi portafolio de desarrollo Front End, aplicando conceptos de componentes reutilizables, manejo de estado, persistencia de datos y diseño responsive.

---

## ✨ Características

- ➕ Crear tareas
- ✏️ Editar tareas
- 🗑️ Eliminar tareas con confirmación
- ✅ Marcar tareas como completadas
- 🔎 Buscar tareas
- 🏷️ Filtrar por categoría
- 📊 Estadísticas de tareas
- 📈 Porcentaje de progreso
- 💾 Persistencia mediante LocalStorage
- 🌙 Modo oscuro
- 📱 Diseño responsive
- 🧩 Componentización con React
- 🔷 Tipado estático con TypeScript

---

## 🛠️ Tecnologías utilizadas

- React
- TypeScript
- Vite
- HTML5
- CSS3
- LocalStorage
- Git
- GitHub

## 📂 Estructura del proyecto

```text
src/
├── components/
│   ├── Header.tsx
│   ├── TaskCard.tsx
│   ├── TaskForm.tsx
│   └── DeleteConfirmModal.tsx
│
├── data/
│   └── tasks.ts
│
├── types/
│   └── Task.ts
│
├── App.tsx
├── index.css
└── main.tsx
```

---

## 🧠 Conceptos aplicados

### React

El proyecto utiliza componentes funcionales y Hooks para administrar el estado de la aplicación.

Se utilizan principalmente:

- `useState`
- `useEffect`

### Manejo de estado

Las tareas son administradas mediante el estado de React:

```tsx
const [tasks, setTasks] = useState(...)
```
---

## 💾 Persistencia de datos

TaskFlow utiliza `localStorage` para conservar las tareas del usuario en el navegador.

Cuando el estado de las tareas cambia, la información se guarda automáticamente:

```tsx
useEffect(() => {
  localStorage.setItem(
    "taskflow-tasks",
    JSON.stringify(tasks)
  );
}, [tasks]);
```

Al iniciar la aplicación, TaskFlow comprueba si existen tareas almacenadas previamente y las recupera:

```tsx
const savedTasks = localStorage.getItem("taskflow-tasks");

return savedTasks
  ? JSON.parse(savedTasks)
  : initialTasks;
```

Esto permite mantener las tareas después de:

- 🔄 Recargar la página
- 🚪 Cerrar y volver a abrir el navegador
- 💻 Volver a acceder a la aplicación desde el mismo navegador

---

## 🧩 Componentización

La aplicación está organizada mediante componentes reutilizables.

Entre los principales componentes se encuentran:

- `Header` — Encabezado y contador de tareas.
- `TaskCard` — Representación individual de cada tarea.
- `TaskForm` — Creación y edición de tareas.
- `DeleteConfirmModal` — Confirmación antes de eliminar una tarea.

Esta estructura permite separar responsabilidades y facilita el mantenimiento y escalabilidad del proyecto.

---

## 🔄 Flujo de la aplicación

El flujo principal de TaskFlow puede resumirse de la siguiente manera:

```text
Usuario
   ↓
Interfaz React
   ↓
Estado de la aplicación
   ↓
Crear / Editar / Completar / Eliminar
   ↓
LocalStorage
   ↓
Persistencia de datos
```

---

## 🚀 Instalación

Clona el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Entra al directorio del proyecto:

```bash
cd react-task-manager
```

Instala las dependencias:

```bash
npm install
```

Inicia el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en:

```text
http://localhost:5173
```

---

## 🏗️ Build de producción

Para generar una versión optimizada para producción:

```bash
npm run build
```

Para visualizar localmente la versión de producción:

```bash
npm run preview
```

---

## 📱 Responsive Design

TaskFlow está diseñado para adaptarse a diferentes tamaños de pantalla.

La interfaz fue desarrollada considerando:

- 💻 Computadoras
- 📱 Smartphones
- 📟 Tablets

Los componentes y tarjetas se reorganizan mediante CSS responsive para mantener una experiencia de usuario adecuada en dispositivos móviles.

---

## 📸 Capturas de pantalla

### Dashboard

![alt text](image.png)
![alt text](image-4.png)

### Crear y editar tareas

![alt text](image-1.png)

### Modo oscuro

![alt text](image-2.png)

### Vista móvil

![alt text](image-3.png)

---

## 🎯 Objetivo del proyecto

TaskFlow fue desarrollado como un proyecto de portafolio para demostrar conocimientos prácticos en desarrollo Front End.

El proyecto busca demostrar experiencia en:

- Desarrollo de interfaces con React.
- TypeScript.
- Manejo de estado.
- Componentización.
- Persistencia de información.
- Diseño responsive.
- Experiencia de usuario.
- Organización y mantenimiento de código.

---

## 👨‍💻 Autor

**César Echeverría**

Desarrollador Web Full Stack

---

⭐ Si este proyecto resulta útil o interesante, considera darle una estrella al repositorio.

## 🌐 Demo

Puedes probar TaskFlow directamente desde el navegador:

👉 **[Ver TaskFlow en vivo](https://taskflow-react-ecru.vercel.app/)**

---
