import { useAuth } from '../context/AuthContext.jsx';
import { isAdmin } from '../utils/constants.js';

export default function TaskActions({ tarea, onAction, loading, error }) {
  const { user } = useAuth();
  const admin = isAdmin(user?.rol);
  const isResponsable = tarea.responsableId === user?.id;
  const isFinal = ['finalizada', 'cancelada'].includes(tarea.estado);

  if (isFinal) {
    return <p className="text-muted">Esta tarea no admite más acciones de estado.</p>;
  }

  const canIniciar = tarea.estado === 'pendiente' && (admin || isResponsable);
  const canBloquear = tarea.estado === 'en_progreso' && (admin || isResponsable);
  const canReanudar = tarea.estado === 'bloqueada' && (admin || isResponsable);
  const canFinalizar = tarea.estado === 'en_progreso' && admin;
  const canCancelar = admin;

  const hasActions = canIniciar || canBloquear || canReanudar || canFinalizar || canCancelar;

  if (!hasActions) {
    return <p className="text-muted">No hay acciones disponibles para tu rol en este estado.</p>;
  }

  return (
    <div className="task-actions card">
      <h3>Acciones</h3>
      {error && <p className="form-error">{error}</p>}
      <div className="actions-row">
        {canIniciar && (
          <button type="button" className="btn btn-primary" disabled={loading} onClick={() => onAction('iniciar')}>
            Iniciar
          </button>
        )}
        {canBloquear && (
          <button type="button" className="btn btn-warning" disabled={loading} onClick={() => onAction('bloquear')}>
            Bloquear
          </button>
        )}
        {canReanudar && (
          <button type="button" className="btn btn-primary" disabled={loading} onClick={() => onAction('iniciar')}>
            Reanudar
          </button>
        )}
        {canFinalizar && (
          <button type="button" className="btn btn-success" disabled={loading} onClick={() => onAction('finalizar')}>
            Finalizar
          </button>
        )}
        {canCancelar && (
          <button type="button" className="btn btn-danger" disabled={loading} onClick={() => onAction('cancelar')}>
            Cancelar
          </button>
        )}
      </div>
    </div>
  );
}
