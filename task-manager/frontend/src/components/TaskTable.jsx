import { Link } from 'react-router-dom';
import { formatDate } from '../utils/constants.js';

export default function TaskTable({ tareas, proyectosMap, usuariosMap }) {
  if (!tareas.length) {
    return <div className="empty-state">No hay tareas que coincidan con los filtros.</div>;
  }

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Título</th>
            <th>Proyecto</th>
            <th>Responsable</th>
            <th>Prioridad</th>
            <th>Estado</th>
            <th>Fecha límite</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {tareas.map((t) => (
            <tr key={t.id} className={t.vencida ? 'row-vencida' : ''}>
              <td>
                {t.titulo}
                {t.vencida && <span className="badge badge-danger">Vencida</span>}
              </td>
              <td>{proyectosMap[t.proyectoId]?.codigo || t.proyectoId}</td>
              <td>{usuariosMap[t.responsableId]?.nombre || t.responsableId}</td>
              <td>
                <span className={`badge badge-prioridad-${t.prioridad}`}>{t.prioridad}</span>
              </td>
              <td>
                <span className={`badge badge-estado-${t.estado}`}>{t.estado}</span>
              </td>
              <td>{formatDate(t.fechaLimite)}</td>
              <td>
                <Link to={`/tareas/${t.id}`} className="btn btn-link">
                  Ver
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
