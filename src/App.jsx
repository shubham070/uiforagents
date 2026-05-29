import React from 'react';
import { ApiDataViewer } from './components';

export default function App() {
  return (
    <div style={{ padding: 24, fontFamily: 'system-ui, sans-serif' }}>
      <h1>API Data Viewer Demo</h1>
      <ApiDataViewer endpoint="https://jsonplaceholder.typicode.com/todos/1" />
    </div>
  );
}
