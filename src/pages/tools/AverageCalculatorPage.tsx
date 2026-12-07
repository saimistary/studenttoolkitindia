import { useMemo, useState } from 'react';
import { ToolLayout } from '@/components/common/ToolLayout';
import { calculateAverageStats } from '@/utils/calculations';

export function AverageCalculatorPage() {
  const [rawInput, setRawInput] = useState('');

  const { numbers, stats } = useMemo(() => {
    const tokens = rawInput
      .split(/[\s,;]+/)
      .map((t) => t.trim())
      .filter(Boolean);
    const parsed = tokens.map(Number).filter((n) => !Number.isNaN(n));
    return { numbers: parsed, stats: calculateAverageStats(parsed) };
  }, [rawInput]);

  return (
    <ToolLayout toolId="average-calculator">
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Enter Numbers or Scores
            </h2>
            <button
              type="button"
              onClick={() => setRawInput('')}
              className="text-xs font-semibold text-slate-500 hover:text-rose-600"
            >
              Clear
            </button>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Separate values with commas, spaces, or line breaks.
          </p>
          <textarea
            rows={7}
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            placeholder="e.g. 82, 91, 76, 88, 95"
            aria-label="Numbers list"
            className="mt-3 w-full rounded-xl border border-slate-200 bg-white p-3.5 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
          />
          <p className="mt-2 text-xs text-slate-500">
            Parsed {numbers.length} valid number(s).
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Statistical Summary
          </h2>
          {!stats ? (
            <p className="mt-4 text-sm text-slate-500">
              Enter at least one number to see mean, median, mode, and range.
            </p>
          ) : (
            <dl className="mt-4 grid grid-cols-2 gap-4">
              {[
                ['Arithmetic Mean', stats.mean.toFixed(2)],
                ['Median', stats.median.toFixed(2)],
                [
                  'Mode',
                  stats.modes.length > 0 ? stats.modes.join(', ') : 'No repeat',
                ],
                ['Sum', Number(stats.sum.toFixed(4)).toString()],
                ['Count', String(stats.count)],
                ['Range (Max − Min)', Number(stats.range.toFixed(4)).toString()],
                ['Minimum', String(stats.min)],
                ['Maximum', String(stats.max)],
              ].map(([label, val]) => (
                <div
                  key={label}
                  className="rounded-xl bg-slate-50 p-3.5"
                >
                  <dt className="text-xs font-medium text-slate-500">
                    {label}
                  </dt>
                  <dd className="mt-1 font-mono text-lg font-bold text-slate-900">
                    {val}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </section>
      </div>
    </ToolLayout>
  );
}
