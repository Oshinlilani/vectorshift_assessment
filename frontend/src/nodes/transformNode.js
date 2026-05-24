// transformNode.js - Transforms data with a JS expression
import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  const [expression, setExpression] = useState(data?.expression || 'x => x');

  return (
    <BaseNode
      id={id}
      title="Transform"
      inputs={[{ id: 'input', label: 'Input' }]}
      outputs={[{ id: 'output', label: 'Output' }]}
    >
      <label className="node-label">
        Expression:
        <input
          className="node-input"
          type="text"
          placeholder="x => x.toUpperCase()"
          value={expression}
          onChange={e => setExpression(e.target.value)}
        />
      </label>
    </BaseNode>
  );
};
