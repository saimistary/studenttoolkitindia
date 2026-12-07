import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Plus,
  Printer,
  RotateCcw,
  Settings2,
  Trash2,
} from 'lucide-react';
import { ToolLayout } from '@/components/common/ToolLayout';
import {
  calculateMarksSummary,
  type MarksConfig,
  type MarksSubjectInput,
} from '@/utils/calculations';

function createInitialSubjects(): MarksSubjectInput[] {
  return [
    {
      id: '1',
      name: '',
      theoryObtained: '',
      theoryMax: '',
      practicalObtained: '',
      practicalMax: '',
      internalObtained: '',
      internalMax: '',
    },
    {
      id: '2',
      name: '',
      theoryObtained: '',
      theoryMax: '',
      practicalObtained: '',
      practicalMax: '',
      internalObtained: '',
      internalMax: '',
    },
  ];
}

const DEFAULT_CONFIG: MarksConfig = {
  includeTheory: true,
  includePractical: true,
  includeInternal: true,
  passingEnabled: false,
  minOverallPercent: 35,
  minSubjectPercent: 35,
};

export function MarksCalculatorPage() {
  const [subjects, setSubjects] = useState<MarksSubjectInput[]>(
    createInitialSubjects
  );
  const [config, setConfig] = useState<MarksConfig>(DEFAULT_CONFIG);
  const [copied, setCopied] = useState(false);

  const summary = useMemo(
    () => calculateMarksSummary(subjects, config),
    [subjects, config]
  );

  const updateSubject = (
    id: string,
    field: keyof Omit<MarksSubjectInput, 'id'>,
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
        name: '',
        theoryObtained: '',
        theoryMax: '',
        practicalObtained: '',
        practicalMax: '',
        internalObtained: '',
        internalMax: '',
      },
    ]);
  };

  const removeSubject = (id: string) => {
    if (subjects.length <= 1) return;
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  };

  const handleReset = () => {
    setSubjects(createInitialSubjects());
    setConfig(DEFAULT_CONFIG);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (summary.grandMaximum <= 0) return;
    const lines = summary.subjects
      .filter((s) => !s.error && s.maximumTotal > 0)
      .map(
      (s) =>
        `${s.name}: ${s.obtainedTotal}/${s.maximumTotal} (${s.percentage.toFixed(2)}%)`
    );
    const text = [
      'Student Toolkit India — Detailed Marks Summary',
      ...lines,
      `Grand Total: ${summary.grandObtained}/${summary.grandMaximum}`,
      `Overall Percentage: ${summary.overallPercentage.toFixed(2)}%`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <ToolLayout toolId="marks-calculator">
      <div className="space-y-6">
        <section className="no-print rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Settings2 className="h-4 w-4 text-blue-600" />
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900">
                Assessment Structure &amp; Optional Passing Criteria
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-700">
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={config.includeTheory}
                  onChange={(e) =>
                    setConfig((c) => ({ ...c, includeTheory: e.target.checked }))
                  }
                  className="h-4 w-4 rounded border-slate-300 text-blue-600"
                />
                Theory
              </label>
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={config.includePractical}
                  onChange={(e) =>
                    setConfig((c) => ({
                      ...c,
                      includePractical: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 rounded border-slate-300 text-blue-600"
                />
                Practical
              </label>
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={config.includeInternal}
                  onChange={(e) =>
                    setConfig((c) => ({
                      ...c,
                      includeInternal: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 rounded border-slate-300 text-blue-600"
                />
                Internal Assessment
              </label>
            </div>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-4">
            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800">
                <input
                  type="checkbox"
                  checked={config.passingEnabled}
                  onChange={(e) =>
                    setConfig((c) => ({
                      ...c,
                      passingEnabled: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 rounded border-slate-300 text-blue-600"
                />
                Configure Optional Passing Criteria (Only applied if you provide
                your board/college threshold)
              </label>

              {config.passingEnabled && (
                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <label className="flex items-center gap-1.5 text-slate-600">
                    Min Subject %:
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={config.minSubjectPercent}
                      onChange={(e) =>
                        setConfig((c) => ({
                          ...c,
                          minSubjectPercent: Number(e.target.value) || 0,
                        }))
                      }
                      className="w-16 rounded-lg border border-slate-200 bg-white px-2 py-1 font-mono text-slate-900"
                    />
                  </label>
                  <label className="flex items-center gap-1.5 text-slate-600">
                    Min Overall %:
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={config.minOverallPercent}
                      onChange={(e) =>
                        setConfig((c) => ({
                          ...c,
                          minOverallPercent: Number(e.target.value) || 0,
                        }))
                      }
                      className="w-16 rounded-lg border border-slate-200 bg-white px-2 py-1 font-mono text-slate-900"
                    />
                  </label>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Subject-Wise Marks Breakdown
            </h2>
            <div className="no-print flex items-center gap-2">
              <button
                type="button"
                onClick={addSubject}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                Add Subject
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {subjects.map((subj, idx) => {
              const res = summary.subjects[idx];
              return (
                <div
                  key={subj.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <input
                      type="text"
                      value={subj.name}
                      onChange={(e) =>
                        updateSubject(subj.id, 'name', e.target.value)
                      }
                      placeholder={`Subject ${idx + 1}`}
                      aria-label={`Subject ${idx + 1} name`}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-900 focus:border-blue-500 focus:outline-none sm:w-64"
                    />

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-slate-900">
                        {res && !res.error && res.maximumTotal > 0
                          ? `${res.obtainedTotal} / ${res.maximumTotal} (${res.percentage.toFixed(2)}%)`
                          : '—'}
                      </span>
                      {config.passingEnabled &&
                        res &&
                        !res.error &&
                        res.passedSubject !== undefined && (
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              res.passedSubject
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-rose-50 text-rose-700'
                            }`}
                          >
                            {res.passedSubject ? 'Meets Criteria' : 'Below Criteria'}
                          </span>
                        )}
                      <button
                        type="button"
                        onClick={() => removeSubject(subj.id)}
                        disabled={subjects.length <= 1}
                        aria-label={`Remove ${subj.name || `Subject ${idx + 1}`}`}
                        className="no-print rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-30"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {config.includeTheory && (
                      <div className="rounded-lg border border-slate-200/80 bg-white p-2.5">
                        <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Theory (Obtained / Max)
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="number"
                            step="any"
                            min="0"
                            value={subj.theoryObtained}
                            onChange={(e) =>
                              updateSubject(
                                subj.id,
                                'theoryObtained',
                                e.target.value
                              )
                            }
                            placeholder="Obt"
                            aria-label={`${subj.name} theory obtained`}
                            className="w-full rounded border border-slate-200 px-2 py-1 font-mono text-sm"
                          />
                          <input
                            type="number"
                            step="any"
                            min="0"
                            value={subj.theoryMax}
                            onChange={(e) =>
                              updateSubject(subj.id, 'theoryMax', e.target.value)
                            }
                            placeholder="Max"
                            aria-label={`${subj.name} theory maximum`}
                            className="w-full rounded border border-slate-200 px-2 py-1 font-mono text-sm"
                          />
                        </div>
                      </div>
                    )}

                    {config.includePractical && (
                      <div className="rounded-lg border border-slate-200/80 bg-white p-2.5">
                        <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Practical (Obtained / Max)
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="number"
                            step="any"
                            min="0"
                            value={subj.practicalObtained}
                            onChange={(e) =>
                              updateSubject(
                                subj.id,
                                'practicalObtained',
                                e.target.value
                              )
                            }
                            placeholder="Obt"
                            aria-label={`${subj.name} practical obtained`}
                            className="w-full rounded border border-slate-200 px-2 py-1 font-mono text-sm"
                          />
                          <input
                            type="number"
                            step="any"
                            min="0"
                            value={subj.practicalMax}
                            onChange={(e) =>
                              updateSubject(
                                subj.id,
                                'practicalMax',
                                e.target.value
                              )
                            }
                            placeholder="Max"
                            aria-label={`${subj.name} practical maximum`}
                            className="w-full rounded border border-slate-200 px-2 py-1 font-mono text-sm"
                          />
                        </div>
                      </div>
                    )}

                    {config.includeInternal && (
                      <div className="rounded-lg border border-slate-200/80 bg-white p-2.5">
                        <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Internal (Obtained / Max)
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="number"
                            step="any"
                            min="0"
                            value={subj.internalObtained}
                            onChange={(e) =>
                              updateSubject(
                                subj.id,
                                'internalObtained',
                                e.target.value
                              )
                            }
                            placeholder="Obt"
                            aria-label={`${subj.name} internal obtained`}
                            className="w-full rounded border border-slate-200 px-2 py-1 font-mono text-sm"
                          />
                          <input
                            type="number"
                            step="any"
                            min="0"
                            value={subj.internalMax}
                            onChange={(e) =>
                              updateSubject(
                                subj.id,
                                'internalMax',
                                e.target.value
                              )
                            }
                            placeholder="Max"
                            aria-label={`${subj.name} internal maximum`}
                            className="w-full rounded border border-slate-200 px-2 py-1 font-mono text-sm"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {res?.error && (
                    <p className="mt-2 text-xs font-medium text-rose-600">
                      {res.error}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="print-only-clean rounded-2xl border border-slate-200 bg-gradient-to-r from-sky-50/80 via-white to-blue-50/70 p-6 shadow-xs">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Total Marks
                </div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
                  {summary.grandObtained} / {summary.grandMaximum}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Overall Percentage
                </div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-blue-600">
                  {summary.overallPercentage.toFixed(2)}%
                </div>
              </div>
              {config.passingEnabled && summary.overallPassed !== undefined && (
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Custom Criteria Status
                  </div>
                  <div
                    className={`mt-1 inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                      summary.overallPassed
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {summary.overallPassed
                      ? 'Meets Configured Criteria'
                      : 'Below Configured Criteria'}
                  </div>
                </div>
              )}
            </div>

            <div className="no-print flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopy}
                disabled={summary.grandMaximum <= 0}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Summary
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                disabled={summary.grandMaximum <= 0}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Printer className="h-4 w-4" />
                Print
              </button>
            </div>
          </div>
        </section>
      </div>
    </ToolLayout>
  );
}
