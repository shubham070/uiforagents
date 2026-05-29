import React from 'react';
import useApiData from '../hooks/useApiData';
import './ApiDataViewer.css';
import { renderWeatherData } from './responseRenderers';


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
      {renderWeatherData(data)}
    </div>
  );
}