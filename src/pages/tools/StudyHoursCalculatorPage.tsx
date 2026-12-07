import { useMemo, useState } from 'react';
import { ToolLayout } from '@/components/common/ToolLayout';

export function StudyHoursCalculatorPage() {
  const [daysUntilExam, setDaysUntilExam] = useState('');
  const [weekdayHours, setWeekdayHours] = useState('');
  const [weekendHours, setWeekendHours] = useState('');
  const [bufferDays, setBufferDays] = useState('0');
  const [chaptersCount, setChaptersCount] = useState('');

  const summary = useMemo(() => {
    const days = Math.max(0, Number(daysUntilExam) || 0);
    const buffer = Math.min(days, Math.max(0, Number(bufferDays) || 0));
    const activeDays = Math.max(0, days - buffer);
    const weeks = activeDays / 7;
    const wkdayCount = Math.round(weeks * 5);
    const wkendCount = Math.max(0, activeDays - wkdayCount);

    const wkH = Math.max(0, Number(weekdayHours) || 0);
    const weH = Math.max(0, Number(weekendHours) || 0);
    const totalHours = wkdayCount * wkH + wkendCount * weH;
    const chapters = Math.max(1, Number(chaptersCount) || 1);
    const hoursPerChapter = totalHours / chapters;

    return {
      activeDays,
      totalHours,
      hoursPerWeek: wkH * 5 + weH * 2,
      hoursPerChapter,
    };
  }, [daysUntilExam, weekdayHours, weekendHours, bufferDays, chaptersCount]);

  return (
    <ToolLayout toolId="study-hours-calculator">
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Configure Your Prep Window
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="sh-days"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Days Until Exam
              </label>
              <input
                id="sh-days"
                type="number"
                min="1"
                value={daysUntilExam}
                onChange={(e) => setDaysUntilExam(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-base"
              />
            </div>

            <div>
              <label
                htmlFor="sh-buffer"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Rest / Buffer Days
              </label>
              <input
                id="sh-buffer"
                type="number"
                min="0"
                value={bufferDays}
                onChange={(e) => setBufferDays(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-base"
              />
            </div>

            <div>
              <label
                htmlFor="sh-weekday"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Weekday Self-Study (hrs/day)
              </label>
              <input
                id="sh-weekday"
                type="number"
                step="0.5"
                min="0"
                max="16"
                value={weekdayHours}
                onChange={(e) => setWeekdayHours(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-base"
              />
            </div>

            <div>
              <label
                htmlFor="sh-weekend"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Weekend Self-Study (hrs/day)
              </label>
              <input
                id="sh-weekend"
                type="number"
                step="0.5"
                min="0"
                max="16"
                value={weekendHours}
                onChange={(e) => setWeekendHours(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-base"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="sh-chapters"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Total Chapters / Topics to Cover
              </label>
              <input
                id="sh-chapters"
                type="number"
                min="1"
                value={chaptersCount}
                onChange={(e) => setChaptersCount(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-base"
              />
            </div>
          </div>
        </section>

        <section className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-gradient-to-b from-sky-50/70 to-white p-6 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-sky-700">
            Total Available Study Time
          </span>
          <div className="mt-2 font-display text-4xl font-extrabold text-slate-900">
            {summary.totalHours.toFixed(1)} Hours
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Across {summary.activeDays} active study day(s)
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200 pt-4">
            <div className="rounded-xl bg-white/90 p-3.5">
              <dt className="text-xs text-slate-500">Weekly Pace</dt>
              <dd className="mt-1 font-mono text-lg font-bold text-slate-900">
                {summary.hoursPerWeek.toFixed(1)} hrs/wk
              </dd>
            </div>
            <div className="rounded-xl bg-white/90 p-3.5">
              <dt className="text-xs text-slate-500">Time Per Chapter</dt>
              <dd className="mt-1 font-mono text-lg font-bold text-blue-600">
                {summary.hoursPerChapter.toFixed(2)} hrs
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </ToolLayout>
  );
}
