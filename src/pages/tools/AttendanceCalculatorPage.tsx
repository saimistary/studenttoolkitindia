import { useMemo, useState } from 'react';
import { ToolLayout } from '@/components/common/ToolLayout';
import { calculateAttendance } from '@/utils/calculations';

export function AttendanceCalculatorPage() {
  const [attended, setAttended] = useState('');
  const [total, setTotal] = useState('');
  const [target, setTarget] = useState('');

  const hasInputs =
    attended.trim() !== '' && total.trim() !== '' && target.trim() !== '';

  const result = useMemo(
    () =>
      hasInputs
        ? calculateAttendance(Number(attended), Number(total), Number(target))
        : null,
    [attended, total, target, hasInputs]
  );

  return (
    <ToolLayout toolId="attendance-calculator">
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Enter Attendance Details
          </h2>
          <div className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="att-attended"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Classes Attended
              </label>
              <input
                id="att-attended"
                type="number"
                min="0"
                value={attended}
                onChange={(e) => setAttended(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-base text-slate-900 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="att-total"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Total Classes Conducted
              </label>
              <input
                id="att-total"
                type="number"
                min="1"
                value={total}
                onChange={(e) => setTotal(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-base text-slate-900 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="att-target"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Required Target Attendance (%)
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="att-target"
                  type="number"
                  min="1"
                  max="100"
                  step="any"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-base text-slate-900 focus:border-blue-500 focus:outline-none"
                />
                {[75, 80, 85].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setTarget(String(preset))}
                    className="shrink-0 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {preset}%
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-gradient-to-b from-cyan-50/70 to-white p-6 shadow-xs">
          {!result ? (
            <p className="text-sm text-slate-500">
              Enter classes attended, total classes, and your target percentage
              to calculate your attendance status.
            </p>
          ) : !result.valid ? (
            <p className="text-sm font-semibold text-rose-600">
              {result.error}
            </p>
          ) : (
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-700">
                Current Attendance
              </span>
              <div
                data-testid="attendance-percentage"
                className="mt-2 font-display text-4xl font-extrabold tabular-nums text-slate-900"
              >
                {result.currentPercentage.toFixed(2)}%
              </div>

              <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full rounded-full transition-all ${
                    result.status === 'below' ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${Math.min(100, result.currentPercentage)}%` }}
                />
              </div>

              <div className="mt-6 rounded-xl border border-slate-200 bg-white/90 p-4">
                {result.status === 'below' && (
                  <p className="text-sm text-slate-700">
                    {Number.isFinite(result.classesNeeded) ? (
                      <>
                        You need to attend{' '}
                        <strong className="font-mono text-lg text-blue-600">
                          {result.classesNeeded}
                        </strong>{' '}
                        consecutive class(es) without missing any to reach{' '}
                        <strong>{target}%</strong>.
                      </>
                    ) : (
                      'Cannot reach 100% after missing classes.'
                    )}
                  </p>
                )}
                {result.status === 'exact' && (
                  <p className="text-sm text-emerald-700">
                    You are right at your <strong>{target}%</strong> target!
                    Attend the next class to stay safe.
                  </p>
                )}
                {result.status === 'above' && (
                  <p className="text-sm text-slate-700">
                    You are above your target! You can miss up to{' '}
                    <strong className="font-mono text-lg text-emerald-600">
                      {result.classesCanMiss}
                    </strong>{' '}
                    upcoming class(es) and still stay at or above{' '}
                    <strong>{target}%</strong>.
                  </p>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </ToolLayout>
  );
}
