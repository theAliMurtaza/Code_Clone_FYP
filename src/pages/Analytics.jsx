import { mockMetrics, benchmarkResults } from '../data/mockData';
import { Card, StatCard } from '../components/ui';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, RadarChart, Radar, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, LineChart, Line, Legend,
} from 'recharts';
import { TrendingUp, Target, Clock, Zap } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div className="bg-surface-800 border border-surface-700 rounded-lg px-3 py-2 text-xs">
      <p className="text-surface-400 mb-1">{label}</p>
      {payload.map((p, i) => <p key={i} style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>)}
    </div>
  );
  return null;
};

const radarData = [
  { metric: 'Precision', value: mockMetrics.precisionOverall },
  { metric: 'Recall',    value: mockMetrics.recallOverall },
  { metric: 'F1-Score',  value: mockMetrics.f1Overall },
  { metric: 'Speed',     value: 78 },
  { metric: 'Scalability', value: 85 },
  { metric: 'Coverage',  value: 91 },
];

const trendData = [
  { run: 'Run 1', precision: 84.2, recall: 79.1, f1: 81.5 },
  { run: 'Run 2', precision: 87.5, recall: 82.3, f1: 84.8 },
  { run: 'Run 3', precision: 89.1, recall: 84.6, f1: 86.8 },
  { run: 'Run 4', precision: 90.3, recall: 85.9, f1: 88.0 },
  { run: 'Run 5', precision: 91.2, recall: 86.6, f1: 88.8 },
];

export default function Analytics() {
  return (
    <div className="space-y-5 animate-[fadeIn_0.4s_ease_forwards]">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Target}    label="Precision"  value={`${mockMetrics.precisionOverall}%`} color="green"  trend={1.0} />
        <StatCard icon={TrendingUp} label="Recall"    value={`${mockMetrics.recallOverall}%`}   color="cyan"   trend={0.4} />
        <StatCard icon={Zap}       label="F1-Score"   value={`${mockMetrics.f1Overall}%`}       color="violet" trend={0.7} />
        <StatCard icon={Clock}     label="Total Time" value={mockMetrics.processingTime}         color="amber"  />
      </div>

      {/* Charts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Trend over runs */}
        <Card className="p-4">
          <p className="font-display font-600 text-sm text-white mb-1">Performance Over Runs</p>
          <p className="text-xs text-surface-500 mb-4">Precision, Recall & F1 trend</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="run" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis domain={[75, 96]} tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend iconSize={8} formatter={v => <span style={{ color: '#94a3b8', fontSize: 11 }}>{v}</span>} />
              <Line type="monotone" dataKey="precision" name="Precision" stroke="#22c55e" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="recall"    name="Recall"    stroke="#06b6d4" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="f1"        name="F1"        stroke="#8b5cf6" strokeWidth={2} dot={false} strokeDasharray="4 2" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Radar */}
        <Card className="p-4">
          <p className="font-display font-600 text-sm text-white mb-1">System Quality Radar</p>
          <p className="text-xs text-surface-500 mb-4">Multi-dimensional performance</p>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData} cx="50%" cy="50%" outerRadius={75}>
              <PolarGrid stroke="rgba(255,255,255,0.06)" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: '#64748b' }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar dataKey="value" stroke="#22c55e" fill="#22c55e" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </Card>

        {/* Phase timings */}
        <Card className="p-4">
          <p className="font-display font-600 text-sm text-white mb-1">Pipeline Phase Timings</p>
          <p className="text-xs text-surface-500 mb-4">Milliseconds per phase</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mockMetrics.phaseTimings} layout="vertical" barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false}
                tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(1)}s` : `${v}ms`} />
              <YAxis type="category" dataKey="phase" width={90} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} formatter={v => `${v}ms`} />
              <Bar dataKey="ms" name="Time (ms)" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Similarity distribution */}
        <Card className="p-4">
          <p className="font-display font-600 text-sm text-white mb-1">Similarity Score Distribution</p>
          <p className="text-xs text-surface-500 mb-4">Histogram of clone pair scores</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mockMetrics.similarityDistribution} barCategoryGap="25%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="range" tick={{ fontSize: 9, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Pairs" fill="#06b6d4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Metrics table */}
      <Card>
        <div className="px-5 py-4 border-b border-surface-800">
          <p className="font-display font-600 text-sm text-white">Detailed Metrics</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-surface-800">
                {['Metric', 'Value', 'Target', 'Status'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs text-surface-500 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-800">
              {[
                { metric: 'Precision (Type-4)', value: '91.2%', target: '≥ 85%', pass: true },
                { metric: 'Recall (Type-4)',    value: '86.6%', target: '≥ 80%', pass: true },
                { metric: 'F1-Score',           value: '88.8%', target: '≥ 82%', pass: true },
                { metric: 'False Positive Rate', value: '8.8%',  target: '< 10%', pass: true },
                { metric: 'Processing Time (1M LOC)', value: '~1.7h', target: '< 2h', pass: true },
                { metric: 'Throughput (embeddings)', value: '118/min', target: '≥ 100/min', pass: true },
              ].map(row => (
                <tr key={row.metric} className="hover:bg-surface-800/30 transition-colors">
                  <td className="px-5 py-3 text-surface-300">{row.metric}</td>
                  <td className="px-5 py-3 font-mono font-medium text-brand-400">{row.value}</td>
                  <td className="px-5 py-3 font-mono text-surface-500">{row.target}</td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${row.pass ? 'bg-brand-500/15 text-brand-400' : 'bg-accent-rose/15 text-accent-rose'}`}>
                      {row.pass ? '✓ Pass' : '✗ Fail'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
