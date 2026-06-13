export default function AdminSummary({ resumen, usuariosMap }) {
  if (!resumen) return null;

  const { porEstado = {}, vencidas = 0, porResponsable = {}, criticas = 0, total = 0 } = resumen;

  return (
    <div className="summary-grid">
      <div className="summary-card card">
        <h3>Total de tareas</h3>
        <p className="summary-number">{total}</p>
      </div>
      <div className="summary-card card">
        <h3>Tareas vencidas</h3>
        <p className="summary-number text-danger">{vencidas}</p>
      </div>
      <div className="summary-card card">
        <h3>Tareas críticas activas</h3>
        <p className="summary-number text-warning">{criticas}</p>
      </div>

      <div className="summary-card card span-2">
        <h3>Tareas por estado</h3>
        <ul className="summary-list">
          {Object.entries(porEstado).map(([estado, count]) => (
            <li key={estado}>
              <span className={`badge badge-estado-${estado}`}>{estado}</span>
              <strong>{count}</strong>
            </li>
          ))}
        </ul>
      </div>

      <div className="summary-card card span-2">
        <h3>Carga por responsable</h3>
        <ul className="summary-list">
          {Object.entries(porResponsable).map(([userId, count]) => (
            <li key={userId}>
              <span>{usuariosMap[userId]?.nombre || userId}</span>
              <strong>{count}</strong>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
