import { useState } from 'react';
import { benchmarkResults } from '../data/mockData';
import { Card, Button, Badge } from '../components/ui';
import { FlaskConical, Play, Loader2, CheckCircle2, Trophy } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  ResponsiveContainer, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, Legend,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div className="bg-surface-800 border border-surface-700 rounded-lg px-3 py-2 text-xs">
      <p className="text-surface-400 mb-1">{label}</p>
      {payload.map((p, i) => <p key={i} style={{ color: p.color }}>{p.name}: <strong>{p.value}%</strong></p>)}
    </div>
  );
  return null;
};

export default function Benchmark() {
  const [running, setRunning] = useState(false);
  const [ran, setRan] = useState(false);
  const [dataset, setDataset] = useState('BigCloneBench');
  const [progress, setProgress] = useState(0);

  const handleRun = async () => {
    setRunning(true); setProgress(0);
    for (let i = 0; i <= 100; i += 5) {
      await new Promise(r => setTimeout(r, 80));
      setProgress(i);
    }
    setRunning(false); setRan(true);
  };

  const radarData = benchmarkResults.map(r => ({
    tool: r.tool.split(' ')[0],
    Precision: r.precision,
    Recall: r.recall,
    'F1-Score': r.f1,
  }));

  return (
    <div className="max-w-5xl space-y-5 animate-[fadeIn_0.4s_ease_forwards]">
      {/* Config panel */}
      <Card className="p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-accent-violet/15">
            <FlaskConical size={16} className="text-accent-violet" />
          </div>
          <div>
            <p className="font-display font-600 text-sm text-white">Benchmark Runner</p>
            <p className="text-xs text-surface-500">Evaluate against established baseline tools on standard datasets</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-5">
          <div>
            <label className="block text-xs text-surface-400 mb-1.5">Dataset</label>
            <select
              value={dataset}
              onChange={e => setDataset(e.target.value)}
              className="w-full bg-surface-800 border border-surface-700 rounded-lg px-3 py-2 text-sm text-surface-300 focus:outline-none focus:border-brand-500/60"
            >
              <option>BigCloneBench</option>
              <option>IBFET-100</option>
              <option>OJClone</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-surface-400 mb-1.5">Clone Types</label>
            <select className="w-full bg-surface-800 border border-surface-700 rounded-lg px-3 py-2 text-sm text-surface-300 focus:outline-none">
              <option>Type-4 (Semantic)</option>
              <option>All Types</option>
              <option>Type-3 + Type-4</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-surface-400 mb-1.5">Baselines</label>
            <select className="w-full bg-surface-800 border border-surface-700 rounded-lg px-3 py-2 text-sm text-surface-300 focus:outline-none">
              <option>SourcererCC + Deckard + NiCad</option>
              <option>SourcererCC only</option>
              <option>All available</option>
            </select>
          </div>
        </div>

        {running && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs text-surface-400 mb-1.5">
              <span className="flex items-center gap-2"><Loader2 size={12} className="animate-spin text-accent-violet" /> Running benchmark…</span>
              <span className="font-mono text-accent-violet">{progress}%</span>
            </div>
            <div className="h-2 bg-surface-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-accent-violet to-brand-500 rounded-full transition-all duration-100"
                style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        <div className="flex items-center gap-3">
          <Button variant="primary" size="md" icon={running ? Loader2 : Play}
            disabled={running} onClick={handleRun}>
            {running ? 'Running…' : ran ? 'Re-run Benchmark' : 'Run Benchmark'}
          </Button>
          {ran && (
            <span className="flex items-center gap-1.5 text-sm text-brand-400">
              <CheckCircle2 size={14} /> Completed · {dataset}
            </span>
          )}
        </div>
      </Card>

      {/* Results (always shown as mock) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Bar comparison */}
        <Card className="p-4">
          <p className="font-display font-600 text-sm text-white mb-1">F1-Score Comparison</p>
          <p className="text-xs text-surface-500 mb-4">vs. baseline tools on {dataset}</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={benchmarkResults} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="tool" tick={{ fontSize: 9, fill: '#64748b' }} axisLine={false} tickLine={false}
                tickFormatter={v => v.split(' ')[0]} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="f1" name="F1-Score" radius={[4, 4, 0, 0]}>
                {benchmarkResults.map((entry, i) => (
                  <rect key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Precision vs Recall */}
        <Card className="p-4">
          <p className="font-display font-600 text-sm text-white mb-1">Precision vs Recall</p>
          <p className="text-xs text-surface-500 mb-4">Trade-off per tool</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={benchmarkResults} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="tool" tick={{ fontSize: 9, fill: '#64748b' }} axisLine={false} tickLine={false}
                tickFormatter={v => v.split(' ')[0]} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend iconSize={8} formatter={v => <span style={{ color: '#94a3b8', fontSize: 11 }}>{v}</span>} />
              <Bar dataKey="precision" name="Precision" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="recall"    name="Recall"    fill="#06b6d4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Results table */}
      <Card>
        <div className="flex items-center justify-between px-5 py-4 border-b border-surface-800">
          <p className="font-display font-600 text-sm text-white">Side-by-Side Results</p>
          <Badge variant="success"><Trophy size={10} /> LLM approach leads on all metrics</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-surface-800">
                {['Tool', 'Precision', 'Recall', 'F1-Score', 'vs. Baseline'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs text-surface-500 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-800">
              {benchmarkResults.map((r, i) => {
                const baseline = benchmarkResults.find(x => x.tool !== r.tool)?.f1 ?? 0;
                const delta = i === 0 ? null : (r.f1 - benchmarkResults[0].f1).toFixed(1);
                return (
                  <tr key={r.tool} className={`hover:bg-surface-800/20 transition-colors ${i === 0 ? 'bg-brand-500/05' : ''}`}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: r.color }} />
                        <span className={`font-medium ${i === 0 ? 'text-brand-400' : 'text-surface-300'}`}>{r.tool}</span>
                        {i === 0 && <Badge variant="success">Best</Badge>}
                      </div>
                    </td>
                    <td className="px-5 py-3 font-mono text-surface-300">{r.precision}%</td>
                    <td className="px-5 py-3 font-mono text-surface-300">{r.recall}%</td>
                    <td className="px-5 py-3 font-mono font-semibold" style={{ color: r.color }}>{r.f1}%</td>
                    <td className="px-5 py-3 font-mono text-xs">
                      {delta !== null && (
                        <span className="text-accent-rose">{delta}%</span>
                      )}
                      {i === 0 && <span className="text-brand-400">—</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
