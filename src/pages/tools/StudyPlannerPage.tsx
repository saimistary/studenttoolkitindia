import { useMemo, useRef, useState } from 'react';
import {
  Bell,
  Calendar,
  CheckCircle2,
  Circle,
  Download,
  Edit3,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { ToolLayout } from '@/components/common/ToolLayout';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import {
  isValidIsoDate,
  MAX_IMPORT_FILE_BYTES,
  MAX_STUDY_TASKS,
  sanitizePlainText,
  validateStudyPlannerImport,
} from '@/utils/security';

export interface StudyTask {
  id: string;
  subject: string;
  topic: string;
  targetDate: string;
  durationMinutes: number;
  completed: boolean;
  needsRevision: boolean;
  createdAt: string;
}

type TaskFilter = 'today' | 'upcoming' | 'completed' | 'all';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function StudyPlannerPage() {
  const today = getTodayIso();

  const [tasks, setTasks] = useLocalStorage<StudyTask[]>(
    'sti_study_tasks_v1',
    []
  );

  const [dailyGoalMinutes, setDailyGoalMinutes] = useLocalStorage<number>(
    'sti_study_daily_goal_mins',
    180
  );

  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [targetDate, setTargetDate] = useState(today);
  const [durationMinutes, setDurationMinutes] = useState('45');
  const [needsRevision, setNeedsRevision] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [statusMsg, setStatusMsg] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

    const todayMinutesDone = tasks
      .filter((t) => t.targetDate === today && t.completed)
      .reduce((acc, t) => acc + t.durationMinutes, 0);

    const revisionReminders = tasks.filter(
      (t) => !t.completed && (t.needsRevision || t.targetDate <= today)
    );

    // 7-day weekly overview starting today
    const weekDays: { date: string; label: string; count: number; minutes: number }[] = [];
    for (let i = 0; i < 7; i += 1) {
      const dt = new Date(`${today}T00:00:00`);
      dt.setDate(dt.getDate() + i);
      const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
      const dayTasks = tasks.filter((t) => t.targetDate === iso);
      weekDays.push({
        date: iso,
        label: dt.toLocaleDateString('en-IN', { weekday: 'short' }),
        count: dayTasks.length,
        minutes: dayTasks.reduce((acc, t) => acc + t.durationMinutes, 0),
      });
    }

    return {
      total,
      completed,
      pending,
      progressPercent,
      todayMinutesDone,
      revisionReminders,
      weekDays,
    };
  }, [tasks, today]);

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((t) => {
        if (filter === 'today') return t.targetDate === today;
        if (filter === 'upcoming') return t.targetDate > today && !t.completed;
        if (filter === 'completed') return t.completed;
        return true;
      })
      .sort((a, b) => a.targetDate.localeCompare(b.targetDate));
  }, [tasks, filter, today]);

  const resetForm = () => {
    setSubject('');
    setTopic('');
    setTargetDate(today);
    setDurationMinutes('45');
    setNeedsRevision(false);
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const safeSubject = sanitizePlainText(subject, 80);
    const safeTopic = sanitizePlainText(topic, 200);
    if (!safeSubject || !safeTopic) {
      setStatusMsg({
        type: 'error',
        text: 'Please enter both Subject and Chapter/Topic.',
      });
      return;
    }

    const rawDuration = Number(durationMinutes);
    const mins = Number.isFinite(rawDuration)
      ? Math.min(1440, Math.max(5, Math.round(rawDuration)))
      : 30;
    const safeDate = isValidIsoDate(targetDate) ? targetDate : today;

    if (editingId) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingId
            ? {
                ...t,
                subject: safeSubject,
                topic: safeTopic,
                targetDate: safeDate,
                durationMinutes: mins,
                needsRevision,
              }
            : t
        )
      );
      setStatusMsg({ type: 'success', text: 'Study task updated.' });
      resetForm();
      return;
    }

    if (tasks.length >= MAX_STUDY_TASKS) {
      setStatusMsg({
        type: 'error',
        text: `Maximum limit of ${MAX_STUDY_TASKS} tasks reached. Delete completed tasks before adding more.`,
      });
      return;
    }

    const newTask: StudyTask = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      subject: safeSubject,
      topic: safeTopic,
      targetDate: safeDate,
      durationMinutes: mins,
      completed: false,
      needsRevision,
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);
    setStatusMsg({ type: 'success', text: 'Study task added locally.' });
    resetForm();
  };

  const toggleComplete = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const startEdit = (task: StudyTask) => {
    setEditingId(task.id);
    setSubject(task.subject);
    setTopic(task.topic);
    setTargetDate(task.targetDate);
    setDurationMinutes(String(task.durationMinutes));
    setNeedsRevision(task.needsRevision);
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingId === id) resetForm();
  };

  const handleExportJson = () => {
    const payload = {
      app: 'Student Toolkit India',
      type: 'study-planner-backup',
      exportedAt: new Date().toISOString(),
      dailyGoalMinutes,
      tasks,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `study-plan-backup-${today}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ type: 'success', text: 'Exported study plan JSON backup.' });
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.json')) {
      setStatusMsg({
        type: 'error',
        text: 'Only .json backup files are permitted.',
      });
      e.target.value = '';
      return;
    }

    if (file.size > MAX_IMPORT_FILE_BYTES) {
      setStatusMsg({
        type: 'error',
        text: 'File exceeds the 512 KB maximum import size limit.',
      });
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = validateStudyPlannerImport(String(reader.result), today);
      if (!result.ok) {
        setStatusMsg({ type: 'error', text: result.error });
        return;
      }
      setTasks(result.tasks);
      if (typeof result.dailyGoalMinutes === 'number') {
        setDailyGoalMinutes(result.dailyGoalMinutes);
      }
      setStatusMsg({
        type: 'success',
        text: `Imported ${result.tasks.length} study task(s).`,
      });
    };
    reader.onerror = () => {
      setStatusMsg({
        type: 'error',
        text: 'Unable to read the selected file.',
      });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const dailyGoalPct =
    dailyGoalMinutes > 0
      ? Math.min(100, Math.round((stats.todayMinutesDone / dailyGoalMinutes) * 100))
      : 0;

  return (
    <ToolLayout toolId="study-planner">
      <div className="space-y-6">
        {/* Progress & Daily Goal Stats */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Overall Progress
            </div>
            <div className="mt-1 font-mono text-2xl font-extrabold text-blue-600">
              {stats.progressPercent}%
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-600 transition-all"
                style={{ width: `${stats.progressPercent}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Pending Tasks
            </div>
            <div
              data-testid="pending-tasks-count"
              className="mt-1 font-mono text-2xl font-extrabold text-amber-600"
            >
              {stats.pending}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Out of {stats.total} total tasks
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Completed Tasks
            </div>
            <div
              data-testid="completed-tasks-count"
              className="mt-1 font-mono text-2xl font-extrabold text-emerald-600"
            >
              {stats.completed}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Saved locally in browser
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Daily Study Goal
              </span>
              <input
                type="number"
                min="15"
                max="960"
                step="15"
                value={dailyGoalMinutes}
                onChange={(e) =>
                  setDailyGoalMinutes(Math.max(15, Number(e.target.value) || 60))
                }
                aria-label="Daily study goal in minutes"
                className="w-16 rounded border border-slate-200 px-1.5 py-0.5 text-right font-mono text-xs"
              />
            </div>
            <div className="mt-1 font-mono text-xl font-extrabold text-slate-900">
              {stats.todayMinutesDone} / {dailyGoalMinutes} min
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{ width: `${dailyGoalPct}%` }}
              />
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Add / Edit Task Form + Revision Reminders */}
          <div className="space-y-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {editingId ? 'Edit Study Task' : 'Add Study Task'}
              </h2>
              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                <div>
                  <label
                    htmlFor="sp-subject"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Subject
                  </label>
                  <input
                    id="sp-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Biology, Accountancy"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sp-topic"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Chapter / Topic
                  </label>
                  <input
                    id="sp-topic"
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g. Chapter 3: Human Reproduction"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="sp-date"
                      className="mb-1 block text-xs font-semibold text-slate-700"
                    >
                      Target Date
                    </label>
                    <input
                      id="sp-date"
                      type="date"
                      value={targetDate}
                      onChange={(e) => setTargetDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sp-duration"
                      className="mb-1 block text-xs font-semibold text-slate-700"
                    >
                      Duration (mins)
                    </label>
                    <input
                      id="sp-duration"
                      type="number"
                      min="5"
                      step="5"
                      value={durationMinutes}
                      onChange={(e) => setDurationMinutes(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={needsRevision}
                    onChange={(e) => setNeedsRevision(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600"
                  />
                  Highlight in Revision Reminders
                </label>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4" />
                    {editingId ? 'Update Task' : 'Add Task'}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </section>

            {/* On-site Revision Reminders */}
            <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
              <div className="flex items-center gap-2 text-amber-800">
                <Bell className="h-4 w-4" />
                <h2 className="font-display text-sm font-bold uppercase tracking-wider">
                  Revision Reminders ({stats.revisionReminders.length})
                </h2>
              </div>
              {stats.revisionReminders.length === 0 ? (
                <p className="mt-2 text-xs text-amber-900/80">
                  All due tasks and flagged revision topics are caught up!
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {stats.revisionReminders.slice(0, 5).map((rem) => (
                    <li
                      key={rem.id}
                      className="rounded-xl bg-white/90 px-3 py-2 text-xs shadow-2xs"
                    >
                      <div className="font-semibold text-slate-900">
                        {rem.subject}: {rem.topic}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500">
                        Target: {rem.targetDate} • {rem.durationMinutes} min
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          {/* Task List + Weekly Overview + Backup */}
          <div className="space-y-6 lg:col-span-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      ['all', 'All Tasks'],
                      ['today', 'Today'],
                      ['upcoming', 'Upcoming'],
                      ['completed', 'Completed'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setFilter(key)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                        filter === key
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export JSON
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Import JSON
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json"
                    onChange={handleImportJson}
                    className="hidden"
                    aria-label="Import study plan JSON file"
                  />
                </div>
              </div>

              {statusMsg && (
                <p
                  className={`mb-4 rounded-xl px-3 py-2 text-xs font-medium ${
                    statusMsg.type === 'success'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-rose-50 text-rose-700'
                  }`}
                >
                  {statusMsg.text}
                </p>
              )}

              {filteredTasks.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 py-12 text-center text-sm text-slate-500">
                  No tasks in this view. Add a chapter or switch filters above.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {filteredTasks.map((task) => (
                    <div
                      key={task.id}
                      className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 transition ${
                        task.completed
                          ? 'border-slate-200/70 bg-slate-50/70 opacity-75'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => toggleComplete(task.id)}
                          aria-label={
                            task.completed
                              ? `Mark ${task.topic} incomplete`
                              : `Mark ${task.topic} complete`
                          }
                          className="mt-0.5 shrink-0 text-blue-600"
                        >
                          {task.completed ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                          ) : (
                            <Circle className="h-5 w-5" />
                          )}
                        </button>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                              {task.subject}
                            </span>
                            {task.needsRevision && !task.completed && (
                              <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                                Revision
                              </span>
                            )}
                          </div>
                          <div
                            className={`mt-1 text-sm font-semibold ${
                              task.completed
                                ? 'line-through text-slate-500'
                                : 'text-slate-900'
                            }`}
                          >
                            {task.topic}
                          </div>
                          <div className="mt-1 flex items-center gap-3 text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5" />
                              {task.targetDate}
                            </span>
                            <span className="font-mono">
                              {task.durationMinutes} min
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => startEdit(task)}
                          aria-label={`Edit ${task.topic}`}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-blue-600"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteTask(task.id)}
                          aria-label={`Delete ${task.topic}`}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Weekly Study Overview */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h2 className="font-display text-base font-bold text-slate-900">
                7-Day Study Overview
              </h2>
              <div className="mt-4 grid grid-cols-7 gap-2">
                {stats.weekDays.map((day) => (
                  <div
                    key={day.date}
                    className={`rounded-xl border p-2.5 text-center ${
                      day.date === today
                        ? 'border-blue-300 bg-blue-50/70'
                        : 'border-slate-200 bg-slate-50/60'
                    }`}
                  >
                    <div className="text-[11px] font-bold text-slate-700">
                      {day.label}
                    </div>
                    <div className="mt-1 font-mono text-sm font-extrabold text-slate-900">
                      {day.count}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      {day.minutes}m
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
