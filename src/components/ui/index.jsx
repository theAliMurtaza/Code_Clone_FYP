export function StatCard({ icon: Icon, label, value, sub, color = 'green', trend }) {
  const colors = {
    green:  { bg: 'bg-brand-500/10',  border: 'border-brand-500/20',  text: 'text-brand-400',   icon: 'text-brand-500' },
    violet: { bg: 'bg-accent-violet/10', border: 'border-accent-violet/20', text: 'text-accent-violet', icon: 'text-accent-violet' },
    cyan:   { bg: 'bg-accent-cyan/10',   border: 'border-accent-cyan/20',   text: 'text-accent-cyan',   icon: 'text-accent-cyan' },
    amber:  { bg: 'bg-accent-amber/10',  border: 'border-accent-amber/20',  text: 'text-accent-amber',  icon: 'text-accent-amber' },
    rose:   { bg: 'bg-accent-rose/10',   border: 'border-accent-rose/20',   text: 'text-accent-rose',   icon: 'text-accent-rose' },
  };
  const c = colors[color];
  return (
    <div className={`rounded-xl border ${c.border} ${c.bg} p-4 flex flex-col gap-3 card-hover`}>
      <div className="flex items-center justify-between">
        <span className="text-xs text-surface-500 font-medium uppercase tracking-wider">{label}</span>
        {Icon && <div className={`p-1.5 rounded-lg ${c.bg} ${c.icon}`}><Icon size={14} /></div>}
      </div>
      <div>
        <p className={`font-display text-2xl font-700 ${c.text}`}>{value}</p>
        {sub && <p className="text-xs text-surface-500 mt-0.5">{sub}</p>}
      </div>
      {trend !== undefined && (
        <div className={`text-xs font-medium ${trend >= 0 ? 'text-brand-400' : 'text-accent-rose'}`}>
          {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}% vs last run
        </div>
      )}
    </div>
  );
}

export function Badge({ children, variant = 'default' }) {
  const variants = {
    default:    'bg-surface-700 text-surface-300',
    success:    'bg-brand-500/15 text-brand-400',
    warning:    'bg-accent-amber/15 text-accent-amber',
    error:      'bg-accent-rose/15 text-accent-rose',
    processing: 'bg-accent-cyan/15 text-accent-cyan',
    violet:     'bg-accent-violet/15 text-accent-violet',
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
}

export function ProgressRing({ value, size = 56, stroke = 4, color = '#22c55e' }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={stroke} />
      <circle
        cx={size/2} cy={size/2} r={r}
        fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.6s ease' }}
      />
    </svg>
  );
}

export function SimilarityBar({ value }) {
  const pct = Math.round(value * 100);
  const color = pct >= 90 ? '#22c55e' : pct >= 80 ? '#06b6d4' : '#f59e0b';
  return (
    <div className="flex items-center gap-2 min-w-0">
      <div className="flex-1 h-1.5 bg-surface-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <span className="text-xs font-mono font-medium" style={{ color }}>{pct}%</span>
    </div>
  );
}

export function StatusDot({ status }) {
  const map = {
    completed:  { dot: 'bg-brand-500', label: 'Completed',  variant: 'success' },
    processing: { dot: 'bg-accent-cyan animate-pulse', label: 'Processing', variant: 'processing' },
    failed:     { dot: 'bg-accent-rose', label: 'Failed',   variant: 'error' },
    queued:     { dot: 'bg-accent-amber', label: 'Queued',  variant: 'warning' },
  };
  const s = map[status] ?? map.queued;
  return (
    <Badge variant={s.variant}>
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </Badge>
  );
}

export function CodeBlock({ code, language, className = '' }) {
  return (
    <pre className={`bg-surface-950 border border-surface-800 rounded-lg p-4 overflow-x-auto text-xs font-mono text-surface-300 leading-relaxed ${className}`}>
      <code>{code}</code>
    </pre>
  );
}

export function SectionTitle({ children, sub }) {
  return (
    <div className="mb-5">
      <h2 className="font-display text-lg font-700 text-white">{children}</h2>
      {sub && <p className="text-sm text-surface-500 mt-0.5">{sub}</p>}
    </div>
  );
}

export function Card({ children, className = '' }) {
  return (
    <div className={`bg-surface-900/60 border border-surface-800 rounded-xl ${className}`}>
      {children}
    </div>
  );
}

export function Button({ children, variant = 'primary', size = 'md', onClick, disabled, className = '', icon: Icon }) {
  const variants = {
    primary: 'bg-brand-500 hover:bg-brand-400 text-surface-950 font-semibold glow-green-sm',
    secondary: 'bg-surface-800 hover:bg-surface-700 text-surface-200 border border-surface-700',
    ghost: 'hover:bg-surface-800 text-surface-400 hover:text-surface-200',
    danger: 'bg-accent-rose/15 hover:bg-accent-rose/25 text-accent-rose border border-accent-rose/30',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-xs rounded-lg',
    md: 'px-4 py-2 text-sm rounded-lg',
    lg: 'px-6 py-2.5 text-sm rounded-xl',
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-2 transition-all duration-150 ${variants[variant]} ${sizes[size]} disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
    >
      {Icon && <Icon size={14} />}
      {children}
    </button>
  );
}
