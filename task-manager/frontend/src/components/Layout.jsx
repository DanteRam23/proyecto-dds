import { Link, NavLink, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { isAdmin } from '../utils/constants.js';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout">
      <header className="header">
        <div className="header-inner">
          <Link to="/tareas" className="logo">
            Task Manager DDS
          </Link>
          {user && (
            <nav className="nav">
              <NavLink to="/tareas">Tareas</NavLink>
              {isAdmin(user.rol) && (
                <>
                  <NavLink to="/tareas/nueva">Nueva tarea</NavLink>
                  <NavLink to="/resumen">Resumen</NavLink>
                </>
              )}
            </nav>
          )}
          {user && (
            <div className="user-bar">
              <span className="user-info">
                {user.nombre} <small>({user.rol})</small>
              </span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleLogout}>
                Salir
              </button>
            </div>
          )}
        </div>
      </header>
      <main className="main"><Outlet /></main>
    </div>
  );
}
