interface HeaderProps {
  totalTasks: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function Header({
  totalTasks,
  darkMode,
  onToggleDarkMode,
}: HeaderProps) {
  return (
    <header className="header">
      <div className="header-content">
        <div>
          <h1>🚀 TaskFlow</h1>
          <p>Professional Task Management</p>
        </div>
      </div>

      <button
        className="theme-toggle"
        onClick={onToggleDarkMode}
        aria-label="Cambiar tema"
      >
        {darkMode ? "☀️" : "🌙"}
      </button>

      <div className="task-counter">{totalTasks} tareas registradas</div>
    </header>
  );
}
