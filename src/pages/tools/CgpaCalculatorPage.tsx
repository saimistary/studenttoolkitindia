import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { ToolLayout } from '@/components/common/ToolLayout';
import {
  calculateCgpaSummary,
  type CgpaSubject,
} from '@/utils/calculations';

function createInitialCgpaSubjects(): CgpaSubject[] {
  return [
    { id: '1', name: '', gradePoint: '', credits: '' },
    { id: '2', name: '', gradePoint: '', credits: '' },
    { id: '3', name: '', gradePoint: '', credits: '' },
  ];
}

export function CgpaCalculatorPage() {
  const [subjects, setSubjects] = useState<CgpaSubject[]>(
    createInitialCgpaSubjects
  );
  const [mode, setMode] = useState<'weighted' | 'simple'>('weighted');
  const [maxScale, setMaxScale] = useState<number>(10);
  const [conversionEnabled, setConversionEnabled] = useState<boolean>(false);
  const [conversionMultiplier, setConversionMultiplier] = useState<string>('');
  const [conversionOffset, setConversionOffset] = useState<string>('0');
  const [copied, setCopied] = useState(false);

  const multiplierNum = Number(conversionMultiplier) || 0;
  const offsetNum = Number(conversionOffset) || 0;

  const summary = useMemo(
    () =>
      calculateCgpaSummary(
        subjects,
        mode,
        maxScale,
        conversionEnabled,
        multiplierNum,
        offsetNum
      ),
    [subjects, mode, maxScale, conversionEnabled, multiplierNum, offsetNum]
  );

  const handleFieldChange = (
    id: string,
    field: keyof Omit<CgpaSubject, 'id'>,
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
        name: `Subject / Semester ${prev.length + 1}`,
        gradePoint: '',
        credits: '3',
      },
    ]);
  };

  const removeSubject = (id: string) => {
    if (subjects.length <= 1) return;
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  };

  const handleReset = () => {
    setSubjects(createInitialCgpaSubjects());
    setCopied(false);
  };

  const handleCopy = async () => {
    if (summary.validSubjects === 0) return;
    const lines = [
      `CGPA (${mode === 'weighted' ? 'Credit-Weighted' : 'Simple Average'}): ${summary.cgpa.toFixed(2)} / ${maxScale}`,
    ];
    if (mode === 'weighted') {
      lines.push(`Total Credits: ${summary.totalCredits}`);
    }
    if (conversionEnabled && summary.convertedPercentage !== null) {
      lines.push(
        `Estimated Percentage ((CGPA - ${offsetNum}) × ${multiplierNum}): ${summary.convertedPercentage.toFixed(2)}% (Institution-dependent)`
      );
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <ToolLayout toolId="cgpa-calculator">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMode('weighted')}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    mode === 'weighted'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Credit-Weighted CGPA
                </button>
                <button
                  type="button"
                  onClick={() => setMode('simple')}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    mode === 'simple'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Simple Average Grade Point
                </button>
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="grade-scale"
                  className="text-xs font-medium text-slate-600"
                >
                  Scale:
                </label>
                <select
                  id="grade-scale"
                  value={maxScale}
                  onChange={(e) => setMaxScale(Number(e.target.value))}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800"
                >
                  <option value={10}>10-Point Scale</option>
                  <option value={4}>4-Point Scale</option>
                </select>
              </div>
            </div>

            <div className="space-y-3">
              {subjects.map((subj, idx) => {
                const err = summary.errors[subj.id];
                return (
                  <div
                    key={subj.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-3"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center">
                      <div
                        className={
                          mode === 'weighted' ? 'sm:col-span-5' : 'sm:col-span-7'
                        }
                      >
                        <label className="mb-1 block text-xs font-medium text-slate-500 sm:hidden">
                          Subject / Course
                        </label>
                        <input
                          type="text"
                          value={subj.name}
                          onChange={(e) =>
                            handleFieldChange(subj.id, 'name', e.target.value)
                          }
                          placeholder={`Subject ${idx + 1}`}
                          aria-label={`Subject ${idx + 1} name`}
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                        />
                      </div>

                      <div
                        className={
                          mode === 'weighted' ? 'sm:col-span-3' : 'sm:col-span-4'
                        }
                      >
                        <label className="mb-1 block text-xs font-medium text-slate-500 sm:hidden">
                          Grade Point (0–{maxScale})
                        </label>
                        <input
                          type="number"
                          step="any"
                          min="0"
                          max={maxScale}
                          value={subj.gradePoint}
                          onChange={(e) =>
                            handleFieldChange(
                              subj.id,
                              'gradePoint',
                              e.target.value
                            )
                          }
                          placeholder={`Grade (0-${maxScale})`}
                          aria-label={`Grade point for ${subj.name || `Subject ${idx + 1}`}`}
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                        />
                      </div>

                      {mode === 'weighted' && (
                        <div className="sm:col-span-3">
                          <label className="mb-1 block text-xs font-medium text-slate-500 sm:hidden">
                            Credits
                          </label>
                          <input
                            type="number"
                            step="any"
                            min="0.5"
                            value={subj.credits}
                            onChange={(e) =>
                              handleFieldChange(
                                subj.id,
                                'credits',
                                e.target.value
                              )
                            }
                            placeholder="Credits"
                            aria-label={`Credits for ${subj.name || `Subject ${idx + 1}`}`}
                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                          />
                        </div>
                      )}

                      <div className="flex justify-end sm:col-span-1">
                        <button
                          type="button"
                          onClick={() => removeSubject(subj.id)}
                          disabled={subjects.length <= 1}
                          aria-label={`Remove ${subj.name || `Subject ${idx + 1}`}`}
                          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 disabled:opacity-30"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {err && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600">
                        {err}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={addSubject}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                Add Subject / Semester
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  Optional CGPA to Percentage Conversion
                </h2>
                <p className="text-xs text-slate-500">
                  Institution-dependent — edit the formula to match your
                  university or board ordinance.
                </p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={conversionEnabled}
                  onChange={(e) => setConversionEnabled(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                Enable Conversion
              </label>
            </div>

            {conversionEnabled && (
              <div className="mt-4 space-y-4">
                <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-900">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      <strong>Institution-Dependent Formula:</strong> No single
                      universal CGPA-to-percentage formula applies across all
                      Indian boards and universities. Customize the multiplier
                      and offset below according to your official marksheet or
                      university conversion rule.
                    </span>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="conv-multiplier"
                      className="mb-1 block text-xs font-semibold text-slate-700"
                    >
                      Conversion Multiplier (Factor)
                    </label>
                    <input
                      id="conv-multiplier"
                      type="number"
                      step="any"
                      value={conversionMultiplier}
                      onChange={(e) => setConversionMultiplier(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="conv-offset"
                      className="mb-1 block text-xs font-semibold text-slate-700"
                    >
                      Offset Subtracted Before Multiplying (Default 0)
                    </label>
                    <input
                      id="conv-offset"
                      type="number"
                      step="any"
                      value={conversionOffset}
                      onChange={(e) => setConversionOffset(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-medium text-slate-500">
                    Common Examples (Verify Yours):
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setConversionOffset('0');
                      setConversionMultiplier('9.5');
                    }}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50"
                  >
                    CGPA × 9.5
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConversionOffset('0');
                      setConversionMultiplier('10');
                    }}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50"
                  >
                    CGPA × 10
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConversionOffset('0.75');
                      setConversionMultiplier('10');
                    }}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50"
                  >
                    (CGPA − 0.75) × 10
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConversionOffset('0.5');
                      setConversionMultiplier('10');
                    }}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50"
                  >
                    (CGPA − 0.5) × 10
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>

        <aside className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-gradient-to-b from-indigo-50/70 to-white p-6 shadow-xs">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Calculated CGPA
            </span>
            <div className="mt-3 flex items-baseline gap-2">
              <span
                data-testid="calculated-cgpa"
                className="font-display text-4xl font-extrabold tabular-nums text-slate-900"
              >
                {summary.validSubjects > 0 ? summary.cgpa.toFixed(2) : '0.00'}
              </span>
              <span className="text-sm font-medium text-slate-500">
                / {maxScale}.0
              </span>
            </div>

            <dl className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">Mode</dt>
                <dd className="font-semibold text-slate-900">
                  {mode === 'weighted' ? 'Credit-Weighted' : 'Simple Average'}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">
                  Entries Counted
                </dt>
                <dd className="font-mono font-bold text-slate-900">
                  {summary.validSubjects}
                </dd>
              </div>
              {mode === 'weighted' && (
                <div className="flex items-center justify-between">
                  <dt className="text-slate-600">
                    Total Credits
                  </dt>
                  <dd className="font-mono font-bold text-slate-900">
                    {summary.totalCredits}
                  </dd>
                </div>
              )}
              {conversionEnabled && summary.convertedPercentage !== null && (
                <div className="rounded-xl bg-white/90 p-3.5 shadow-2xs ring-1 ring-slate-200">
                  <dt className="text-xs font-medium text-slate-500">
                    Indicative Percentage (Institution-Dependent)
                  </dt>
                  <dd
                    data-testid="cgpa-converted-percentage"
                    className="mt-1 font-mono text-2xl font-extrabold text-blue-600"
                  >
                    {summary.convertedPercentage.toFixed(2)}%
                  </dd>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Formula: ({summary.cgpa.toFixed(2)} − {offsetNum}) ×{' '}
                    {multiplierNum}
                  </p>
                </div>
              )}
            </dl>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            disabled={summary.validSubjects === 0}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                Copied CGPA Summary
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy CGPA Result
              </>
            )}
          </button>
        </aside>
      </div>
    </ToolLayout>
  );
}
