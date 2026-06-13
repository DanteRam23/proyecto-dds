import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { tareasService } from '../api/tareasService.js';
import { proyectosService } from '../api/proyectosService.js';
import { usersService } from '../api/usersService.js';
import { useAuth } from '../context/AuthContext.jsx';
import { isAdmin } from '../utils/constants.js';
import { getApiErrorMessage } from '../utils/apiError.js';
import TaskForm from '../components/TaskForm.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import Alert from '../components/Alert.jsx';

export default function TaskFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { user } = useAuth();
  const admin = isAdmin(user?.rol);

  const [initialData, setInitialData] = useState(null);
  const [proyectos, setProyectos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const proyRes = await proyectosService.getAll();
        setProyectos(proyRes.data);

        if (isEdit) {
          const { data: tarea } = await tareasService.getById(id);
          setInitialData(tarea);

          if (admin) {
            const usersRes = await usersService.getAll();
            setUsuarios(usersRes.data);
          } else {
            setUsuarios([user]);
          }
        } else {
          const usersRes = await usersService.getAll();
          setUsuarios(usersRes.data);
        }
      } catch (err) {
        setError(getApiErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, isEdit, admin, user]);

  const handleSubmit = async (form) => {
    setSubmitting(true);
    setError('');
    setSuccess('');
    try {
      const payload = admin
        ? form
        : {
            titulo: form.titulo,
            descripcion: form.descripcion,
            fechaLimite: form.fechaLimite,
          };

      if (isEdit) {
        await tareasService.update(id, payload);
        setSuccess('Tarea actualizada correctamente');
        setTimeout(() => navigate(`/tareas/${id}`), 800);
      } else {
        const { data } = await tareasService.create(form);
        setSuccess('Tarea creada correctamente');
        setTimeout(() => navigate(`/tareas/${data.id}`), 800);
      }
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner text="Cargando formulario..." />;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <Link to={isEdit ? `/tareas/${id}` : '/tareas'} className="back-link">← Volver</Link>
          <h1>{isEdit ? 'Editar tarea' : 'Nueva tarea'}</h1>
        </div>
      </div>

      {success && <Alert type="success" message={success} />}
      <TaskForm
        initialData={initialData}
        proyectos={proyectos}
        usuarios={usuarios}
        onSubmit={handleSubmit}
        loading={submitting}
        error={error}
        isEdit={isEdit}
        admin={admin}
      />
    </div>
  );
}
