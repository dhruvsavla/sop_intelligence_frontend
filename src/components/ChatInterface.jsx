import { useEffect, useRef, useState } from 'react';
import { Send, Trash2, Library, Zap, ArrowRight, BookOpen } from 'lucide-react';
import { MessageBubble } from './MessageBubble';
import { DomainFilter } from './DomainFilter';

const EXAMPLE_QUESTIONS = [
  { q: 'What is the required timeframe for reporting a SUSAR to competent authorities?', domain: 'PV' },
  { q: 'How must errors be corrected in a GLP laboratory notebook?', domain: 'GLP' },
  { q: 'What ALCOA+ principles apply to electronic data entries?', domain: 'DI' },
];

const DOMAIN_CHIPS = {
  GMP: 'bg-blue-50 text-blue-700 border-blue-200',
  GCP: 'bg-violet-50 text-violet-700 border-violet-200',
  GLP: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  PV:  'bg-amber-50 text-amber-700 border-amber-200',
  DI:  'bg-cyan-50 text-cyan-700 border-cyan-200',
};

function WelcomeScreen({ onExampleClick }) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-8 py-10 animate-fade-in">
      {/* Hero */}
      <div className="text-center mb-8">
        <div className="relative w-16 h-16 mx-auto mb-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pharma-primary to-blue-600
                          flex items-center justify-center shadow-xl">
            <Zap className="h-8 w-8 text-white" />
          </div>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-white" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2 tracking-tight">
          Ask your SOP library anything
        </h2>
        <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
          AI-powered search across 50 GxP Standard Operating Procedures.
          Every answer is cited, version-aware, and confidence-scored.
        </p>
      </div>

      {/* Domain coverage */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {Object.entries(DOMAIN_CHIPS).map(([code, cls]) => (
          <span
            key={code}
            className={`text-xs font-bold px-3 py-1.5 rounded-lg border ${cls}`}
          >
            {code}
          </span>
        ))}
      </div>

      {/* Example questions */}
      <div className="w-full max-w-lg">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3 text-center">
          Try asking
        </p>
        <div className="space-y-2">
          {EXAMPLE_QUESTIONS.map(({ q }, i) => (
            <button
              key={i}
              onClick={() => onExampleClick(q)}
              className="w-full text-left px-4 py-3.5 bg-white border border-slate-200 rounded-xl
                         text-sm text-slate-700 hover:border-pharma-primary hover:shadow-md
                         hover:text-pharma-primary transition-all group flex items-center gap-3"
            >
              <span className="w-6 h-6 rounded-full bg-slate-100 group-hover:bg-blue-50
                              flex items-center justify-center text-xs font-bold text-slate-400
                              group-hover:text-pharma-primary transition-colors shrink-0">
                {i + 1}
              </span>
              <span className="flex-1 leading-snug">{q}</span>
              <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-pharma-primary
                                     group-hover:translate-x-0.5 transition-all shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function LoadingDots() {
  return (
    <div className="flex items-start gap-3 mb-5">
      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-pharma-primary to-blue-600
                      flex items-center justify-center shrink-0 shadow-sm">
        <BookOpen className="h-3.5 w-3.5 text-white" />
      </div>
      <div className="msg-assistant">
        <div className="flex items-center gap-2 py-0.5">
          <span className="text-xs text-slate-400">Searching SOPs</span>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 bg-pharma-accent rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ChatInterface({ domainFilter, setDomainFilter, sendMessage, messages, isLoading, clearChat, onOpenLibrary }) {
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = () => {
    const q = input.trim();
    if (!q || isLoading) return;
    setInput('');
    sendMessage(q);
  };

  const handleExampleClick = (q) => {
    setInput(q);
    textareaRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <main className="flex flex-col flex-1 min-w-0 h-screen bg-slate-50">
      {/* Top bar */}
      <header className="flex items-center justify-between px-6 py-3 bg-white border-b border-slate-200 shadow-sm shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pharma-primary to-blue-600
                          flex items-center justify-center">
            <BookOpen className="h-4 w-4 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-pharma-primary text-sm leading-none tracking-tight">SOPAssist</h1>
            <p className="text-xs text-slate-400 leading-none mt-0.5">
              Regulatory Q&A · GxP Compliant · Cited Answers
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <DomainFilter selected={domainFilter} onChange={setDomainFilter} />
          <div className="w-px h-5 bg-slate-200" />
          <button
            onClick={onOpenLibrary}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                       bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-600
                       hover:border-pharma-primary hover:text-pharma-primary hover:bg-blue-50/50 transition-all"
          >
            <Library className="h-3.5 w-3.5" />
            SOP Library
          </button>
          {messages.length > 0 && (
            <button
              onClick={clearChat}
              className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
              title="Clear chat"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </header>

      {/* Message thread */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {messages.length === 0 ? (
          <WelcomeScreen onExampleClick={handleExampleClick} />
        ) : (
          <>
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {isLoading && <LoadingDots />}
            <div ref={bottomRef} />
          </>
        )}
      </div>

      {/* Input area */}
      <div className="shrink-0 px-6 py-4 bg-white border-t border-slate-200">
        <div className="flex gap-2 items-end">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question about your SOPs... (Enter to send, Shift+Enter for newline)"
            rows={1}
            className="flex-1 resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm
                       bg-slate-50 focus:bg-white focus:outline-none focus:border-pharma-primary
                       focus:ring-2 focus:ring-pharma-primary/10 transition-all
                       placeholder:text-slate-400 max-h-32 overflow-y-auto"
            style={{ minHeight: '48px' }}
            onInput={(e) => {
              e.target.style.height = 'auto';
              e.target.style.height = Math.min(e.target.scrollHeight, 128) + 'px';
            }}
            disabled={isLoading}
          />
          <button
            onClick={handleSubmit}
            disabled={!input.trim() || isLoading}
            className="p-3 rounded-xl bg-gradient-to-br from-pharma-primary to-blue-700 text-white
                       hover:opacity-90 shadow-md hover:shadow-lg
                       disabled:opacity-40 disabled:cursor-not-allowed transition-all shrink-0"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="text-xs text-slate-400 mt-2 text-center">
          Answers cite specific SOP sections and versions. Always verify with your Quality team.
        </p>
      </div>
    </main>
  );
}
