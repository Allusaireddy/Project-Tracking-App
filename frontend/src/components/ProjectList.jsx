import React from 'react';
import { Folder, Trash2 } from 'lucide-react';

export default function ProjectList({ projects, selectedProject, onSelect, onDelete }) {
  if (!projects || projects.length === 0) {
    return <div className="text-sm text-gray">No projects yet. Create one!</div>;
  }

  return (
    <div className="flex flex-col gap-2" style={{ overflowY: 'auto' }}>
      {projects.map(proj => (
        <div 
          key={proj.id}
          className={`project-item ${selectedProject?.id === proj.id ? 'active' : ''}`}
          style={{
            padding: '12px',
            borderRadius: '8px',
            cursor: 'pointer',
            background: selectedProject?.id === proj.id ? 'rgba(88, 166, 255, 0.15)' : 'rgba(0,0,0,0.2)',
            border: `1px solid ${selectedProject?.id === proj.id ? 'var(--accent-color)' : 'transparent'}`,
            transition: 'all 0.2s ease'
          }}
        >
          <div className="font-semibold flex items-center justify-between gap-2 text-sm" onClick={() => onSelect(proj)}>
            <div className="flex items-center gap-2">
              <Folder size={16} color={selectedProject?.id === proj.id ? 'var(--accent-color)' : 'var(--text-secondary)'} />
              <span style={{ maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{proj.title}</span>
            </div>
            <button className="secondary" style={{ padding: '4px', border: 'none', background: 'transparent' }} onClick={(e) => { e.stopPropagation(); onDelete(proj.id); }}>
              <Trash2 size={16} color="#8b949e" />
            </button>
          </div>
          {proj.description && (
             <div className="text-xs text-gray mt-2" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} onClick={() => onSelect(proj)}>
               {proj.description}
             </div>
          )}
        </div>
      ))}
    </div>
  );
}
