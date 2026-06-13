import { useEffect, useState, useMemo } from 'react';
import { tareasService } from '../api/tareasService.js';
import { proyectosService } from '../api/proyectosService.js';
import { usersService } from '../api/usersService.js';
import { useAuth } from '../context/AuthContext.jsx';
import { isAdmin } from '../utils/constants.js';
import { getApiErrorMessage } from '../utils/apiError.js';
import TaskFilters from '../components/TaskFilters.jsx';
import TaskTable from '../components/TaskTable.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import Alert from '../components/Alert.jsx';

const defaultFilters = {
  proyectoId: '',
  responsableId: '',
  estado: '',
  prioridad: '',
  sortBy: 'createdAt',
  order: 'desc',
  page: 1,
  limit: 10,
};

export default function TasksPage() {
  const { user } = useAuth();
  const admin = isAdmin(user?.rol);

  const [filters, setFilters] = useState(defaultFilters);
  const [tareas, setTareas] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [proyectos, setProyectos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadMeta = async () => {
      try {
        const [proyRes, usersRes] = await Promise.all([
          proyectosService.getAll(),
          admin ? usersService.getAll() : Promise.resolve({ data: [user] }),
        ]);
        setProyectos(proyRes.data);
        setUsuarios(usersRes.data);
      } catch (err) {
        setError(getApiErrorMessage(err));
      }
    };
    loadMeta();
  }, [admin, user]);

  useEffect(() => {
    const loadTareas = async () => {
      setLoading(true);
      setError('');
      try {
        const params = Object.fromEntries(
          Object.entries(filters).filter(([, v]) => v !== '' && v != null),
        );
        const { data } = await tareasService.getAll(params);
        setTareas(data.data);
        setPagination(data.pagination);
      } catch (err) {
        setError(getApiErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    loadTareas();
  }, [filters]);

  const proyectosMap = useMemo(
    () => Object.fromEntries(proyectos.map((p) => [p.id, p])),
    [proyectos],
  );
  const usuariosMap = useMemo(
    () => Object.fromEntries(usuarios.map((u) => [u.id, u])),
    [usuarios],
  );

  const changePage = (newPage) => setFilters((f) => ({ ...f, page: newPage }));

  return (
    <div className="page">
      <div className="page-header">
        <h1>Listado de tareas</h1>
      </div>

      <Alert message={error} onClose={() => setError('')} />

      <TaskFilters filters={filters} onChange={setFilters} proyectos={proyectos} usuarios={usuarios} />

      {loading ? (
        <LoadingSpinner text="Cargando tareas..." />
      ) : (
        <>
          <TaskTable tareas={tareas} proyectosMap={proyectosMap} usuariosMap={usuariosMap} />
          {pagination && pagination.totalPages > 1 && (
            <div className="pagination">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={filters.page <= 1}
                onClick={() => changePage(filters.page - 1)}
              >
                Anterior
              </button>
              <span>
                Página {pagination.page} de {pagination.totalPages} ({pagination.total} tareas)
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={filters.page >= pagination.totalPages}
                onClick={() => changePage(filters.page + 1)}
              >
                Siguiente
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
