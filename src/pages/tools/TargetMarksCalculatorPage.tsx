import { useMemo, useState } from 'react';
import { ToolLayout } from '@/components/common/ToolLayout';
import { calculateTargetMarks } from '@/utils/calculations';

export function TargetMarksCalculatorPage() {
  const [obtainedSoFar, setObtainedSoFar] = useState('');
  const [maxSoFar, setMaxSoFar] = useState('');
  const [remainingMax, setRemainingMax] = useState('');
  const [targetPercent, setTargetPercent] = useState('');

  const hasInputs =
    obtainedSoFar.trim() !== '' &&
    maxSoFar.trim() !== '' &&
    remainingMax.trim() !== '' &&
    targetPercent.trim() !== '';

  const result = useMemo(
    () =>
      hasInputs
        ? calculateTargetMarks(
            Number(obtainedSoFar),
            Number(maxSoFar),
            Number(remainingMax),
            Number(targetPercent)
          )
        : null,
    [obtainedSoFar, maxSoFar, remainingMax, targetPercent, hasInputs]
  );

  return (
    <ToolLayout toolId="target-marks-calculator">
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Enter Current &amp; Remaining Marks
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="tm-obt"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Marks Obtained So Far
              </label>
              <input
                id="tm-obt"
                type="number"
                step="any"
                min="0"
                value={obtainedSoFar}
                onChange={(e) => setObtainedSoFar(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-base"
              />
            </div>

            <div>
              <label
                htmlFor="tm-max"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Maximum Marks Completed So Far
              </label>
              <input
                id="tm-max"
                type="number"
                step="any"
                min="0"
                value={maxSoFar}
                onChange={(e) => setMaxSoFar(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-base"
              />
            </div>

            <div>
              <label
                htmlFor="tm-rem"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Remaining Papers Maximum Marks
              </label>
              <input
                id="tm-rem"
                type="number"
                step="any"
                min="1"
                value={remainingMax}
                onChange={(e) => setRemainingMax(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-base"
              />
            </div>

            <div>
              <label
                htmlFor="tm-target"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Goal Overall Percentage (%)
              </label>
              <input
                id="tm-target"
                type="number"
                step="any"
                min="0"
                max="100"
                value={targetPercent}
                onChange={(e) => setTargetPercent(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-base"
              />
            </div>
          </div>
        </section>

        <section className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-gradient-to-b from-emerald-50/70 to-white p-6 shadow-xs">
          {!result ? (
            <p className="text-sm text-slate-500">
              Enter your current marks, remaining maximum marks, and target
              percentage to calculate the required score.
            </p>
          ) : !result.valid ? (
            <p className="text-sm font-semibold text-rose-600">
              {result.error}
            </p>
          ) : (
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Marks Needed in Remaining Exams
              </span>
              <div className="mt-2 font-display text-4xl font-extrabold tabular-nums text-slate-900">
                {Math.max(0, result.marksNeededInRemaining).toFixed(1)} /{' '}
                {remainingMax}
              </div>
              <p className="mt-1 font-mono text-sm font-semibold text-blue-600">
                ({Math.max(0, result.requiredPercentageInRemaining).toFixed(2)}%
                in remaining papers)
              </p>

              <div
                className={`mt-5 rounded-xl border p-4 text-sm ${
                  result.achievable
                    ? 'border-emerald-200 bg-emerald-50/80 text-emerald-900'
                    : 'border-amber-200 bg-amber-50/80 text-amber-900'
                }`}
              >
                {result.achievable ? (
                  <>
                    You need{' '}
                    <strong>
                      {Math.max(0, result.marksNeededInRemaining).toFixed(1)}
                    </strong>{' '}
                    more marks out of <strong>{remainingMax}</strong> to achieve{' '}
                    <strong>{targetPercent}%</strong> overall ({result.totalRequired.toFixed(1)} / {result.totalMax}).
                  </>
                ) : (
                  <>
                    Reaching {targetPercent}% requires more than {remainingMax}{' '}
                    marks in remaining papers. Even scoring 100% in the
                    remaining papers gives a maximum possible overall percentage
                    of{' '}
                    <strong>
                      {result.maxPossibleOverallPercentage.toFixed(2)}%
                    </strong>
                    .
                  </>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </ToolLayout>
  );
}
