// filterNode.js - Filters data based on a condition
import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '');

  return (
    <BaseNode
      id={id}
      title="Filter"
      inputs={[{ id: 'data', label: 'Data' }]}
      outputs={[{ id: 'pass', label: 'Pass' }, { id: 'fail', label: 'Fail' }]}
    >
      <label className="node-label">
        Condition:
        <input
          className="node-input"
          type="text"
          placeholder="e.g. value > 10"
          value={condition}
          onChange={e => setCondition(e.target.value)}
        />
      </label>
    </BaseNode>
  );
};
