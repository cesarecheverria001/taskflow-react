import type { Task } from "../types/Task";

interface DeleteConfirmModalProps {
  task: Task;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteConfirmModal({
  task,
  onConfirm,
  onCancel,
}: DeleteConfirmModalProps) {
  return (
    <div className="modal-overlay">
      <div className="modal delete-modal">

        <div className="modal-header">
          <h2>⚠️ Eliminar tarea</h2>

          <button
            type="button"
            className="close-btn"
            onClick={onCancel}
          >
            ✕
          </button>
        </div>

        <div className="delete-content">
          <p>
            ¿Seguro que deseas eliminar la tarea?
          </p>

          <strong>{task.title}</strong>

          <p className="delete-warning">
            Esta acción no se puede deshacer.
          </p>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancelar
          </button>

          <button
            type="button"
            className="delete-confirm-btn"
            onClick={onConfirm}
          >
            🗑️ Eliminar
          </button>
        </div>

      </div>
    </div>
  );
}