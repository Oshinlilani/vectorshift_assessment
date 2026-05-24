// mergeNode.js - Merges two inputs into one output
import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="Merge"
      inputs={[{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }]}
      outputs={[{ id: 'merged', label: 'Merged' }]}
    >
      <p className="node-description">Combines two inputs into one</p>
    </BaseNode>
  );
};
