// submit.js
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({ nodes: state.nodes, edges: state.edges });

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);

  const handleSubmit = async () => {
    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) throw new Error(`Server error: ${response.status}`);

      const { num_nodes, num_edges, is_dag } = await response.json();
      alert(
        `Pipeline Analysis\n\n` +
        `Nodes: ${num_nodes}\n` +
        `Edges: ${num_edges}\n` +
        `Is a valid DAG: ${is_dag ? 'Yes ✓' : 'No ✗'}`
      );
    } catch (err) {
      alert(`Failed to submit pipeline: ${err.message}`);
    }
  };

  return (
    <div className="submit-bar">
      <button className="submit-btn" onClick={handleSubmit}>
        Submit Pipeline
      </button>
    </div>
  );
};
