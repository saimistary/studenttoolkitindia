import { useMemo, useState } from 'react';
import { Check, Copy, Trash2 } from 'lucide-react';
import { ToolLayout } from '@/components/common/ToolLayout';
import { analyzeText } from '@/utils/calculations';
import { MAX_WORD_COUNTER_CHARS } from '@/utils/security';

export function WordCounterPage() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => analyzeText(text), [text]);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <ToolLayout toolId="word-counter">
      <div className="space-y-6">
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            ['Words', stats.words],
            ['Characters', stats.characters],
            ['No Spaces', stats.charactersNoSpaces],
            ['Sentences', stats.sentences],
            ['Paragraphs', stats.paragraphs],
            ['Read Time', `${stats.readingTimeMinutes} min`],
          ].map(([label, val]) => (
            <div
              key={String(label)}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
            >
              <div className="text-xs font-semibold text-slate-500">{label}</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
                {val}
              </div>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-slate-900">
              Type or Paste Your Essay / Answer
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                disabled={!text}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copied ? 'Copied' : 'Copy Text'}
              </button>
              <button
                type="button"
                onClick={() => setText('')}
                disabled={!text}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-40"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear
              </button>
            </div>
          </div>

          <textarea
            rows={11}
            value={text}
            maxLength={MAX_WORD_COUNTER_CHARS}
            onChange={(e) =>
              setText(e.target.value.slice(0, MAX_WORD_COUNTER_CHARS))
            }
            placeholder="Start typing or paste your essay, SOP, assignment, or practice answer here..."
            aria-label="Essay or text input"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm leading-relaxed text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
          />

          {stats.topKeywords.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-slate-500">
                Top Keywords:
              </span>
              {stats.topKeywords.map((k) => (
                <span
                  key={k.word}
                  className="rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-700"
                >
                  {k.word} ({k.count})
                </span>
              ))}
            </div>
          )}
        </section>
      </div>
    </ToolLayout>
  );
}
