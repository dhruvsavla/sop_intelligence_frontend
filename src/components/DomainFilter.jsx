import clsx from 'clsx';

const DOMAINS = [
  { value: null,  label: 'ALL' },
  { value: 'GMP', label: 'GMP' },
  { value: 'GCP', label: 'GCP' },
  { value: 'GLP', label: 'GLP' },
  { value: 'PV',  label: 'PV'  },
  { value: 'DI',  label: 'DI'  },
];

export function DomainFilter({ selected, onChange }) {
  return (
    <div className="flex flex-wrap gap-1">
      {DOMAINS.map((d) => (
        <button
          key={d.label}
          onClick={() => onChange(d.value)}
          className={clsx(
            'px-2.5 py-1 rounded-lg text-xs font-bold transition-all',
            selected === d.value
              ? 'bg-pharma-primary text-white shadow-sm'
              : 'bg-white text-pharma-muted border border-gray-200 hover:border-pharma-primary hover:text-pharma-primary'
          )}
        >
          {d.label}
        </button>
      ))}
    </div>
  );
}
