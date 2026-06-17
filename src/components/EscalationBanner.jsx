import { AlertTriangle } from 'lucide-react';

export function EscalationBanner({ reason }) {
  return (
    <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-amber-100 border-b border-amber-200">
        <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
        <p className="text-sm font-bold text-amber-800">Quality Team Review Recommended</p>
      </div>
      {reason && (
        <div className="px-4 py-3">
          <p className="text-xs text-amber-700 leading-relaxed">{reason}</p>
        </div>
      )}
    </div>
  );
}
