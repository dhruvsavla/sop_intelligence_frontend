import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { BookOpen, AlertCircle, FileText } from 'lucide-react';
import { CitationBadge } from './CitationBadge';
import { ConfidenceMeter } from './ConfidenceMeter';
import { EscalationBanner } from './EscalationBanner';

// Regex to detect inline SOP citations like [SOP-GCP-002 v2.4, Section 2.0]
const CITATION_SPLIT_RE = /(\[SOP-[A-Z]+-\d+\s+v[\d.]+,\s+Section\s+[\d.]+\])/g;
const CITATION_TEST_RE  = /^\[SOP-[A-Z]+-\d+\s+v[\d.]+,\s+Section\s+[\d.]+\]$/;

function InlineCitation({ text }) {
  return (
    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-xs
                     font-mono font-semibold bg-blue-50 border border-blue-200 text-blue-700
                     align-middle mx-0.5 leading-none">
      <FileText className="h-2.5 w-2.5 opacity-60 shrink-0" />
      {text}
    </span>
  );
}

function processText(text) {
  if (typeof text !== 'string') return text;
  const parts = text.split(CITATION_SPLIT_RE);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    CITATION_TEST_RE.test(part)
      ? <InlineCitation key={i} text={part} />
      : part
  );
}

// Recursively process ReactMarkdown children to style inline citations
function processChildren(children) {
  if (!children) return children;
  if (typeof children === 'string') return processText(children);
  if (Array.isArray(children)) return children.map((c, i) =>
    typeof c === 'string' ? <span key={i}>{processText(c)}</span> : c
  );
  return children;
}

const MD_COMPONENTS = {
  h1: ({ children }) => (
    <div className="mt-2 mb-4">
      <h1 className="text-base font-bold text-pharma-primary leading-snug">
        {children}
      </h1>
      <div className="mt-1.5 h-px bg-gradient-to-r from-pharma-primary/30 to-transparent" />
    </div>
  ),
  h2: ({ children }) => (
    <div className="mt-5 mb-2">
      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase
                       tracking-widest text-slate-500">
        <span className="w-3 h-px bg-slate-400 inline-block" />
        {children}
      </span>
    </div>
  ),
  h3: ({ children }) => (
    <h3 className="mt-4 mb-1.5 text-sm font-bold text-slate-700">{children}</h3>
  ),
  h4: ({ children }) => (
    <h4 className="mt-3 mb-1 text-xs font-bold text-slate-600 uppercase tracking-wide">
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p className="text-sm text-slate-700 leading-relaxed mb-2.5">
      {processChildren(children)}
    </p>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-pharma-primary">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="italic text-slate-600">{children}</em>
  ),
  ul: ({ children }) => (
    <ul className="mb-3 space-y-1 pl-0">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-3 space-y-1.5 pl-0 counter-reset-list">{children}</ol>
  ),
  li: ({ children, ordered }) => (
    <li className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-pharma-primary/40 shrink-0" />
      <span className="flex-1">{processChildren(children)}</span>
    </li>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-amber-400 bg-amber-50 pl-3 py-2 my-3
                           rounded-r-lg text-sm text-amber-800">
      {children}
    </blockquote>
  ),
  code: ({ inline, children }) =>
    inline ? (
      <code className="bg-slate-100 text-pharma-primary px-1.5 py-0.5 rounded text-xs font-mono">
        {children}
      </code>
    ) : (
      <pre className="bg-slate-900 text-slate-100 p-3 rounded-lg overflow-x-auto text-xs font-mono my-3">
        <code>{children}</code>
      </pre>
    ),
  hr: () => <hr className="border-slate-200 my-4" />,
  table: ({ children }) => (
    <div className="overflow-x-auto my-3 rounded-xl border border-slate-200 shadow-sm">
      <table className="min-w-full text-xs">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead style={{ background: 'linear-gradient(135deg, #1e3a5f, #2563eb)' }} className="text-white">
      {children}
    </thead>
  ),
  th: ({ children }) => (
    <th className="px-4 py-2.5 text-left text-xs font-semibold whitespace-nowrap">{children}</th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-2.5 border-t border-slate-100 align-top text-slate-700 text-xs">
      {processChildren(children)}
    </td>
  ),
  tr: ({ children }) => <tr className="even:bg-slate-50">{children}</tr>,
};

function AssistantAvatar() {
  return (
    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-pharma-primary to-blue-600
                    flex items-center justify-center shrink-0 shadow-sm mt-0.5">
      <BookOpen className="h-3.5 w-3.5 text-white" />
    </div>
  );
}

export function MessageBubble({ message }) {
  if (message.type === 'user') {
    return (
      <div className="flex justify-end mb-5 animate-fade-in">
        <div className="msg-user">
          <p className="text-sm leading-relaxed">{message.content}</p>
        </div>
      </div>
    );
  }

  if (message.type === 'error') {
    return (
      <div className="flex items-start gap-3 mb-5 animate-fade-in">
        <div className="w-7 h-7 rounded-lg bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
          <AlertCircle className="h-3.5 w-3.5 text-red-500" />
        </div>
        <div className="bg-red-50 border border-red-200 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%] shadow-sm">
          <p className="text-sm text-red-700">{message.content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 mb-5 animate-slide-up">
      <AssistantAvatar />

      <div className="msg-assistant">
        {/* Markdown answer */}
        <div className="max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={MD_COMPONENTS}>
            {message.content}
          </ReactMarkdown>
        </div>

        {/* Citations */}
        {message.citations?.length > 0 && (
          <div className="mt-4 pt-3 border-t border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
              Sources
            </p>
            <div className="flex flex-wrap gap-1.5">
              {message.citations.map((citation) => {
                const chunk = message.retrieved_chunks?.find((c) => c.citation === citation);
                return (
                  <CitationBadge
                    key={citation}
                    citation={citation}
                    sopTitle={chunk?.sop_title}
                    effectiveDate={chunk?.effective_date}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* Confidence */}
        {message.confidence_score !== undefined && (
          <ConfidenceMeter
            score={message.confidence_score}
            level={message.confidence_level}
          />
        )}

        {/* Escalation */}
        {message.escalated && (
          <EscalationBanner reason={message.escalation_reason} />
        )}

        {/* Footer */}
        {message.processing_time_ms && (
          <p className="mt-3 text-xs text-slate-400 border-t border-slate-50 pt-2">
            Processed in {(message.processing_time_ms / 1000).toFixed(1)}s
          </p>
        )}
      </div>
    </div>
  );
}
