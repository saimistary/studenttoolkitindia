import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { ToolLayout } from '@/components/common/ToolLayout';
import {
  calculatePercentageSummary,
  type PercentageSubject,
} from '@/utils/calculations';

function createInitialSubjects(): PercentageSubject[] {
  return [
    { id: '1', name: '', obtained: '', maximum: '' },
    { id: '2', name: '', obtained: '', maximum: '' },
    { id: '3', name: '', obtained: '', maximum: '' },
  ];
}

export function PercentageCalculatorPage() {
  const [subjects, setSubjects] = useState<PercentageSubject[]>(
    createInitialSubjects
  );
  const [copied, setCopied] = useState(false);

  const summary = useMemo(
    () => calculatePercentageSummary(subjects),
    [subjects]
  );

  const handleChange = (
    id: string,
    field: keyof Omit<PercentageSubject, 'id'>,
    value: string
  ) => {
    setSubjects((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const addSubject = () => {
    setSubjects((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: `Subject ${prev.length + 1}`,
        obtained: '',
        maximum: '100',
      },
    ]);
  };

  const removeSubject = (id: string) => {
    if (subjects.length <= 1) return;
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  };

  const handleReset = () => {
    setSubjects(createInitialSubjects());
    setCopied(false);
  };

  const handleCopy = async () => {
    if (summary.validCount === 0) return;
    const lines = summary.subjects
      .filter((s) => !s.error)
      .map(
        (s) =>
          `${s.name}: ${s.obtained}/${s.maximum} (${s.percentage.toFixed(2)}%)`
      );
    const text = [
      'Student Toolkit India — Percentage Summary',
      ...lines,
      `Total: ${summary.totalObtained}/${summary.totalMaximum}`,
      `Overall Percentage: ${summary.overallPercentage.toFixed(2)}%`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <ToolLayout toolId="percentage-calculator">
      <div className="grid gap-6 lg:grid-cols-3">
        <section
          aria-label="Subject marks input"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-2"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Enter Subject Marks
              </h2>
              <p className="text-xs text-slate-500">
                Supports decimal marks. Formula: (Obtained ÷ Maximum) × 100
              </p>
            </div>
            <div className="no-print flex items-center gap-2">
              <button
                type="button"
                onClick={addSubject}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Subject
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="hidden grid-cols-12 gap-3 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500 sm:grid">
              <div className="col-span-4">Subject</div>
              <div className="col-span-3">Obtained Marks</div>
              <div className="col-span-3">Maximum Marks</div>
              <div className="col-span-2 text-right">Subject %</div>
            </div>

            {subjects.map((subj, idx) => {
              const res = summary.subjects[idx];
              const showInlineError = Boolean(
                res?.error && res.error !== 'Enter obtained marks'
              );

              return (
                <div
                  key={subj.id}
                  className="rounded-xl border border-slate-200/90 bg-slate-50/50 p-3"
                >
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center">
                    <div className="sm:col-span-4">
                      <label className="mb-1 block text-xs font-medium text-slate-500 sm:hidden">
                        Subject Name
                      </label>
                      <input
                        type="text"
                        value={subj.name}
                        onChange={(e) =>
                          handleChange(subj.id, 'name', e.target.value)
                        }
                        placeholder={`Subject ${idx + 1}`}
                        aria-label={`Subject ${idx + 1} name`}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:col-span-6 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-500 sm:hidden">
                          Obtained
                        </label>
                        <input
                          type="number"
                          step="any"
                          min="0"
                          value={subj.obtained}
                          onChange={(e) =>
                            handleChange(subj.id, 'obtained', e.target.value)
                          }
                          placeholder="e.g. 84.5"
                          aria-label={`Obtained marks for ${subj.name || `Subject ${idx + 1}`}`}
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-500 sm:hidden">
                          Maximum
                        </label>
                        <input
                          type="number"
                          step="any"
                          min="0.01"
                          value={subj.maximum}
                          onChange={(e) =>
                            handleChange(subj.id, 'maximum', e.target.value)
                          }
                          placeholder="100"
                          aria-label={`Maximum marks for ${subj.name || `Subject ${idx + 1}`}`}
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 sm:col-span-2 sm:justify-end">
                      <span className="font-mono text-sm font-semibold tabular-nums text-slate-800">
                        {!res?.error && subj.obtained.trim() !== ''
                          ? `${res.percentage.toFixed(2)}%`
                          : '—'}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeSubject(subj.id)}
                        disabled={subjects.length <= 1}
                        aria-label={`Remove ${subj.name || `Subject ${idx + 1}`}`}
                        className="no-print rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {showInlineError && (
                    <p
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-600"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{res.error}</span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <aside
          aria-label="Percentage result card"
          className="print-only-clean flex flex-col justify-between rounded-2xl border border-slate-200 bg-gradient-to-b from-blue-50/80 to-white p-6 shadow-xs"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Result Summary
            </span>
            <div className="mt-3 flex items-baseline gap-2">
              <span
                data-testid="overall-percentage"
                className="font-display text-4xl font-extrabold tabular-nums text-slate-900"
              >
                {summary.validCount > 0
                  ? `${summary.overallPercentage.toFixed(2)}%`
                  : '0.00%'}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {summary.validCount} subject(s) included
            </p>

            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-300"
                style={{
                  width: `${Math.min(100, Math.max(0, summary.overallPercentage))}%`,
                }}
              />
            </div>

            <dl className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">
                  Total Obtained Marks
                </dt>
                <dd
                  data-testid="total-obtained"
                  className="font-mono font-bold tabular-nums text-slate-900"
                >
                  {Number.isInteger(summary.totalObtained)
                    ? summary.totalObtained
                    : summary.totalObtained.toFixed(2)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">
                  Total Maximum Marks
                </dt>
                <dd
                  data-testid="total-maximum"
                  className="font-mono font-bold tabular-nums text-slate-900"
                >
                  {Number.isInteger(summary.totalMaximum)
                    ? summary.totalMaximum
                    : summary.totalMaximum.toFixed(2)}
                </dd>
              </div>
            </dl>

            {summary.hasErrors && (
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
                Some subject rows have validation errors and are excluded from
                the total until corrected.
              </div>
            )}
          </div>

          <div className="no-print mt-6 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              disabled={summary.validCount === 0}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  Copied Summary
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Result
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              disabled={summary.validCount === 0}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Printer className="h-4 w-4" />
              Print Result
            </button>
          </div>
        </aside>
      </div>
    </ToolLayout>
  );
}
