import React, { useState } from 'react';
import './ArithmeticAgentForm.css';
import { renderArithmeticResponse } from './responseRenderers';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const OPERATIONS = ['Add', 'Subtract', 'Multiply', 'Divide'];
const WORKFLOWS = ['Sequential', 'Concurrent', 'Group', 'Handoff'];

export default function ArithmeticAgentForm({ endpoint = '/agent/arithmetic', method = 'GET' }) {
  const [a, setA] = useState('1');
  const [b, setB] = useState('2');
  const [operation, setOperation] = useState('Add');
  const [workflow, setWorkflow] = useState('Sequential');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setError('');

    const payload = {
      a: Number(a),
      b: Number(b),
      operation,
      workflow,
    };

    try {
      let response;

      if (method.toUpperCase() === 'GET') {
        const query = new URLSearchParams({
          a: String(payload.a),
          b: String(payload.b),
          operation: payload.operation,
          workflow: payload.workflow,
        }).toString();

        response = await fetch(`${endpoint}?${query}`);
      } else {
        response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });
      }

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (submitError) {
      setError(submitError.message || 'Request failed');
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="arith-card">
      <h3 className="arith-title">Arithmetic Agent</h3>

      <form className="arith-form" onSubmit={handleSubmit}>
        <div className="arith-field">
          <label className="arith-label" htmlFor="arith-a">
            a (0-9)
          </label>
          <select id="arith-a" className="arith-select" value={a} onChange={(e) => setA(e.target.value)}>
            {DIGITS.map((digit) => (
              <option key={digit} value={digit}>
                {digit}
              </option>
            ))}
          </select>
        </div>

        <div className="arith-field">
          <label className="arith-label" htmlFor="arith-b">
            b (0-9)
          </label>
          <select id="arith-b" className="arith-select" value={b} onChange={(e) => setB(e.target.value)}>
            {DIGITS.map((digit) => (
              <option key={digit} value={digit}>
                {digit}
              </option>
            ))}
          </select>
        </div>

        <div className="arith-field">
          <label className="arith-label" htmlFor="arith-operation">
            operation
          </label>
          <select
            id="arith-operation"
            className="arith-select"
            value={operation}
            onChange={(e) => setOperation(e.target.value)}
          >
            {OPERATIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="arith-field">
          <label className="arith-label" htmlFor="arith-workflow">
            workflow
          </label>
          <select id="arith-workflow" className="arith-select" value={workflow} onChange={(e) => setWorkflow(e.target.value)}>
            {WORKFLOWS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <button className="arith-button" type="submit" disabled={loading}>
          {loading ? 'Calling...' : 'Call Endpoint'}
        </button>
      </form>

      {error && <div className="arith-error">{error}</div>}

      {result !== null && renderArithmeticResponse(result)}
    </div>
  );
}
