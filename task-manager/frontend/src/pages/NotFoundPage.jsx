import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>La página que buscás no existe.</p>
      <Link to="/tareas" className="btn btn-primary">
        Ir al listado de tareas
      </Link>
    </div>
  );
}
