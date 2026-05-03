import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card, StatusDot, Button, Badge } from '../components/ui';
import {
  Plus, Trash2, Eye, Search, Filter,
  FolderOpen, FileCode2, Clock, GitCompare, MoreVertical
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const langColors = {
  Python:       'text-accent-amber',
  Java:         'text-accent-violet',
  'Python/Java': 'text-brand-400',
};

export default function Projects() {
  const { projects, deleteProject, setActiveProject } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = projects.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || p.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="space-y-5 animate-[fadeIn_0.4s_ease_forwards]">
      {/* Toolbar */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex-1 relative min-w-48">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500 pointer-events-none" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="w-full pl-9 pr-4 py-2 bg-surface-800/60 border border-surface-700 rounded-lg text-sm text-surface-300 placeholder-surface-600 focus:outline-none focus:border-brand-500/60"
          />
        </div>

        <div className="flex gap-1 bg-surface-900 border border-surface-800 rounded-lg p-0.5">
          {['all', 'completed', 'processing', 'failed'].map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-all ${
                filter === s ? 'bg-brand-500/15 text-brand-400' : 'text-surface-500 hover:text-surface-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <Button variant="primary" size="sm" icon={Plus} onClick={() => navigate('/upload')}>
          New Project
        </Button>
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Total', value: projects.length, color: 'text-surface-300' },
          { label: 'Completed', value: projects.filter(p => p.status === 'completed').length, color: 'text-brand-400' },
          { label: 'Processing', value: projects.filter(p => p.status === 'processing').length, color: 'text-accent-cyan' },
          { label: 'Failed', value: projects.filter(p => p.status === 'failed').length, color: 'text-accent-rose' },
        ].map(s => (
          <Card key={s.label} className="px-4 py-3 flex items-center justify-between">
            <span className="text-xs text-surface-500">{s.label}</span>
            <span className={`font-display text-xl font-700 ${s.color}`}>{s.value}</span>
          </Card>
        ))}
      </div>

      {/* Project cards */}
      {filtered.length === 0 ? (
        <Card className="p-12 flex flex-col items-center gap-3 text-center">
          <FolderOpen size={32} className="text-surface-700" />
          <p className="text-surface-400 text-sm">No projects found</p>
          <Button variant="primary" size="sm" onClick={() => navigate('/upload')}>Upload Code</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map(project => (
            <Card key={project.id} className="p-4 card-hover group">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="min-w-0">
                  <p className="font-medium text-surface-100 truncate">{project.name}</p>
                  <p className="text-xs text-surface-500 mt-0.5">
                    {new Date(project.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
                <StatusDot status={project.status} />
              </div>

              {/* Meta */}
              <div className="flex flex-wrap gap-3 mb-3">
                <span className={`flex items-center gap-1 text-xs ${langColors[project.language] ?? 'text-surface-400'}`}>
                  <FileCode2 size={11} /> {project.language}
                </span>
                <span className="flex items-center gap-1 text-xs text-surface-500">
                  <FolderOpen size={11} /> {project.files} files
                </span>
                <span className="flex items-center gap-1 text-xs text-surface-500">
                  {project.lines.toLocaleString()} LOC
                </span>
                {project.duration && (
                  <span className="flex items-center gap-1 text-xs text-surface-500">
                    <Clock size={11} /> {project.duration}
                  </span>
                )}
              </div>

              {/* Progress or results */}
              {project.status === 'processing' && (
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-surface-500 mb-1">
                    <span>Embedding generation…</span>
                    <span className="text-accent-cyan font-mono">{project.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-surface-800 rounded-full overflow-hidden">
                    <div className="h-full bg-accent-cyan rounded-full transition-all duration-500" style={{ width: `${project.progress}%` }} />
                  </div>
                </div>
              )}

              {project.status === 'completed' && (
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {[
                    { label: 'Clones', value: project.clones, color: 'text-brand-400' },
                    { label: 'Precision', value: `${project.precision}%`, color: 'text-accent-cyan' },
                    { label: 'F1', value: `${project.f1}%`, color: 'text-accent-violet' },
                  ].map(m => (
                    <div key={m.label} className="bg-surface-800/50 rounded-lg px-2.5 py-2 text-center">
                      <p className={`font-mono font-600 text-sm ${m.color}`}>{m.value}</p>
                      <p className="text-[10px] text-surface-600 mt-0.5">{m.label}</p>
                    </div>
                  ))}
                </div>
              )}

              {project.status === 'failed' && (
                <div className="bg-accent-rose/10 border border-accent-rose/20 rounded-lg px-3 py-2 mb-3">
                  <p className="text-xs text-accent-rose">{project.errorMsg}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center gap-2 pt-1">
                {project.status === 'completed' && (
                  <Button variant="secondary" size="sm" icon={GitCompare}
                    onClick={() => { setActiveProject(project); navigate('/compare'); }}>
                    View Clones
                  </Button>
                )}
                <Button variant="ghost" size="sm" icon={Eye}
                  onClick={() => { setActiveProject(project); navigate('/analytics'); }}>
                  Analytics
                </Button>
                <div className="flex-1" />
                {confirmDelete === project.id ? (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-surface-500">Confirm?</span>
                    <Button variant="danger" size="sm" onClick={() => { deleteProject(project.id); setConfirmDelete(null); }}>Delete</Button>
                    <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(null)}>Cancel</Button>
                  </div>
                ) : (
                  <Button variant="ghost" size="sm" icon={Trash2}
                    onClick={() => setConfirmDelete(project.id)}
                    className="opacity-0 group-hover:opacity-100 text-surface-600 hover:text-accent-rose" />
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
