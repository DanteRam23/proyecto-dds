export default function LoadingSpinner({ text = 'Cargando...' }) {
  return (
    <div className="loading">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  );
}
