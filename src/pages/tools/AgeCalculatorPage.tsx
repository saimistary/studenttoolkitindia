import { useMemo, useState } from 'react';
import { ToolLayout } from '@/components/common/ToolLayout';
import { calculateAge } from '@/utils/calculations';

function todayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

export function AgeCalculatorPage() {
  const [dob, setDob] = useState('');
  const [asOf, setAsOf] = useState(todayIso);

  const result = useMemo(
    () => (dob ? calculateAge(dob, asOf) : null),
    [dob, asOf]
  );

  return (
    <ToolLayout toolId="age-calculator">
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Select Dates
          </h2>
          <div className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="age-dob"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Date of Birth
              </label>
              <input
                id="age-dob"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="age-asof"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Age as on Date (Exam Eligibility Cutoff or Today)
              </label>
              <input
                id="age-asof"
                type="date"
                value={asOf}
                onChange={(e) => setAsOf(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
        </section>

        <section className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-gradient-to-b from-violet-50/70 to-white p-6 shadow-xs">
          {!result ? (
            <p className="text-sm text-slate-500">
              Select your Date of Birth to calculate your exact age.
            </p>
          ) : !result.valid ? (
            <p className="text-sm font-semibold text-rose-600">
              {result.error}
            </p>
          ) : (
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-violet-700">
                Exact Calculated Age
              </span>
              <div className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
                {result.years} Years, {result.months} Months, {result.days} Days
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200 pt-4 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Total Days Lived</dt>
                  <dd className="mt-0.5 font-mono text-lg font-bold text-slate-900">
                    {result.totalDays.toLocaleString('en-IN')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">
                    Next Birthday Countdown
                  </dt>
                  <dd className="mt-0.5 font-mono text-lg font-bold text-blue-600">
                    {result.daysUntilNextBirthday} days
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </section>
      </div>
    </ToolLayout>
  );
}
