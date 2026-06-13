import { useEffect, useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { tareasService } from '../api/tareasService.js';
import { proyectosService } from '../api/proyectosService.js';
import { usersService } from '../api/usersService.js';
import { useAuth } from '../context/AuthContext.jsx';
import { isAdmin, formatDate, formatDateTime } from '../utils/constants.js';
import { getApiErrorMessage } from '../utils/apiError.js';
import TaskActions from '../components/TaskActions.jsx';
import TaskHistory from '../components/TaskHistory.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import Alert from '../components/Alert.jsx';

export default function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const admin = isAdmin(user?.rol);

  const [tarea, setTarea] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [proyecto, setProyecto] = useState(null);
  const [responsable, setResponsable] = useState(null);
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [success, setSuccess] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [tareaRes, histRes] = await Promise.all([
        tareasService.getById(id),
        tareasService.getHistorial(id),
      ]);
      setTarea(tareaRes.data);
      setHistorial(histRes.data);

      const proyRes = await proyectosService.getById(tareaRes.data.proyectoId);
      setProyecto(proyRes.data);

      if (admin) {
        const usersRes = await usersService.getAll();
        setUsuarios(usersRes.data);
        const resp = usersRes.data.find((u) => u.id === tareaRes.data.responsableId);
        setResponsable(resp);
      } else {
        setResponsable(user?.id === tareaRes.data.responsableId ? user : { nombre: tareaRes.data.responsableId });
        setUsuarios([user]);
      }
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const usuariosMap = useMemo(
    () => Object.fromEntries(usuarios.map((u) => [u.id, u])),
    [usuarios],
  );

  const handleAction = async (action) => {
    setActionLoading(true);
    setActionError('');
    setSuccess('');
    try {
      const serviceMap = {
        iniciar: tareasService.iniciar,
        bloquear: tareasService.bloquear,
        cancelar: tareasService.cancelar,
        finalizar: tareasService.finalizar,
      };
      await serviceMap[action](id);
      setSuccess('Acción realizada correctamente');
      await loadData();
    } catch (err) {
      setActionError(getApiErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <LoadingSpinner text="Cargando detalle..." />;
  if (error && !tarea) {
    return (
      <div className="page">
        <Alert message={error} />
        <Link to="/tareas" className="btn btn-secondary">Volver al listado</Link>
      </div>
    );
  }

  const canEdit = admin || (tarea.responsableId === user?.id && !['finalizada', 'cancelada'].includes(tarea.estado));

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <Link to="/tareas" className="back-link">← Volver</Link>
          <h1>{tarea.titulo}</h1>
        </div>
        {canEdit && (
          <button type="button" className="btn btn-primary" onClick={() => navigate(`/tareas/${id}/editar`)}>
            Editar
          </button>
        )}
      </div>

      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}
      {error && <Alert message={error} onClose={() => setError('')} />}

      <div className="detail-grid">
        <div className="card detail-card">
          <h3>Información</h3>
          <dl className="detail-list">
            <dt>Proyecto</dt>
            <dd>{proyecto ? `${proyecto.codigo} - ${proyecto.nombre}` : tarea.proyectoId}</dd>
            <dt>Descripción</dt>
            <dd>{tarea.descripcion || '-'}</dd>
            <dt>Responsable</dt>
            <dd>{responsable?.nombre || tarea.responsableId}</dd>
            <dt>Prioridad</dt>
            <dd><span className={`badge badge-prioridad-${tarea.prioridad}`}>{tarea.prioridad}</span></dd>
            <dt>Estado</dt>
            <dd><span className={`badge badge-estado-${tarea.estado}`}>{tarea.estado}</span></dd>
            <dt>Fecha límite</dt>
            <dd>{formatDate(tarea.fechaLimite)} {tarea.vencida && <span className="badge badge-danger">Vencida</span>}</dd>
            <dt>Creada</dt>
            <dd>{formatDateTime(tarea.createdAt)}</dd>
          </dl>
        </div>

        <TaskActions tarea={tarea} onAction={handleAction} loading={actionLoading} error={actionError} />
      </div>

      <div className="card">
        <h3>Historial de cambios</h3>
        <TaskHistory historial={historial} usuariosMap={usuariosMap} />
      </div>
    </div>
  );
}
