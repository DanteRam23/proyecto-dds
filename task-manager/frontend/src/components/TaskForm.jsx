import { useState, useEffect } from 'react';
import { PRIORIDADES, ESTADOS } from '../utils/constants.js';

export default function TaskForm({ initialData, proyectos, usuarios, onSubmit, loading, error, isEdit, admin = true }) {
  const [form, setForm] = useState({
    proyectoId: '',
    titulo: '',
    descripcion: '',
    responsableId: '',
    prioridad: 'media',
    fechaLimite: '',
    estado: 'pendiente',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        proyectoId: initialData.proyectoId || '',
        titulo: initialData.titulo || '',
        descripcion: initialData.descripcion || '',
        responsableId: initialData.responsableId || '',
        prioridad: initialData.prioridad || 'media',
        fechaLimite: initialData.fechaLimite?.slice(0, 10) || '',
        estado: initialData.estado || 'pendiente',
      });
    }
  }, [initialData]);

  const proyectoSeleccionado = proyectos.find((p) => p.id === form.proyectoId);
  const integrantesIds = proyectoSeleccionado?.integrantes || [];
  const responsablesDisponibles = usuarios.filter((u) => integrantesIds.includes(u.id));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'proyectoId') next.responsableId = '';
      return next;
    });
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.proyectoId) newErrors.proyectoId = 'Seleccione un proyecto';
    if (!form.titulo.trim()) newErrors.titulo = 'El título es requerido';
    if (!form.responsableId) newErrors.responsableId = 'Seleccione un responsable';
    if (!form.fechaLimite) newErrors.fechaLimite = 'La fecha límite es requerida';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  const proyectoPausado = proyectoSeleccionado?.estado === 'pausado';
  const proyectoFinalizado = proyectoSeleccionado?.estado === 'finalizado';

  return (
    <form className="form card" onSubmit={handleSubmit}>
      {error && <p className="form-error">{error}</p>}

      {!isEdit && proyectoPausado && (
        <Alert type="warning" message="El proyecto seleccionado está pausado. No se pueden crear tareas nuevas." />
      )}
      {!isEdit && proyectoFinalizado && (
        <Alert type="warning" message="El proyecto seleccionado está finalizado. No se pueden crear tareas nuevas." />
      )}

      <label>
        Proyecto *
        <select name="proyectoId" value={form.proyectoId} onChange={handleChange} disabled={isEdit}>
          <option value="">Seleccionar...</option>
          {proyectos.map((p) => (
            <option key={p.id} value={p.id}>
              {p.codigo} - {p.nombre} ({p.estado})
            </option>
          ))}
        </select>
        {errors.proyectoId && <span className="field-error">{errors.proyectoId}</span>}
      </label>

      <label>
        Título *
        <input name="titulo" value={form.titulo} onChange={handleChange} maxLength={200} />
        {errors.titulo && <span className="field-error">{errors.titulo}</span>}
      </label>

      <label>
        Descripción
        <textarea name="descripcion" value={form.descripcion} onChange={handleChange} rows={4} />
      </label>

      <label>
        Responsable *
        <select
          name="responsableId"
          value={form.responsableId}
          onChange={handleChange}
          disabled={!form.proyectoId || (isEdit && !admin)}
        >
          <option value="">Seleccionar...</option>
          {responsablesDisponibles.map((u) => (
            <option key={u.id} value={u.id}>
              {u.nombre}
            </option>
          ))}
        </select>
        {errors.responsableId && <span className="field-error">{errors.responsableId}</span>}
      </label>

      <label>
        Prioridad
        <select name="prioridad" value={form.prioridad} onChange={handleChange} disabled={isEdit && !admin}>
          {PRIORIDADES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>

      {isEdit && (
        <label>
          Estado
          <select name="estado" value={form.estado} onChange={handleChange} disabled={!admin}>
            {ESTADOS.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </label>
      )}

      <label>
        Fecha límite *
        <input type="date" name="fechaLimite" value={form.fechaLimite} onChange={handleChange} />
        {errors.fechaLimite && <span className="field-error">{errors.fechaLimite}</span>}
      </label>

      <div className="form-actions">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading || (!isEdit && (proyectoPausado || proyectoFinalizado))}
        >
          {loading ? 'Guardando...' : isEdit ? 'Actualizar tarea' : 'Crear tarea'}
        </button>
      </div>
    </form>
  );
}

function Alert({ type, message }) {
  return <div className={`alert alert-${type}`}>{message}</div>;
}
