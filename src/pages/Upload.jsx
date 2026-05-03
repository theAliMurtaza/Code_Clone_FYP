import { useState, useRef } from 'react';
import {
  Upload, Link2, FileCode2, X, CheckCircle2, AlertCircle,
  Loader2, FolderOpen, ChevronDown, Play, Info
} from 'lucide-react';
import { languages } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Card, Button, Badge } from '../components/ui';
import { useNavigate } from 'react-router-dom';

const tabs = ['File Upload', 'Git URL', 'Paste Code'];

const acceptedExts = ['.py', '.java'];

export default function UploadPage() {
  const { addNotification, setProjects } = useApp();
  const navigate = useNavigate();
  const fileRef = useRef();

  const [activeTab, setActiveTab] = useState(0);
  const [files, setFiles] = useState([]);
  const [gitUrl, setGitUrl] = useState('');
  const [pastedCode, setPastedCode] = useState('');
  const [pastedLang, setPastedLang] = useState('Python');
  const [dragging, setDragging] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [threshold, setThreshold] = useState(0.80);
  const [modelChoice, setModelChoice] = useState('CodeBERT');
  const [normalizeIds, setNormalizeIds] = useState(false);

  const validateExt = (name) => acceptedExts.some(e => name.toLowerCase().endsWith(e));

  const handleFiles = (incoming) => {
    const valid = [], invalid = [];
    Array.from(incoming).forEach(f => {
      if (validateExt(f.name)) valid.push(f);
      else invalid.push(f.name);
    });
    if (invalid.length) setError(`Unsupported file type(s): ${invalid.join(', ')}`);
    else setError('');
    setFiles(prev => {
      const names = new Set(prev.map(f => f.name));
      return [...prev, ...valid.filter(f => !names.has(f.name))];
    });
  };

  const handleDrop = (e) => {
    e.preventDefault(); setDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const removeFile = (name) => setFiles(f => f.filter(x => x.name !== name));

  const canSubmit = () => {
    if (activeTab === 0) return files.length > 0;
    if (activeTab === 1) return gitUrl.trim().length > 5;
    if (activeTab === 2) return pastedCode.trim().length > 20;
    return false;
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1800));
    const name = activeTab === 0
      ? (files[0]?.name.replace(/\.[^.]+$/, '') ?? 'New Project')
      : activeTab === 1 ? gitUrl.split('/').pop() ?? 'Git Project'
      : 'Pasted Code';
    setProjects(prev => [{
      id: `proj-${Date.now()}`,
      name,
      language: activeTab === 2 ? pastedLang : files.every(f => f.name.endsWith('.py')) ? 'Python' : files.every(f => f.name.endsWith('.java')) ? 'Java' : 'Python/Java',
      files: activeTab === 0 ? files.length : 1,
      lines: activeTab === 2 ? pastedCode.split('\n').length : Math.floor(Math.random() * 5000) + 500,
      status: 'processing',
      clones: null, precision: null, recall: null, f1: null,
      createdAt: new Date().toISOString(),
      duration: null,
      progress: 5,
    }, ...prev]);
    addNotification(`${name} submitted for analysis`, 'info');
    setSubmitting(false);
    navigate('/projects');
  };

  const getExtColor = (name) => {
    if (name.endsWith('.py'))   return 'text-accent-amber';
    if (name.endsWith('.java')) return 'text-accent-violet';
    return 'text-surface-400';
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5 animate-[fadeIn_0.4s_ease_forwards]">

      {/* Tabs */}
      <div className="flex gap-1 bg-surface-900 border border-surface-800 rounded-xl p-1">
        {tabs.map((t, i) => (
          <button
            key={t}
            onClick={() => { setActiveTab(i); setError(''); }}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-150 ${
              activeTab === i
                ? 'bg-brand-500/15 text-brand-400 border border-brand-500/30'
                : 'text-surface-500 hover:text-surface-300'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Main input area */}
      <Card className="p-5">
        {/* File Upload tab */}
        {activeTab === 0 && (
          <div className="space-y-4">
            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center gap-3 cursor-pointer transition-all duration-200 ${
                dragging
                  ? 'border-brand-500 bg-brand-500/08'
                  : 'border-surface-700 hover:border-surface-600 hover:bg-surface-800/30'
              }`}
            >
              <div className={`p-4 rounded-full ${dragging ? 'bg-brand-500/20' : 'bg-surface-800'}`}>
                <Upload size={24} className={dragging ? 'text-brand-400' : 'text-surface-500'} />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-surface-200">Drop files here or <span className="text-brand-400">browse</span></p>
                <p className="text-xs text-surface-500 mt-1">Supports: {acceptedExts.join(', ')}</p>
              </div>
              <input ref={fileRef} type="file" multiple className="hidden"
                accept={acceptedExts.join(',')}
                onChange={(e) => handleFiles(e.target.files)} />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-sm text-accent-rose bg-accent-rose/10 border border-accent-rose/20 rounded-lg px-3 py-2">
                <AlertCircle size={14} />
                {error}
              </div>
            )}

            {files.length > 0 && (
              <div className="space-y-2 max-h-52 overflow-y-auto">
                {files.map(f => (
                  <div key={f.name} className="flex items-center gap-3 bg-surface-800/50 rounded-lg px-3 py-2">
                    <FileCode2 size={14} className={getExtColor(f.name)} />
                    <span className="flex-1 text-sm text-surface-200 truncate font-mono">{f.name}</span>
                    <span className="text-xs text-surface-500">{(f.size / 1024).toFixed(1)} KB</span>
                    <button onClick={(e) => { e.stopPropagation(); removeFile(f.name); }}
                      className="text-surface-600 hover:text-accent-rose transition-colors">
                      <X size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Git URL tab */}
        {activeTab === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs text-surface-400 mb-2 font-medium">Public Git Repository URL</label>
              <div className="flex items-center gap-2 bg-surface-800 border border-surface-700 rounded-lg px-3 focus-within:border-brand-500/60 transition-colors">
                <Link2 size={14} className="text-surface-500 flex-shrink-0" />
                <input
                  type="url"
                  value={gitUrl}
                  onChange={e => setGitUrl(e.target.value)}
                  placeholder="https://github.com/user/repo"
                  className="flex-1 bg-transparent py-3 text-sm text-surface-200 placeholder-surface-600 focus:outline-none"
                />
                {gitUrl && (
                  <button onClick={() => setGitUrl('')}><X size={13} className="text-surface-500" /></button>
                )}
              </div>
            </div>
            <div className="flex items-start gap-2 bg-accent-cyan/08 border border-accent-cyan/20 rounded-lg px-3 py-2.5">
              <Info size={13} className="text-accent-cyan mt-0.5 flex-shrink-0" />
              <p className="text-xs text-accent-cyan/80">Only public repositories are supported. The system will clone the default branch and ingest all supported source files.</p>
            </div>
          </div>
        )}

        {/* Paste Code tab */}
        {activeTab === 2 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs text-surface-400 font-medium">Paste Source Code</label>
              <div className="relative">
                <select
                  value={pastedLang}
                  onChange={e => setPastedLang(e.target.value)}
                  className="appearance-none bg-surface-800 border border-surface-700 rounded-lg pl-3 pr-7 py-1 text-xs text-surface-300 focus:outline-none focus:border-brand-500/60 cursor-pointer"
                >
                  {languages.map(l => <option key={l}>{l}</option>)}
                </select>
                <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-surface-500 pointer-events-none" />
              </div>
            </div>
            <textarea
              value={pastedCode}
              onChange={e => setPastedCode(e.target.value)}
              placeholder="# Paste your source code here..."
              rows={14}
              className="w-full bg-surface-950 border border-surface-800 rounded-xl p-4 font-mono text-xs text-surface-300 placeholder-surface-700 focus:outline-none focus:border-brand-500/40 resize-none leading-relaxed"
            />
            <p className="text-xs text-surface-600">{pastedCode.split('\n').length} lines · {pastedCode.length} characters</p>
          </div>
        )}
      </Card>

      {/* Configuration */}
      <Card className="p-5 space-y-4">
        <p className="font-display font-600 text-sm text-white flex items-center gap-2">
          <FolderOpen size={14} className="text-brand-400" /> Detection Configuration
        </p>

        <div className="grid grid-cols-2 gap-4">
          {/* Model */}
          <div>
            <label className="block text-xs text-surface-400 mb-2">Embedding Model</label>
            <div className="relative">
              <select
                value={modelChoice}
                onChange={e => setModelChoice(e.target.value)}
                className="w-full appearance-none bg-surface-800 border border-surface-700 rounded-lg px-3 pr-8 py-2 text-sm text-surface-300 focus:outline-none focus:border-brand-500/60 cursor-pointer"
              >
                <option>CodeBERT</option>
                <option>GPT-4 (Embeddings)</option>
                <option>GraphCodeBERT</option>
              </select>
              <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-500 pointer-events-none" />
            </div>
          </div>

          {/* Threshold */}
          <div>
            <label className="block text-xs text-surface-400 mb-2">
              Similarity Threshold: <span className="text-brand-400 font-mono">{threshold.toFixed(2)}</span>
            </label>
            <input
              type="range" min="0.50" max="0.99" step="0.01"
              value={threshold}
              onChange={e => setThreshold(parseFloat(e.target.value))}
              className="w-full accent-brand-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-surface-600 mt-0.5">
              <span>More clones (0.50)</span>
              <span>Strict (0.99)</span>
            </div>
          </div>
        </div>

        {/* Toggle options */}
        <div className="flex flex-wrap gap-4">
          {[
            { key: 'normalizeIds', label: 'Normalize Identifiers', desc: 'Abstract variable names to VAR token', val: normalizeIds, set: setNormalizeIds },
          ].map(opt => (
            <label key={opt.key} className="flex items-center gap-3 cursor-pointer group">
              <div
                onClick={() => opt.set(!opt.val)}
                className={`w-9 h-5 rounded-full transition-colors duration-200 relative ${opt.val ? 'bg-brand-500' : 'bg-surface-700'}`}
              >
                <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all duration-200 ${opt.val ? 'left-4' : 'left-0.5'}`} />
              </div>
              <div>
                <p className="text-sm text-surface-300 group-hover:text-surface-100 transition-colors">{opt.label}</p>
                <p className="text-xs text-surface-600">{opt.desc}</p>
              </div>
            </label>
          ))}
        </div>
      </Card>

      {/* Submit */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-surface-500">
          {activeTab === 0 && files.length > 0 && `${files.length} file(s) ready`}
          {activeTab === 1 && gitUrl && 'Repository URL set'}
          {activeTab === 2 && pastedCode.length > 20 && `${pastedCode.split('\n').length} lines ready`}
        </p>
        <Button
          variant="primary"
          size="lg"
          disabled={!canSubmit() || submitting}
          onClick={handleSubmit}
          icon={submitting ? Loader2 : Play}
        >
          {submitting ? 'Submitting…' : 'Run Detection'}
        </Button>
      </div>
    </div>
  );
}
