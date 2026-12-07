import { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { ToolLayout } from '@/components/common/ToolLayout';

interface GradeComponent {
  id: string;
  name: string;
  score: string;
  weight: string;
}

export function GradeCalculatorPage() {
  const [items, setItems] = useState<GradeComponent[]>([
    { id: '1', name: '', score: '', weight: '' },
    { id: '2', name: '', score: '', weight: '' },
  ]);
  const [targetGrade, setTargetGrade] = useState('');

  const summary = useMemo(() => {
    let weightedScoreSum = 0;
    let totalWeight = 0;

    for (const item of items) {
      const s = Number(item.score);
      const w = Number(item.weight);
      if (
        item.score.trim() === '' ||
        item.weight.trim() === '' ||
        Number.isNaN(s) ||
        Number.isNaN(w) ||
        w <= 0 ||
        s < 0
      ) {
        continue;
      }
      weightedScoreSum += s * w;
      totalWeight += w;
    }

    const currentWeightedAverage =
      totalWeight > 0 ? weightedScoreSum / totalWeight : 0;
    const remainingWeight = Math.max(0, 100 - totalWeight);
    const targetNum = Number(targetGrade) || 0;
    const neededOnRemaining =
      remainingWeight > 0
        ? (targetNum * 100 - weightedScoreSum) / remainingWeight
        : null;

    return {
      totalWeight,
      currentWeightedAverage,
      remainingWeight,
      neededOnRemaining,
    };
  }, [items, targetGrade]);

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: `${Date.now()}`,
        name: `Component ${prev.length + 1}`,
        score: '',
        weight: '10',
      },
    ]);
  };

  return (
    <ToolLayout toolId="grade-calculator">
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Coursework Components
            </h2>
            <button
              type="button"
              onClick={addItem}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" />
              Add Component
            </button>
          </div>

          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-5">
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) =>
                      setItems((prev) =>
                        prev.map((x) =>
                          x.id === item.id ? { ...x, name: e.target.value } : x
                        )
                      )
                    }
                    placeholder="Component name"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-3">
                  <input
                    type="number"
                    step="any"
                    min="0"
                    max="100"
                    value={item.score}
                    onChange={(e) =>
                      setItems((prev) =>
                        prev.map((x) =>
                          x.id === item.id ? { ...x, score: e.target.value } : x
                        )
                      )
                    }
                    placeholder="Score %"
                    aria-label={`${item.name} score percentage`}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm"
                  />
                </div>
                <div className="sm:col-span-3">
                  <input
                    type="number"
                    step="any"
                    min="0"
                    max="100"
                    value={item.weight}
                    onChange={(e) =>
                      setItems((prev) =>
                        prev.map((x) =>
                          x.id === item.id ? { ...x, weight: e.target.value } : x
                        )
                      )
                    }
                    placeholder="Weight %"
                    aria-label={`${item.name} weight percentage`}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm"
                  />
                </div>
                <div className="flex justify-end sm:col-span-1">
                  <button
                    type="button"
                    disabled={items.length <= 1}
                    onClick={() =>
                      setItems((prev) => prev.filter((x) => x.id !== item.id))
                    }
                    aria-label={`Remove ${item.name}`}
                    className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600 disabled:opacity-30"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
            <label
              htmlFor="target-grade"
              className="text-xs font-semibold text-slate-700"
            >
              Target Overall Course Grade (%):
            </label>
            <input
              id="target-grade"
              type="number"
              min="0"
              max="100"
              value={targetGrade}
              onChange={(e) => setTargetGrade(e.target.value)}
              className="w-24 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-sm"
            />
          </div>
        </section>

        <aside className="rounded-2xl border border-slate-200 bg-gradient-to-b from-indigo-50/70 to-white p-6 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Current Weighted Grade
          </span>
          <div className="mt-2 font-display text-4xl font-extrabold text-slate-900">
            {summary.currentWeightedAverage.toFixed(2)}%
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Based on {summary.totalWeight}% completed syllabus weight
          </p>

          {targetGrade.trim() !== '' &&
            summary.remainingWeight > 0 &&
            summary.neededOnRemaining !== null && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-white/90 p-4">
              <div className="text-xs font-medium text-slate-500">
                Remaining Weight: {summary.remainingWeight}%
              </div>
              <div className="mt-1 text-sm text-slate-700">
                To finish with <strong>{targetGrade}%</strong>, you need{' '}
                <strong className="font-mono text-blue-600">
                  {summary.neededOnRemaining.toFixed(2)}%
                </strong>{' '}
                across remaining assessments.
              </div>
            </div>
          )}
        </aside>
      </div>
    </ToolLayout>
  );
}
