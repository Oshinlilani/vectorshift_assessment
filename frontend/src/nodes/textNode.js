// textNode.js
import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';

const VAR_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

function extractVariables(text) {
  const vars = [];
  const seen = new Set();
  let match;
  VAR_REGEX.lastIndex = 0;
  while ((match = VAR_REGEX.exec(text)) !== null) {
    if (!seen.has(match[1])) {
      seen.add(match[1]);
      vars.push(match[1]);
    }
  }
  return vars;
}

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState(() => extractVariables(data?.text || '{{input}}'));
  const textareaRef = useRef(null);
  const [size, setSize] = useState({ width: 200, height: 80 });

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    // Reset height to auto to get the correct scrollHeight
    ta.style.height = 'auto';
    ta.style.width = '180px';
    const newHeight = Math.max(60, ta.scrollHeight + 8);
    const newWidth = Math.max(200, ta.scrollWidth + 24);
    setSize({ width: newWidth, height: newHeight + 48 });
  }, [currText]);

  const handleChange = (e) => {
    const val = e.target.value;
    setCurrText(val);
    setVariables(extractVariables(val));
  };

  return (
    <div
      className="base-node"
      style={{ width: size.width, minHeight: size.height, transition: 'width 0.1s, min-height 0.1s' }}
    >
      <div className="node-header">
        <span className="node-title">Text</span>
      </div>
      <div className="node-body">
        <label className="node-label" style={{ alignItems: 'flex-start' }}>
          Text:
          <textarea
            ref={textareaRef}
            className="node-input"
            value={currText}
            onChange={handleChange}
            rows={1}
            style={{ resize: 'none', overflow: 'hidden', width: '100%' }}
          />
        </label>
      </div>

      {/* Dynamic variable handles on the left */}
      {variables.map((varName, i) => (
        <Handle
          key={varName}
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`}
          style={{ top: `${((i + 1) / (variables.length + 1)) * 100}%` }}
          title={varName}
        >
          <span className="handle-label handle-label-left">{varName}</span>
        </Handle>
      ))}

      {/* Output handle on the right */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ top: '50%' }}
      />
    </div>
  );
};
