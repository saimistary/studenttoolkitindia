import { useMemo, useState } from 'react';
import { Check, Flame, Plus, Trash2 } from 'lucide-react';
import { ToolLayout } from '@/components/common/ToolLayout';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface Habit {
  id: string;
  name: string;
  completedDates: string[];
}

function getLast7Days(): { iso: string; label: string; dayNum: string }[] {
  const days: { iso: string; label: string; dayNum: string }[] = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    days.push({
      iso,
      label: d.toLocaleDateString('en-IN', { weekday: 'short' }),
      dayNum: String(d.getDate()),
    });
  }
  return days;
}

function calculateStreak(completedDates: string[], days: string[]): number {
  const set = new Set(completedDates);
  let streak = 0;
  for (let i = days.length - 1; i >= 0; i -= 1) {
    if (set.has(days[i])) {
      streak += 1;
    } else if (i === days.length - 1) {
      // Allow today not yet checked while counting yesterday's streak
      continue;
    } else {
      break;
    }
  }
  return streak;
}

export function HabitTrackerPage() {
  const [habits, setHabits] = useLocalStorage<Habit[]>('sti_habits_v1', []);
  const [newHabit, setNewHabit] = useState('');

  const last7 = useMemo(() => getLast7Days(), []);
  const dayIsos = useMemo(() => last7.map((d) => d.iso), [last7]);

  const addHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabit.trim()) return;
    setHabits((prev) => [
      ...prev,
      { id: `habit-${Date.now()}`, name: newHabit.trim(), completedDates: [] },
    ]);
    setNewHabit('');
  };

  const toggleDate = (habitId: string, iso: string) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== habitId) return h;
        const exists = h.completedDates.includes(iso);
        return {
          ...h,
          completedDates: exists
            ? h.completedDates.filter((d) => d !== iso)
            : [...h.completedDates, iso],
        };
      })
    );
  };

  const removeHabit = (id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  return (
    <ToolLayout toolId="habit-tracker">
      <div className="space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <form onSubmit={addHabit} className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={newHabit}
              onChange={(e) => setNewHabit(e.target.value)}
              placeholder="Add a daily study habit (e.g., Read 1 chapter, Practice vocab)"
              aria-label="New study habit"
              className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" />
              Add Habit
            </button>
          </form>
        </section>

        <section className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          {habits.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              No study habits yet. Add one above to start tracking your 7-day
              consistency.
            </p>
          ) : (
            <div className="min-w-[600px]">
              <div className="grid grid-cols-12 items-center border-b border-slate-200 pb-3 text-xs font-semibold text-slate-500">
                <div className="col-span-4">Study Habit</div>
                <div className="col-span-6 grid grid-cols-7 text-center">
                  {last7.map((d) => (
                    <div key={d.iso}>
                      <div>{d.label}</div>
                      <div className="font-mono text-[11px] text-slate-400">
                        {d.dayNum}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="col-span-2 text-right">Streak</div>
              </div>

              <div className="divide-y divide-slate-100">
                {habits.map((habit) => {
                  const streak = calculateStreak(habit.completedDates, dayIsos);
                  return (
                    <div
                      key={habit.id}
                      className="grid grid-cols-12 items-center py-3.5"
                    >
                      <div className="col-span-4 pr-3 text-sm font-semibold text-slate-900">
                        {habit.name}
                      </div>
                      <div className="col-span-6 grid grid-cols-7 justify-items-center gap-1">
                        {last7.map((d) => {
                          const done = habit.completedDates.includes(d.iso);
                          return (
                            <button
                              key={d.iso}
                              type="button"
                              onClick={() => toggleDate(habit.id, d.iso)}
                              aria-label={`Toggle ${habit.name} on ${d.iso}`}
                              className={`flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                                done
                                  ? 'border-emerald-500 bg-emerald-500 text-white'
                                  : 'border-slate-200 bg-slate-50 text-transparent hover:border-blue-400'
                              }`}
                            >
                              <Check className="h-4 w-4" />
                            </button>
                          );
                        })}
                      </div>
                      <div className="col-span-2 flex items-center justify-end gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 font-mono text-xs font-bold text-orange-700">
                          <Flame className="h-3.5 w-3.5" />
                          {streak}d
                        </span>
                        <button
                          type="button"
                          onClick={() => removeHabit(habit.id)}
                          aria-label={`Delete ${habit.name}`}
                          className="rounded-lg p-1 text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>
    </ToolLayout>
  );
}
