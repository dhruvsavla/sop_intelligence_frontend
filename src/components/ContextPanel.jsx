import { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle, XCircle, Database, BarChart2 } from 'lucide-react';
import clsx from 'clsx';
import { EvalReport } from './EvalReport';

function SimilarityBar({ pct }) {
  const color =
    pct >= 75 ? 'bg-emerald-500' :
    pct >= 50 ? 'bg-amber-400' :
                'bg-slate-300';

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={clsx('h-full rounded-full transition-all duration-500', color)}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs text-slate-500 w-9 text-right font-medium">{pct}%</span>
    </div>
  );
}

function ChunkCard({ chunk }) {
  const [expanded, setExpanded] = useState(false);
  const pct = Math.round((chunk.similarity_score || 0) * 100);

  return (
    <div className="context-card">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <span className="inline-block text-xs font-mono font-bold text-blue-700 bg-blue-50
                           border border-blue-100 px-1.5 py-0.5 rounded mb-1.5">
            {chunk.citation}
          </span>
          <p className="text-xs text-slate-600 font-medium leading-snug">{chunk.section_title}</p>
        </div>
        {chunk.is_current_version !== false ? (
          <span className="shrink-0 flex items-center gap-1 text-xs text-emerald-700 bg-emerald-50
                           border border-emerald-100 px-1.5 py-0.5 rounded-full font-semibold">
            <CheckCircle className="h-3 w-3" /> Current
          </span>
        ) : (
          <span className="shrink-0 flex items-center gap-1 text-xs text-red-700 bg-red-50
                           border border-red-100 px-1.5 py-0.5 rounded-full font-semibold">
            <XCircle className="h-3 w-3" /> Superseded
          </span>
        )}
      </div>

      <SimilarityBar pct={pct} />

      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-1 mt-2.5 text-xs text-slate-400 hover:text-pharma-primary transition-colors"
      >
        {expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
        {expanded ? 'Hide text' : 'Show section text'}
      </button>

      {expanded && (
        <div className="mt-2 p-3 bg-slate-50 border border-slate-100 rounded-lg
                        text-xs text-slate-700 leading-relaxed max-h-48 overflow-y-auto whitespace-pre-wrap">
          {chunk.text}
        </div>
      )}
    </div>
  );
}

export function ContextPanel({ lastResponse }) {
  const [activeTab, setActiveTab] = useState('sources');
  const chunks = lastResponse?.retrieved_chunks || [];

  return (
    <aside className="w-80 flex flex-col bg-white border-l border-slate-200 h-screen shrink-0">
      {/* Tabs */}
      <div className="flex items-center gap-1 px-3 py-3 border-b border-slate-200 bg-slate-50">
        {[
          { key: 'sources', label: `Sources${chunks.length ? ` (${chunks.length})` : ''}`, icon: Database },
          { key: 'evaluation', label: 'Evaluation', icon: BarChart2 },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={clsx(
              'flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all',
              activeTab === key
                ? 'bg-white text-pharma-primary shadow-sm border border-slate-200'
                : 'text-slate-500 hover:text-slate-700 hover:bg-white/70'
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {activeTab === 'sources' ? (
          <div className="p-3 space-y-2">
            {chunks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center px-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mb-3">
                  <Database className="h-6 w-6 text-slate-300" />
                </div>
                <p className="text-sm font-medium text-slate-400 mb-1">No sources yet</p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Retrieved SOP sections will appear here after you ask a question.
                </p>
              </div>
            ) : (
              chunks.map((chunk) => (
                <ChunkCard key={chunk.citation + chunk.section_number} chunk={chunk} />
              ))
            )}
          </div>
        ) : (
          <EvalReport />
        )}
      </div>
    </aside>
  );
}
