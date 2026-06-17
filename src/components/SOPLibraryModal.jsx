import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  X, Search, ChevronRight, FileText, Calendar, User,
  Tag, BookOpen, ArrowLeft, Loader2, FlaskConical
} from 'lucide-react';
import clsx from 'clsx';
import { fetchSOPs, fetchSOPContent } from '../api/sopApi';

const DOMAIN_COLORS = {
  GMP: 'bg-blue-100 text-blue-700 border-blue-200',
  GCP: 'bg-violet-100 text-violet-700 border-violet-200',
  GLP: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  PV:  'bg-amber-100 text-amber-700 border-amber-200',
  DI:  'bg-cyan-100 text-cyan-700 border-cyan-200',
};

const DOMAIN_DOT = {
  GMP: 'bg-blue-400',
  GCP: 'bg-violet-400',
  GLP: 'bg-emerald-400',
  PV:  'bg-amber-400',
  DI:  'bg-cyan-400',
};

const DOMAIN_LABELS = {
  GMP: 'Good Manufacturing Practice',
  GCP: 'Good Clinical Practice',
  GLP: 'Good Laboratory Practice',
  PV:  'Pharmacovigilance',
  DI:  'Data Integrity',
};

const DOMAINS = ['ALL', 'GMP', 'GCP', 'GLP', 'PV', 'DI'];

function SOPListItem({ sop, isSelected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'w-full text-left px-4 py-3 border-b border-slate-100 transition-all',
        isSelected
          ? 'bg-blue-50 border-l-[3px] border-l-pharma-primary'
          : 'hover:bg-slate-50 border-l-[3px] border-l-transparent'
      )}
    >
      <div className="flex items-start gap-3">
        <div className={clsx(
          'w-1.5 h-1.5 rounded-full mt-2 shrink-0',
          DOMAIN_DOT[sop.domain] || 'bg-slate-400'
        )} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className={clsx(
              'text-xs font-mono font-bold',
              isSelected ? 'text-pharma-primary' : 'text-slate-600'
            )}>
              {sop.sop_number}
            </span>
            <span className="text-xs text-slate-400">v{sop.version}</span>
          </div>
          <p className={clsx(
            'text-sm font-medium leading-snug line-clamp-2',
            isSelected ? 'text-pharma-primary' : 'text-slate-700'
          )}>
            {sop.title}
          </p>
          <div className="flex items-center gap-2 mt-1.5">
            <span className={clsx(
              'text-xs px-1.5 py-0.5 rounded border font-semibold',
              DOMAIN_COLORS[sop.domain] || 'bg-slate-100 text-slate-600 border-slate-200'
            )}>
              {sop.domain}
            </span>
            <span className="text-xs text-slate-400">{sop.effective_date}</span>
          </div>
        </div>
        <ChevronRight className={clsx(
          'h-4 w-4 shrink-0 mt-2 transition-colors',
          isSelected ? 'text-pharma-primary' : 'text-slate-300'
        )} />
      </div>
    </button>
  );
}

function SOPMetaBar({ sop }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-8 py-3
                    bg-gradient-to-r from-slate-50 to-white border-b border-slate-200">
      <div className="flex items-center gap-1.5">
        <FileText className="h-3.5 w-3.5 text-slate-400" />
        <span className="font-mono font-bold text-pharma-primary text-sm">{sop.sop_number}</span>
        <span className="text-slate-400 text-sm">v{sop.version}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <Tag className="h-3.5 w-3.5 text-slate-400" />
        <span className={clsx(
          'text-xs px-2 py-0.5 rounded-lg border font-semibold',
          DOMAIN_COLORS[sop.domain] || 'bg-slate-100 text-slate-600 border-slate-200'
        )}>
          {sop.domain} — {DOMAIN_LABELS[sop.domain] || sop.domain}
        </span>
      </div>
      <div className="flex items-center gap-1.5 text-slate-600">
        <Calendar className="h-3.5 w-3.5 text-slate-400" />
        <span className="text-xs">Effective: <strong>{sop.effective_date}</strong></span>
      </div>
      <div className="flex items-center gap-1.5 text-slate-600">
        <User className="h-3.5 w-3.5 text-slate-400" />
        <span className="text-xs">{sop.approver}</span>
      </div>
    </div>
  );
}

function SOPContent({ sopNumber }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (!sopNumber) return;
    setLoading(true);
    setError(null);
    setData(null);
    fetchSOPContent(sopNumber)
      .then(({ data }) => setData(data))
      .catch(() => setError('Failed to load SOP content. Check the backend is running.'))
      .finally(() => setLoading(false));
  }, [sopNumber]);

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 });
  }, [sopNumber]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <Loader2 className="h-8 w-8 animate-spin text-pharma-primary" />
          <p className="text-sm">Loading SOP...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <p className="text-sm text-red-500 font-medium">{error}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex-1 flex items-center justify-center text-center px-12">
        <div className="text-slate-400">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
            <BookOpen className="h-8 w-8 text-slate-300" />
          </div>
          <p className="text-sm font-medium text-slate-500 mb-1">Select an SOP to read</p>
          <p className="text-xs text-slate-400 leading-relaxed">
            Choose a document from the library on the left to view its full content.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <SOPMetaBar sop={data} />
      <div ref={contentRef} className="flex-1 overflow-y-auto px-8 py-8">
        <div className="max-w-3xl mx-auto">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => (
                <h1 className="text-2xl font-bold text-pharma-primary mt-2 mb-4 pb-3 border-b-2 border-slate-200">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-lg font-bold text-pharma-primary mt-10 mb-3 flex items-center gap-2">
                  <span className="w-1 h-5 rounded-full bg-pharma-primary inline-block" />
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-base font-semibold text-slate-700 mt-6 mb-2">{children}</h3>
              ),
              h4: ({ children }) => (
                <h4 className="text-sm font-semibold text-slate-600 mt-4 mb-1.5">{children}</h4>
              ),
              p: ({ children }) => (
                <p className="text-sm text-slate-700 leading-relaxed mb-3">{children}</p>
              ),
              ul: ({ children }) => (
                <ul className="list-disc pl-5 mb-4 space-y-1 text-sm text-slate-700">{children}</ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal pl-5 mb-4 space-y-1 text-sm text-slate-700">{children}</ol>
              ),
              li: ({ children }) => <li className="leading-relaxed">{children}</li>,
              table: ({ children }) => (
                <div className="overflow-x-auto mb-5 rounded-xl border border-slate-200 shadow-sm">
                  <table className="min-w-full text-xs">{children}</table>
                </div>
              ),
              thead: ({ children }) => (
                <thead style={{ background: 'linear-gradient(135deg, #1e3a5f, #2563eb)' }} className="text-white">
                  {children}
                </thead>
              ),
              th: ({ children }) => (
                <th className="px-4 py-2.5 text-left font-semibold whitespace-nowrap">{children}</th>
              ),
              td: ({ children }) => (
                <td className="px-4 py-2.5 border-t border-slate-100 align-top text-slate-700">{children}</td>
              ),
              tr: ({ children }) => <tr className="even:bg-slate-50">{children}</tr>,
              blockquote: ({ children }) => (
                <blockquote className="border-l-4 border-amber-400 bg-amber-50 pl-4 py-3 my-4
                                       text-sm text-amber-800 rounded-r-xl">
                  {children}
                </blockquote>
              ),
              code: ({ inline, children }) =>
                inline ? (
                  <code className="bg-slate-100 text-pharma-primary px-1.5 py-0.5 rounded text-xs font-mono">
                    {children}
                  </code>
                ) : (
                  <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs font-mono my-4">
                    <code>{children}</code>
                  </pre>
                ),
              hr: () => <hr className="border-slate-200 my-8" />,
            }}
          >
            {data.content}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}

export function SOPLibraryModal({ onClose }) {
  const [sops, setSops] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [domainFilter, setDomainFilter] = useState('ALL');
  const [selectedSOP, setSelectedSOP] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSOPs()
      .then(({ data }) => {
        setSops(data.sops || []);
        setFiltered(data.sops || []);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let results = sops;
    if (domainFilter !== 'ALL') results = results.filter((s) => s.domain === domainFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      results = results.filter(
        (s) => s.title.toLowerCase().includes(q) || s.sop_number.toLowerCase().includes(q)
      );
    }
    setFiltered(results);
  }, [sops, domainFilter, search]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-50">
      {/* Header bar */}
      <div className="flex items-center justify-between px-6 py-3 bg-white border-b border-slate-200 shadow-sm shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-pharma-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="font-medium">Back to Chat</span>
          </button>
          <div className="w-px h-5 bg-slate-200" />
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-pharma-primary to-blue-600
                            flex items-center justify-center">
              <FlaskConical className="h-3.5 w-3.5 text-white" />
            </div>
            <h1 className="font-bold text-pharma-primary">SOP Library</h1>
            <span className="bg-pharma-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {sops.length}
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 text-slate-400 hover:text-slate-700 transition-colors rounded-lg hover:bg-slate-100"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 min-h-0">
        {/* Left panel */}
        <aside className="w-80 flex flex-col bg-white border-r border-slate-200 shrink-0">
          <div className="p-3 border-b border-slate-100 space-y-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search title or number..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-2 text-xs border border-slate-200 rounded-lg
                           focus:outline-none focus:border-pharma-primary focus:ring-2
                           focus:ring-pharma-primary/10 bg-slate-50 focus:bg-white transition-all"
              />
            </div>
            <div className="flex flex-wrap gap-1">
              {DOMAINS.map((d) => (
                <button
                  key={d}
                  onClick={() => setDomainFilter(d)}
                  className={clsx(
                    'px-2.5 py-1 rounded-lg text-xs font-semibold transition-all',
                    domainFilter === d
                      ? 'bg-pharma-primary text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-400">{filtered.length} SOPs</p>
          </div>

          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-6 w-6 animate-spin text-slate-300" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-400">No SOPs match your filter</div>
            ) : (
              filtered.map((sop) => (
                <SOPListItem
                  key={sop.sop_number}
                  sop={sop}
                  isSelected={selectedSOP === sop.sop_number}
                  onClick={() => setSelectedSOP(sop.sop_number)}
                />
              ))
            )}
          </div>
        </aside>

        {/* Right panel — reader */}
        <main className="flex-1 flex flex-col min-w-0 bg-white">
          <SOPContent sopNumber={selectedSOP} />
        </main>
      </div>
    </div>
  );
}
