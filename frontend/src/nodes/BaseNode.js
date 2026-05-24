// BaseNode.js - Abstraction for all node types

import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, title, inputs = [], outputs = [], children, style = {} }) => {
  return (
    <div className="base-node" style={style}>
      <div className="node-header">
        <span className="node-title">{title}</span>
      </div>
      <div className="node-body">
        {children}
      </div>

      {inputs.map((input, i) => (
        <Handle
          key={`in-${input.id}`}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          style={{ top: inputs.length === 1 ? '50%' : `${((i + 1) / (inputs.length + 1)) * 100}%` }}
          title={input.label || input.id}
        />
      ))}

      {outputs.map((output, i) => (
        <Handle
          key={`out-${output.id}`}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          style={{ top: outputs.length === 1 ? '50%' : `${((i + 1) / (outputs.length + 1)) * 100}%` }}
          title={output.label || output.id}
        />
      ))}
    </div>
  );
};
