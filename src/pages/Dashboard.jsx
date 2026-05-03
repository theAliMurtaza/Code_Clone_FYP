import { useApp } from '../context/AppContext';
import { mockMetrics } from '../data/mockData';
import { StatCard, Badge, SimilarityBar, StatusDot, Card, Button } from '../components/ui';
import {
  GitCompare, Layers, Clock, TrendingUp,
  AlertTriangle, CheckCircle2, Loader2, ArrowRight, Activity
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, PieChart, Pie, Cell, Legend
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-surface-800 border border-surface-700 rounded-lg px-3 py-2 text-xs">
        <p className="text-surface-300 mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const { projects, clonePairs, notifications } = useApp();
  const navigate = useNavigate();
  const completed = projects.filter(p => p.status === 'completed');
  const processing = projects.filter(p => p.status === 'processing');

  return (
    <div className="space-y-6 animate-[fadeIn_0.4s_ease_forwards]">
      {/* Alert banner for processing */}
      {processing.length > 0 && (
        <div className="flex items-center gap-3 bg-accent-cyan/10 border border-accent-cyan/20 rounded-xl px-4 py-3">
          <Loader2 size={16} className="text-accent-cyan animate-spin flex-shrink-0" />
          <p className="text-sm text-accent-cyan">
            <strong>{processing[0].name}</strong> is processing — {processing[0].progress}% complete.
          </p>
          <button onClick={() => navigate('/projects')} className="ml-auto text-xs text-accent-cyan underline underline-offset-2">View</button>
        </div>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Layers}     label="Total Projects"   value={projects.length}       sub={`${completed.length} completed`}              color="green"  />
        <StatCard icon={GitCompare} label="Clone Pairs"      value={mockMetrics.totalClones} sub="Type-4 semantic clones"                     color="violet" />
        <StatCard icon={TrendingUp} label="F1 Score (avg)"   value={`${mockMetrics.f1Overall}%`} sub="Precision / Recall"                     color="cyan"   trend={2.4} />
        <StatCard icon={Clock}      label="Avg Process Time" value="3m 42s"                sub="Per 10k LOC on GPU"                           color="amber"  />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Similarity distribution */}
        <Card className="p-4 col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-display font-600 text-sm text-white">Similarity Score Distribution</p>
              <p className="text-xs text-surface-500">Across all detected clone pairs</p>
            </div>
            <Badge variant="success"><Activity size={10} /> Live</Badge>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={mockMetrics.similarityDistribution} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="range" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Clone Pairs" radius={[4,4,0,0]}>
                {mockMetrics.similarityDistribution.map((entry, i) => (
                  <Cell key={i} fill={i >= 4 ? '#22c55e' : i >= 2 ? '#06b6d4' : '#8b5cf6'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Language breakdown */}
        <Card className="p-4">
          <p className="font-display font-600 text-sm text-white mb-1">Clone by Language</p>
          <p className="text-xs text-surface-500 mb-4">Distribution of detected clones</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={mockMetrics.langDistribution} cx="50%" cy="50%"
                innerRadius={45} outerRadius={70} dataKey="count" nameKey="lang"
                strokeWidth={0} paddingAngle={3}
              >
                {mockMetrics.langDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend iconSize={8} iconType="circle"
                formatter={(v) => <span style={{ color: '#94a3b8', fontSize: 11 }}>{v}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent projects */}
      <Card>
        <div className="flex items-center justify-between px-5 py-4 border-b border-surface-800">
          <p className="font-display font-600 text-sm text-white">Recent Projects</p>
          <Button variant="ghost" size="sm" onClick={() => navigate('/projects')} icon={ArrowRight}>
            View All
          </Button>
        </div>
        <div className="divide-y divide-surface-800">
          {projects.slice(0, 4).map(project => (
            <div key={project.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-surface-800/30 transition-colors">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-surface-100 truncate">{project.name}</p>
                <p className="text-xs text-surface-500">{project.language} · {project.files} files · {project.lines.toLocaleString()} LOC</p>
              </div>
              <StatusDot status={project.status} />
              {project.clones !== null && (
                <span className="text-sm font-mono text-brand-400 font-medium w-10 text-right">{project.clones}</span>
              )}
              {project.status === 'processing' && (
                <div className="w-20">
                  <div className="h-1 bg-surface-800 rounded-full overflow-hidden">
                    <div className="h-full bg-accent-cyan rounded-full transition-all" style={{ width: `${project.progress}%` }} />
                  </div>
                </div>
              )}
              <Button variant="ghost" size="sm" onClick={() => navigate('/compare')}>
                <ArrowRight size={13} />
              </Button>
            </div>
          ))}
        </div>
      </Card>

      {/* Notifications */}
      {notifications.length > 0 && (
        <Card>
          <div className="px-5 py-4 border-b border-surface-800">
            <p className="font-display font-600 text-sm text-white">Recent Alerts</p>
          </div>
          <div className="divide-y divide-surface-800">
            {notifications.map(n => (
              <div key={n.id} className="flex items-center gap-3 px-5 py-3">
                {n.type === 'success'
                  ? <CheckCircle2 size={14} className="text-brand-500 flex-shrink-0" />
                  : <AlertTriangle size={14} className="text-accent-cyan flex-shrink-0" />
                }
                <p className="text-sm text-surface-300 flex-1">{n.msg}</p>
                <span className="text-xs text-surface-600">{n.time}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
