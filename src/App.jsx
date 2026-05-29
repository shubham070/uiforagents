import React from 'react';
import { ApiDataViewer, ArithmeticAgentForm } from './components';
import Tabs from './components/Tabs';

export default function App() {
  return (
    <div style={{ padding: 24, fontFamily: 'system-ui, sans-serif', display: 'grid', gap: 16 }}>
      <h1>API Data Viewer Demo</h1>
      <Tabs
        tabs={[
          { key: 'weather', title: 'Weather', panel: <ApiDataViewer endpoint="/WeatherForecast" /> },
          { key: 'arithmetic', title: 'Arithmetic', panel: <ArithmeticAgentForm endpoint="/agent/arithmetic" method="GET" /> },
        ]}
      />
    </div>
  );
}
