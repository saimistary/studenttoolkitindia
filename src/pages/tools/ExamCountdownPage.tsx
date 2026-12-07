import { useEffect, useState } from 'react';
import { Calendar, Plus, Trash2 } from 'lucide-react';
import { ToolLayout } from '@/components/common/ToolLayout';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface ExamItem {
  id: string;
  name: string;
  category: string;
  dateTime: string;
}

function getDefaultFutureDate(daysAhead: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}T09:00`;
}

function getCountdownParts(targetIso: string, nowMs: number) {
  const targetMs = new Date(targetIso).getTime();
  if (Number.isNaN(targetMs)) return null;
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { passed: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { passed: false, days, hours, minutes, seconds };
}

export function ExamCountdownPage() {
  const [exams, setExams] = useLocalStorage<ExamItem[]>(
    'sti_exam_countdown_v1',
    []
  );
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Board Exam');
  const [dateTime, setDateTime] = useState(getDefaultFutureDate(30));
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const addExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !dateTime) return;
    setExams((prev) => [
      ...prev,
      {
        id: `exam-${Date.now()}`,
        name: name.trim(),
        category: category.trim() || 'Exam',
        dateTime,
      },
    ]);
    setName('');
  };

  const removeExam = (id: string) => {
    setExams((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ToolLayout toolId="exam-countdown">
      <div className="space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Add Exam Date
          </h2>
          <form
            onSubmit={addExam}
            className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div>
              <label
                htmlFor="ec-name"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Exam Name
              </label>
              <input
                id="ec-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. CBSE Class 12 Physics"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="ec-cat"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Board / Tag
              </label>
              <input
                id="ec-cat"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. HSC / JEE / Semester"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="ec-date"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Exam Date &amp; Time
              </label>
              <input
                id="ec-date"
                type="datetime-local"
                required
                value={dateTime}
                onChange={(e) => setDateTime(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                Add Countdown
              </button>
            </div>
          </form>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          {exams.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-slate-200 py-12 text-center text-sm text-slate-500">
              No exams added yet. Add your next exam above to start a live
              countdown.
            </div>
          ) : (
            exams.map((exam) => {
              const parts = getCountdownParts(exam.dateTime, nowMs);
              return (
                <article
                  key={exam.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
                        {exam.category}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                        {exam.name}
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(exam.dateTime).toLocaleString('en-IN')}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeExam(exam.id)}
                      aria-label={`Remove ${exam.name}`}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {parts && !parts.passed ? (
                    <div className="mt-5 grid grid-cols-4 gap-2 text-center">
                      {[
                        ['Days', parts.days],
                        ['Hours', parts.hours],
                        ['Mins', parts.minutes],
                        ['Secs', parts.seconds],
                      ].map(([label, val]) => (
                        <div
                          key={String(label)}
                          className="rounded-xl bg-slate-50 py-2.5"
                        >
                          <div className="font-mono text-2xl font-extrabold tabular-nums text-blue-600">
                            {String(val).padStart(2, '0')}
                          </div>
                          <div className="text-[11px] font-medium text-slate-500">
                            {label}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                      Exam date reached or completed!
                    </div>
                  )}
                </article>
              );
            })
          )}
        </section>
      </div>
    </ToolLayout>
  );
}
