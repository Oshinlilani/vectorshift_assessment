// apiNode.js - Makes an HTTP API call
import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const ApiNode = ({ id, data }) => {
  const [method, setMethod] = useState(data?.method || 'GET');
  const [url, setUrl] = useState(data?.url || 'https://api.example.com');

  return (
    <BaseNode
      id={id}
      title="API Call"
      inputs={[{ id: 'body', label: 'Body' }]}
      outputs={[{ id: 'response', label: 'Response' }, { id: 'status', label: 'Status' }]}
    >
      <label className="node-label">
        Method:
        <select className="node-select" value={method} onChange={e => setMethod(e.target.value)}>
          {['GET', 'POST', 'PUT', 'DELETE'].map(m => <option key={m}>{m}</option>)}
        </select>
      </label>
      <label className="node-label">
        URL:
        <input className="node-input" type="text" value={url} onChange={e => setUrl(e.target.value)} />
      </label>
    </BaseNode>
  );
};
