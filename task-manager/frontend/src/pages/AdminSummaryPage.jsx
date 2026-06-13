import { useEffect, useState, useMemo } from 'react';
import { tareasService } from '../api/tareasService.js';
import { usersService } from '../api/usersService.js';
import { getApiErrorMessage } from '../utils/apiError.js';
import AdminSummary from '../components/AdminSummary.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import Alert from '../components/Alert.jsx';

export default function AdminSummaryPage() {
  const [resumen, setResumen] = useState(null);
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [resumenRes, usersRes] = await Promise.all([
          tareasService.getResumen(),
          usersService.getAll(),
        ]);
        setResumen(resumenRes.data);
        setUsuarios(usersRes.data);
      } catch (err) {
        setError(getApiErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const usuariosMap = useMemo(
    () => Object.fromEntries(usuarios.map((u) => [u.id, u])),
    [usuarios],
  );

  if (loading) return <LoadingSpinner text="Cargando resumen..." />;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Panel de resumen</h1>
      </div>
      <Alert message={error} onClose={() => setError('')} />
      <AdminSummary resumen={resumen} usuariosMap={usuariosMap} />
    </div>
  );
}
