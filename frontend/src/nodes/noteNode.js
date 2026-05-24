// noteNode.js - A sticky note / comment node (no handles)
import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data?.note || 'Add a note...');

  return (
    <BaseNode id={id} title="Note" style={{ background: '#fffde7', borderColor: '#f9a825' }}>
      <textarea
        className="node-input"
        value={note}
        onChange={e => setNote(e.target.value)}
        rows={3}
        style={{ resize: 'vertical', width: '100%' }}
      />
    </BaseNode>
  );
};
