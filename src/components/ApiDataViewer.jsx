import useApiData from '../hooks/useApiData';
import './ApiDataViewer.css';

export default function ApiDataViewer({ endpoint }) {
  const { data, loading, error } = useApiData(endpoint);

  if (loading) {
    return <div className="api-card">Loading data...</div>;
  }

  if (error) {
    return <div className="api-card api-error">{error}</div>;
  }

  return (
    <div className="api-card">
      <h3 className="api-title">API Data</h3>
      <pre className="api-pre">{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}