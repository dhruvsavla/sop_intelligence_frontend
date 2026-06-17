import { useState } from 'react';
import { FileText } from 'lucide-react';

export function CitationBadge({ citation, sopTitle, effectiveDate }) {
  const [hovered, setHovered] = useState(false);

  return (
    <span className="relative inline-block">
      <span
        className="citation-badge"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <FileText className="h-3 w-3 opacity-60 shrink-0" />
        {citation}
      </span>

      {hovered && (sopTitle || effectiveDate) && (
        <span className="absolute bottom-full left-0 mb-2 z-50 w-72 p-3
                         bg-slate-900 text-white rounded-xl shadow-xl
                         pointer-events-none border border-slate-700">
          {sopTitle && (
            <span className="block font-semibold text-xs leading-snug mb-1">{sopTitle}</span>
          )}
          {effectiveDate && (
            <span className="block text-slate-400 text-xs">Effective: {effectiveDate}</span>
          )}
          <span className="absolute top-full left-4 -translate-y-0 border-4 border-transparent
                           border-t-slate-900" />
        </span>
      )}
    </span>
  );
}
