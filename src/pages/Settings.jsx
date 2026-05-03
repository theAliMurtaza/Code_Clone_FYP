import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card, Button, Badge } from '../components/ui';
import {
  Settings, Shield, Bell, Database, Cpu, Download,
  Trash2, Save, CheckCircle2, User, Key, Globe, ChevronDown
} from 'lucide-react';

function Section({ icon: Icon, title, sub, children }) {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-surface-800">
        <div className="p-2 rounded-lg bg-surface-800">
          <Icon size={15} className="text-brand-400" />
        </div>
        <div>
          <p className="font-display font-600 text-sm text-white">{title}</p>
          {sub && <p className="text-xs text-surface-500">{sub}</p>}
        </div>
      </div>
      {children}
    </Card>
  );
}

function Toggle({ label, desc, value, onChange }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-surface-800/50 last:border-0">
      <div>
        <p className="text-sm text-surface-200">{label}</p>
        {desc && <p className="text-xs text-surface-500 mt-0.5">{desc}</p>}
      </div>
      <button
        onClick={() => onChange(!value)}
        className={`w-10 h-6 rounded-full transition-colors duration-200 relative flex-shrink-0 ${value ? 'bg-brand-500' : 'bg-surface-700'}`}
      >
        <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-200 shadow ${value ? 'left-5' : 'left-1'}`} />
      </button>
    </div>
  );
}

function Field({ label, value, onChange, type = 'text', placeholder }) {
  return (
    <div className="py-3 border-b border-surface-800/50 last:border-0">
      <label className="block text-xs text-surface-400 mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-surface-800 border border-surface-700 rounded-lg px-3 py-2 text-sm text-surface-200 placeholder-surface-600 focus:outline-none focus:border-brand-500/60 transition-colors"
      />
    </div>
  );
}

export default function SettingsPage() {
  const { user, threshold, setThreshold } = useApp();
  const [saved, setSaved] = useState(false);

  // Detection settings
  const [model, setModel]           = useState('CodeBERT');
  const [normalizeIds, setNormIds]  = useState(false);
  const [stripComments, setStrip]   = useState(true);
  const [crossLang, setCrossLang]   = useState(true);
  const [batchSize, setBatchSize]   = useState('32');
  const [useGPU, setUseGPU]         = useState(true);

  // Notification settings
  const [emailOnComplete, setEmailOnComplete] = useState(true);
  const [emailOnFail, setEmailOnFail]         = useState(true);
  const [inAppAlerts, setInApp]               = useState(true);

  // Security
  const [autoDelete, setAutoDelete]   = useState(true);
  const [retention, setRetention]     = useState('30');
  const [twoFA, setTwoFA]             = useState(false);

  // Export
  const [exportFmt, setExportFmt] = useState('JSON');

  // Profile
  const [displayName, setDisplayName] = useState(user.name);
  const [email, setEmail]             = useState(user.email);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl space-y-5 animate-[fadeIn_0.4s_ease_forwards]">

      {/* Profile */}
      <Section icon={User} title="Profile" sub="Your account information">
        <Field label="Display Name" value={displayName} onChange={setDisplayName} placeholder="Your name" />
        <Field label="Email Address" value={email} onChange={setEmail} type="email" placeholder="you@example.com" />
        <div className="py-3">
          <label className="block text-xs text-surface-400 mb-1.5">Plan</label>
          <div className="flex items-center gap-2">
            <Badge variant="success">Pro</Badge>
            <span className="text-xs text-surface-500">Unlimited projects · GPU-accelerated inference</span>
          </div>
        </div>
      </Section>

      {/* Detection */}
      <Section icon={Cpu} title="Detection Engine" sub="Configure the clone detection pipeline">
        <div className="py-3 border-b border-surface-800/50">
          <label className="block text-xs text-surface-400 mb-1.5">Embedding Model</label>
          <div className="relative">
            <select
              value={model} onChange={e => setModel(e.target.value)}
              className="w-full appearance-none bg-surface-800 border border-surface-700 rounded-lg px-3 pr-8 py-2 text-sm text-surface-200 focus:outline-none focus:border-brand-500/60 cursor-pointer"
            >
              <option>CodeBERT</option>
              <option>GraphCodeBERT</option>
              <option>GPT-4 (Embeddings)</option>
              <option>UniXcoder</option>
            </select>
            <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-500 pointer-events-none" />
          </div>
          <p className="text-xs text-surface-600 mt-1">CodeBERT recommended for best Type-4 detection accuracy.</p>
        </div>

        <div className="py-3 border-b border-surface-800/50">
          <label className="block text-xs text-surface-400 mb-2">
            Similarity Threshold: <span className="text-brand-400 font-mono">{threshold.toFixed(2)}</span>
          </label>
          <input
            type="range" min="0.50" max="0.99" step="0.01"
            value={threshold} onChange={e => setThreshold(parseFloat(e.target.value))}
            className="w-full accent-brand-500"
          />
          <div className="flex justify-between text-[10px] text-surface-600 mt-0.5">
            <span>More clones (0.50)</span><span>Strict (0.99)</span>
          </div>
        </div>

        <div className="py-3 border-b border-surface-800/50">
          <label className="block text-xs text-surface-400 mb-1.5">Batch Size</label>
          <input
            type="number" min="8" max="256" step="8"
            value={batchSize} onChange={e => setBatchSize(e.target.value)}
            className="w-32 bg-surface-800 border border-surface-700 rounded-lg px-3 py-2 text-sm text-surface-200 focus:outline-none focus:border-brand-500/60"
          />
          <p className="text-xs text-surface-600 mt-1">Higher values use more GPU VRAM but improve throughput.</p>
        </div>

        <Toggle label="Normalize Identifiers" desc="Abstract variable/function names to generic tokens before embedding" value={normalizeIds} onChange={setNormIds} />
        <Toggle label="Strip Comments & Whitespace" desc="Remove non-executable content before tokenization" value={stripComments} onChange={setStrip} />
        <Toggle label="Cross-Language Detection" desc="Compare fragments across different programming languages" value={crossLang} onChange={setCrossLang} />
        <Toggle label="GPU Acceleration" desc="Use CUDA for embedding generation (falls back to CPU if unavailable)" value={useGPU} onChange={setUseGPU} />
      </Section>

      {/* Notifications */}
      <Section icon={Bell} title="Notifications" sub="Manage alerts and job completion events">
        <Toggle label="Email on Completion" desc="Receive an email when an analysis job finishes" value={emailOnComplete} onChange={setEmailOnComplete} />
        <Toggle label="Email on Failure" desc="Get notified if an analysis job encounters an error" value={emailOnFail} onChange={setEmailOnFail} />
        <Toggle label="In-App Alerts" desc="Show notification badges in the sidebar" value={inAppAlerts} onChange={setInApp} />
      </Section>

      {/* Security */}
      <Section icon={Shield} title="Security & Privacy" sub="Control data retention and access">
        <Toggle label="Two-Factor Authentication" desc="Require a second factor when signing in" value={twoFA} onChange={setTwoFA} />
        <Toggle label="Auto-Delete Uploaded Code" desc="Permanently remove source code after the retention period" value={autoDelete} onChange={setAutoDelete} />

        {autoDelete && (
          <div className="py-3 border-b border-surface-800/50">
            <label className="block text-xs text-surface-400 mb-1.5">Retention Period (days)</label>
            <input
              type="number" min="1" max="365"
              value={retention} onChange={e => setRetention(e.target.value)}
              className="w-32 bg-surface-800 border border-surface-700 rounded-lg px-3 py-2 text-sm text-surface-200 focus:outline-none focus:border-brand-500/60"
            />
          </div>
        )}

        <div className="py-3">
          <p className="text-xs text-surface-400 mb-2">Encryption</p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="success">AES-256 at rest</Badge>
            <Badge variant="success">TLS 1.3 in transit</Badge>
            <Badge variant="success">RBAC enforced</Badge>
          </div>
        </div>

        <div className="pt-2">
          <Button variant="danger" size="sm" icon={Trash2}>
            Delete All My Data
          </Button>
          <p className="text-xs text-surface-600 mt-1.5">Permanently deletes all projects, embeddings, and results.</p>
        </div>
      </Section>

      {/* Export */}
      <Section icon={Download} title="Export & Reporting" sub="Default format for clone detection reports">
        <div className="py-3 border-b border-surface-800/50">
          <label className="block text-xs text-surface-400 mb-1.5">Default Export Format</label>
          <div className="flex gap-2">
            {['JSON', 'CSV', 'PDF'].map(fmt => (
              <button
                key={fmt}
                onClick={() => setExportFmt(fmt)}
                className={`px-4 py-1.5 rounded-lg text-sm font-mono font-medium border transition-all ${
                  exportFmt === fmt
                    ? 'bg-brand-500/15 border-brand-500/40 text-brand-400'
                    : 'bg-surface-800 border-surface-700 text-surface-400 hover:text-surface-200'
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>
        <div className="py-3">
          <p className="text-xs text-surface-500">
            Reports include: clone pair file names, line numbers, similarity scores, precision/recall/F1 metrics, and phase timings.
          </p>
        </div>
      </Section>

      {/* Save */}
      <div className="flex items-center justify-end gap-3 pb-4">
        {saved && (
          <span className="flex items-center gap-1.5 text-sm text-brand-400 animate-[fadeIn_0.3s_ease_forwards]">
            <CheckCircle2 size={14} /> Settings saved
          </span>
        )}
        <Button variant="primary" size="lg" icon={Save} onClick={handleSave}>
          Save Changes
        </Button>
      </div>
    </div>
  );
}
