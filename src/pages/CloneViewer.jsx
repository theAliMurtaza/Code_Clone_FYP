import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mockClonePairs } from '../data/mockData';
import { Card, SimilarityBar, Badge, Button } from '../components/ui';
import { GitCompare, ChevronLeft, ChevronRight, ExternalLink, Download, Filter } from 'lucide-react';

function DiffLine({ lineA, lineB, index }) {
  const isDiff = lineA !== lineB;
  return (
    <div className="grid grid-cols-2 gap-0 text-xs font-mono">
      <div className={`px-3 py-0.5 ${isDiff ? 'diff-add' : 'diff-neutral pl-4'} text-surface-300 leading-5`}>
        <span className="text-surface-700 mr-3 select-none">{index + 1}</span>
        {lineA ?? ''}
      </div>
      <div className={`px-3 py-0.5 ${isDiff ? 'diff-add' : 'diff-neutral pl-4'} text-surface-300 leading-5 border-l border-surface-800`}>
        <span className="text-surface-700 mr-3 select-none">{index + 1}</span>
        {lineB ?? ''}
      </div>
    </div>
  );
}

export default function CloneViewer() {
  const { activeProject } = useApp();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [filterScore, setFilterScore] = useState(0.70);

  const pairs = mockClonePairs.filter(p => p.score >= filterScore);
  const current = pairs[selectedIdx];

  if (!current) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <GitCompare size={40} className="text-surface-700" />
        <p className="text-surface-400">No clone pairs match the current threshold.</p>
        <Button variant="secondary" size="sm" onClick={() => setFilterScore(0.70)}>Reset Filter</Button>
      </div>
    );
  }

  const linesA = current.codeA.split('\n');
  const linesB = current.codeB.split('\n');
  const maxLen = Math.max(linesA.length, linesB.length);

  return (
    <div className="space-y-4 animate-[fadeIn_0.4s_ease_forwards]">
      {/* Header controls */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 bg-surface-900 border border-surface-800 rounded-lg px-3 py-2">
          <Filter size={13} className="text-surface-500" />
          <span className="text-xs text-surface-400">Min Score:</span>
          <input
            type="range" min="0.70" max="0.99" step="0.01"
            value={filterScore}
            onChange={e => { setFilterScore(parseFloat(e.target.value)); setSelectedIdx(0); }}
            className="w-24 accent-brand-500"
          />
          <span className="text-xs font-mono text-brand-400 w-8">{filterScore.toFixed(2)}</span>
        </div>

        <div className="flex-1" />

        <span className="text-xs text-surface-500">{pairs.length} clone pairs</span>

        <div className="flex items-center gap-1">
          <Button variant="secondary" size="sm" icon={ChevronLeft}
            disabled={selectedIdx === 0}
            onClick={() => setSelectedIdx(i => i - 1)} />
          <span className="px-3 text-sm text-surface-400 font-mono">{selectedIdx + 1} / {pairs.length}</span>
          <Button variant="secondary" size="sm" icon={ChevronRight}
            disabled={selectedIdx === pairs.length - 1}
            onClick={() => setSelectedIdx(i => i + 1)} />
        </div>

        <Button variant="secondary" size="sm" icon={Download}>Export CSV</Button>
      </div>

      {/* Clone pair list */}
      <div className="grid grid-cols-4 gap-3">
        {pairs.map((p, i) => (
          <button
            key={p.id}
            onClick={() => setSelectedIdx(i)}
            className={`rounded-xl p-3 text-left border transition-all duration-150 ${
              i === selectedIdx
                ? 'border-brand-500/50 bg-brand-500/08'
                : 'border-surface-800 bg-surface-900/50 hover:border-surface-600'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <Badge variant="violet">{p.type}</Badge>
              <span className="text-xs font-mono font-semibold text-brand-400">{Math.round(p.score * 100)}%</span>
            </div>
            <p className="text-xs text-surface-400 truncate font-mono">{p.fileA.name}</p>
            <p className="text-xs text-surface-600">↕</p>
            <p className="text-xs text-surface-400 truncate font-mono">{p.fileB.name}</p>
          </button>
        ))}
      </div>

      {/* Similarity score banner */}
      <div className="gradient-border rounded-xl px-5 py-4 flex items-center gap-6">
        <div className="text-center">
          <p className="font-display text-3xl font-800 text-brand-400">{Math.round(current.score * 100)}%</p>
          <p className="text-xs text-surface-500 mt-0.5">Similarity</p>
        </div>
        <div className="flex-1">
          <SimilarityBar value={current.score} />
          <p className="text-xs text-surface-500 mt-1.5">
            Type-4 Semantic Clone · {current.languages.join(' → ')}
          </p>
        </div>
        <div className="text-right">
          <Badge variant="violet">{current.type}</Badge>
        </div>
      </div>

      {/* Side-by-side diff */}
      <Card className="overflow-hidden">
        {/* File headers */}
        <div className="grid grid-cols-2 divide-x divide-surface-800 border-b border-surface-800">
          {[{ f: current.fileA, code: current.codeA }, { f: current.fileB, code: current.codeB }].map((item, i) => (
            <div key={i} className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="font-mono text-sm text-surface-200">{item.f.name}</p>
                <p className="text-xs text-surface-500">Lines {item.f.lines}</p>
              </div>
              <button className="text-surface-500 hover:text-surface-300 transition-colors">
                <ExternalLink size={13} />
              </button>
            </div>
          ))}
        </div>

        {/* Code diff */}
        <div className="max-h-[460px] overflow-y-auto divide-y divide-surface-800/40">
          {Array.from({ length: maxLen }, (_, i) => (
            <DiffLine key={i} index={i} lineA={linesA[i]} lineB={linesB[i]} />
          ))}
        </div>
      </Card>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs text-surface-500">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-brand-500/20 border-l-2 border-brand-500" /> Semantically equivalent (different syntax)</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-surface-800" /> Unchanged</span>
      </div>
    </div>
  );
}
