import { useEffect, useState } from 'react';
import { BarChart2, CheckCircle, Clock, TrendingUp, AlertTriangle } from 'lucide-react';
import clsx from 'clsx';
import { fetchEvalReport } from '../api/sopApi';

const DOMAIN_COLORS = {
  GMP: 'bg-blue-500',
  GCP: 'bg-violet-500',
  GLP: 'bg-emerald-500',
  PV:  'bg-amber-500',
  DI:  'bg-cyan-500',
};

function MetricCard({ label, value, unit = '%', target, icon: Icon, status }) {
  const isGood = status === 'good';
  const isWarn = status === 'warn';

  return (
    <div className={clsx(
      'rounded-xl p-3 border',
      isGood ? 'bg-emerald-50 border-emerald-100' :
      isWarn ? 'bg-amber-50 border-amber-100' :
               'bg-slate-50 border-slate-100'
    )}>
      {Icon && (
        <Icon className={clsx(
          'h-4 w-4 mb-1',
          isGood ? 'text-emerald-500' : isWarn ? 'text-amber-500' : 'text-slate-400'
        )} />
      )}
      <p className="text-xs text-slate-500 mb-0.5">{label}</p>
      <p className={clsx(
        'text-xl font-bold',
        isGood ? 'text-emerald-700' : isWarn ? 'text-amber-700' : 'text-pharma-primary'
      )}>
        {value}{unit}
      </p>
      {target && <p className="text-xs text-slate-400 mt-0.5">target {target}</p>}
    </div>
  );
}

export function EvalReport() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEvalReport()
      .then(({ data }) => setReport(data))
      .catch((err) => {
        setError(
          err?.response?.status === 404
            ? 'No evaluation report yet.'
            : 'Failed to load report.'
        );
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex flex-col items-center gap-2">
          <div className="w-5 h-5 border-2 border-slate-200 border-t-pharma-primary rounded-full animate-spin" />
          <p className="text-xs text-slate-400">Loading report...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 m-3 rounded-xl bg-amber-50 border border-amber-200">
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          <p className="text-xs font-semibold text-amber-800">{error}</p>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">
          Run:{' '}
          <code className="bg-white border border-slate-200 px-1.5 py-0.5 rounded text-xs">
            python evaluation/evaluator.py
          </code>
        </p>
      </div>
    );
  }

  if (!report) return null;

  const citationPct = Number(report.citation_accuracy) || 0;
  const escalationPct = Number(report.escalation_accuracy) || 0;
  const falsePct = Number(report.false_escalation_rate) || 0;
  const confPct = Math.round((report.average_confidence_score || 0) * 100);

  return (
    <div className="p-3 space-y-3">
      <div className="flex items-center gap-2">
        <BarChart2 className="h-4 w-4 text-pharma-primary" />
        <h3 className="text-sm font-bold text-pharma-primary">Evaluation Report</h3>
      </div>

      {/* Summary badge */}
      <div className={clsx(
        'flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold border',
        report.summary?.includes('PASS')
          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
          : 'bg-amber-50 text-amber-700 border-amber-200'
      )}>
        {report.summary?.includes('PASS')
          ? <CheckCircle className="h-3.5 w-3.5" />
          : <AlertTriangle className="h-3.5 w-3.5" />
        }
        {report.summary}
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 gap-2">
        <MetricCard
          label="Citation Accuracy"
          value={citationPct}
          target="≥ 90%"
          icon={TrendingUp}
          status={citationPct >= 90 ? 'good' : 'warn'}
        />
        <MetricCard
          label="Escalation Accuracy"
          value={escalationPct}
          icon={CheckCircle}
          status={escalationPct >= 80 ? 'good' : 'warn'}
        />
        <MetricCard
          label="False Escalations"
          value={falsePct}
          icon={AlertTriangle}
          status={falsePct <= 10 ? 'good' : 'warn'}
        />
        <MetricCard
          label="Avg Confidence"
          value={confPct}
          icon={BarChart2}
          status={confPct >= 70 ? 'good' : 'warn'}
        />
      </div>

      <MetricCard
        label="Avg Processing Time"
        value={report.average_processing_time_ms?.toFixed(0)}
        unit=" ms"
        icon={Clock}
      />

      {/* Domain breakdown */}
      {report.domain_breakdown && (
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-2 mt-1">Domain Breakdown</p>
          <div className="space-y-2">
            {Object.entries(report.domain_breakdown).map(([domain, acc]) => (
              <div key={domain} className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500 w-8">{domain}</span>
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={clsx('h-full rounded-full transition-all', DOMAIN_COLORS[domain] || 'bg-slate-400')}
                    style={{ width: `${acc}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-slate-600 w-10 text-right">{acc}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="text-xs text-slate-400 pt-1 border-t border-slate-100">
        Generated: {new Date(report.timestamp).toLocaleString()}
      </p>
    </div>
  );
}
