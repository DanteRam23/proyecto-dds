import { formatDateTime } from '../utils/constants.js';

export default function TaskHistory({ historial, usuariosMap }) {
  if (!historial.length) {
    return <div className="empty-state">Sin registros de historial.</div>;
  }

  return (
    <div className="history-list">
      {historial.map((h) => (
        <div key={h.id} className="history-item">
          <div className="history-header">
            <strong>{h.accion}</strong>
            <span className="text-muted">{formatDateTime(h.fechaHora)}</span>
          </div>
          <p className="text-muted">
            Por: {usuariosMap[h.usuarioId]?.nombre || h.usuarioId}
          </p>
          {(h.valorAnterior || h.valorNuevo) && (
            <div className="history-values">
              {h.valorAnterior != null && (
                <span>Anterior: {typeof h.valorAnterior === 'object' ? JSON.stringify(h.valorAnterior) : String(h.valorAnterior)}</span>
              )}
              {h.valorNuevo != null && (
                <span>Nuevo: {typeof h.valorNuevo === 'object' ? JSON.stringify(h.valorNuevo) : String(h.valorNuevo)}</span>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
