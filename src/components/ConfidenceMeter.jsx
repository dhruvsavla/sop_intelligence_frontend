import clsx from 'clsx';

const CONFIG = {
  HIGH:   { bar: 'bg-emerald-500', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', label: 'High Confidence' },
  MEDIUM: { bar: 'bg-amber-400',   bg: 'bg-amber-50',   text: 'text-amber-700',   border: 'border-amber-200',   label: 'Medium Confidence' },
  LOW:    { bar: 'bg-red-500',     bg: 'bg-red-50',     text: 'text-red-700',     border: 'border-red-200',     label: 'Low Confidence' },
};

export function ConfidenceMeter({ score, level }) {
  const pct = Math.round((score || 0) * 100);
  const cfg = CONFIG[level] || CONFIG.MEDIUM;

  return (
    <div className={clsx('mt-3 flex items-center gap-3 px-3 py-2 rounded-lg border', cfg.bg, cfg.border)}>
      {/* Bar */}
      <div className="flex-1 h-1.5 bg-white/60 rounded-full overflow-hidden">
        <div
          className={clsx('h-full rounded-full transition-all duration-700', cfg.bar)}
          style={{ width: `${pct}%` }}
        />
      </div>
      {/* Label */}
      <span className={clsx('text-xs font-semibold whitespace-nowrap shrink-0', cfg.text)}>
        {pct}% · {cfg.label}
      </span>
    </div>
  );
}
