import { ESTADOS, PRIORIDADES } from '../utils/constants.js';

export default function TaskFilters({ filters, onChange, proyectos, usuarios }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...filters, [name]: value, page: 1 });
  };

  return (
    <div className="filters card">
      <h3>Filtros</h3>
      <div className="filters-grid">
        <label>
          Proyecto
          <select name="proyectoId" value={filters.proyectoId} onChange={handleChange}>
            <option value="">Todos</option>
            {proyectos.map((p) => (
              <option key={p.id} value={p.id}>
                {p.codigo} - {p.nombre}
              </option>
            ))}
          </select>
        </label>
        <label>
          Responsable
          <select name="responsableId" value={filters.responsableId} onChange={handleChange}>
            <option value="">Todos</option>
            {usuarios.map((u) => (
              <option key={u.id} value={u.id}>
                {u.nombre}
              </option>
            ))}
          </select>
        </label>
        <label>
          Estado
          <select name="estado" value={filters.estado} onChange={handleChange}>
            <option value="">Todos</option>
            {ESTADOS.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </label>
        <label>
          Prioridad
          <select name="prioridad" value={filters.prioridad} onChange={handleChange}>
            <option value="">Todas</option>
            {PRIORIDADES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
        <label>
          Ordenar por
          <select name="sortBy" value={filters.sortBy} onChange={handleChange}>
            <option value="createdAt">Fecha creación</option>
            <option value="fechaLimite">Fecha límite</option>
            <option value="prioridad">Prioridad</option>
            <option value="titulo">Título</option>
          </select>
        </label>
        <label>
          Orden
          <select name="order" value={filters.order} onChange={handleChange}>
            <option value="desc">Descendente</option>
            <option value="asc">Ascendente</option>
          </select>
        </label>
      </div>
    </div>
  );
}
