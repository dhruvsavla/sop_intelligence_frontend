import { useEffect, useState } from 'react';
import { Search, BookOpen, FlaskConical } from 'lucide-react';
import clsx from 'clsx';
import { fetchSOPs } from '../api/sopApi';

const DOMAIN_OPTIONS = [
  { value: null, label: 'ALL' },
  { value: 'GMP', label: 'GMP' },
  { value: 'GCP', label: 'GCP' },
  { value: 'GLP', label: 'GLP' },
  { value: 'PV',  label: 'PV'  },
  { value: 'DI',  label: 'DI'  },
];

const DOMAIN_DOT = {
  GMP: 'bg-blue-400',
  GCP: 'bg-violet-400',
  GLP: 'bg-emerald-400',
  PV:  'bg-amber-400',
  DI:  'bg-cyan-400',
};

const DOMAIN_BADGE = {
  GMP: 'text-blue-300 bg-blue-500/20',
  GCP: 'text-violet-300 bg-violet-500/20',
  GLP: 'text-emerald-300 bg-emerald-500/20',
  PV:  'text-amber-300 bg-amber-500/20',
  DI:  'text-cyan-300 bg-cyan-500/20',
};

export function SOPBrowser({ onSOPClick, onOpenLibrary }) {
  const [sops, setSops] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [domainFilter, setDomainFilter] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSOPs()
      .then(({ data }) => {
        setSops(data.sops || []);
        setFiltered(data.sops || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let results = sops;
    if (domainFilter) results = results.filter((s) => s.domain === domainFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      results = results.filter(
        (s) => s.title.toLowerCase().includes(q) || s.sop_number.toLowerCase().includes(q)
      );
    }
    setFiltered(results);
  }, [sops, domainFilter, search]);

  return (
    <aside
      className="w-72 flex flex-col h-screen shrink-0"
      style={{ background: 'linear-gradient(180deg, #0f1d36 0%, #162847 100%)' }}
    >
      {/* Brand header */}
      <div className="px-4 pt-5 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700
                          flex items-center justify-center shadow-lg shrink-0">
            <FlaskConical className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold text-base leading-none tracking-tight">SOPAssist</h1>
            <p className="text-slate-400 text-xs mt-0.5">GxP Intelligence Platform</p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-slate-300 font-medium">
            {sops.length} SOPs · 5 Domains · Live
          </span>
        </div>
      </div>

      {/* Search + Domain filter */}
      <div className="px-3 py-3 border-b border-white/10 space-y-2.5">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search SOPs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-xs rounded-lg
                       bg-white/8 border border-white/10 text-white
                       placeholder:text-slate-500 focus:outline-none
                       focus:border-blue-500/60 focus:bg-white/12 transition-all"
            style={{ background: 'rgba(255,255,255,0.06)' }}
          />
        </div>

        <div className="flex flex-wrap gap-1">
          {DOMAIN_OPTIONS.map((d) => (
            <button
              key={d.label}
              onClick={() => setDomainFilter(d.value)}
              className={clsx(
                'px-2.5 py-1 rounded-lg text-xs font-semibold transition-all',
                domainFilter === d.value
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-white/10'
              )}
            >
              {d.label}
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-600">{filtered.length} results</p>
      </div>

      {/* SOP list */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="flex flex-col items-center gap-2">
              <div className="w-5 h-5 border-2 border-slate-600 border-t-blue-400 rounded-full animate-spin" />
              <p className="text-xs text-slate-500">Loading SOPs...</p>
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-500">No SOPs found</div>
        ) : (
          filtered.map((sop) => (
            <button
              key={sop.sop_number}
              onClick={() => onSOPClick && onSOPClick(sop.title)}
              className="w-full text-left px-3 py-3 border-b border-white/5 hover:bg-white/5 transition-all group"
            >
              <div className="flex items-start gap-2.5">
                <div
                  className={clsx(
                    'w-1.5 h-1.5 rounded-full mt-1.5 shrink-0',
                    DOMAIN_DOT[sop.domain] || 'bg-slate-500'
                  )}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-mono font-bold text-blue-300 group-hover:text-blue-200 transition-colors">
                      {sop.sop_number}
                    </span>
                    <span
                      className={clsx(
                        'text-xs px-1.5 py-0.5 rounded font-semibold',
                        DOMAIN_BADGE[sop.domain] || 'text-slate-400 bg-slate-700'
                      )}
                    >
                      {sop.domain}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 group-hover:text-white line-clamp-2 leading-snug transition-colors">
                    {sop.title}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    v{sop.version} · {sop.effective_date}
                  </p>
                </div>
              </div>
            </button>
          ))
        )}
      </div>

      {/* Open SOP Reader */}
      <div className="p-3 border-t border-white/10 shrink-0">
        <button
          onClick={onOpenLibrary}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl
                     bg-white/10 hover:bg-white/15 border border-white/10 hover:border-white/25
                     text-white text-xs font-semibold transition-all"
        >
          <BookOpen className="h-3.5 w-3.5" />
          Open Full SOP Reader
        </button>
      </div>
    </aside>
  );
}
