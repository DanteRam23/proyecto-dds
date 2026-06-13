import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import TasksPage from './pages/TasksPage.jsx';
import TaskDetailPage from './pages/TaskDetailPage.jsx';
import TaskFormPage from './pages/TaskFormPage.jsx';
import AdminSummaryPage from './pages/AdminSummaryPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function PublicOnlyRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/tareas" replace />;
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <LoginPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicOnlyRoute>
            <RegisterPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/tareas" replace />} />
        <Route path="tareas" element={<TasksPage />} />
        <Route
          path="tareas/nueva"
          element={
            <ProtectedRoute adminOnly>
              <TaskFormPage />
            </ProtectedRoute>
          }
        />
        <Route path="tareas/:id/editar" element={<TaskFormPage />} />
        <Route path="tareas/:id" element={<TaskDetailPage />} />
        <Route
          path="resumen"
          element={
            <ProtectedRoute adminOnly>
              <AdminSummaryPage />
            </ProtectedRoute>
          }
        />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
