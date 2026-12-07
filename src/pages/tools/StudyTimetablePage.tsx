import { useMemo, useState } from 'react';
import {
  Download,
  Edit3,
  FileDown,
  Plus,
  Printer,
  Trash2,
} from 'lucide-react';
import { ToolLayout } from '@/components/common/ToolLayout';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import {
  exportTimetableToPdf,
  type TimetableSession,
} from '@/utils/pdfExport';
import {
  escapeCsvCell,
  MAX_TIMETABLE_SESSIONS,
  sanitizePlainText,
  validateHexColor,
} from '@/utils/security';

const DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

const SESSION_TYPES: TimetableSession['type'][] = [
  'Study',
  'School / Coaching',
  'Revision',
  'Break',
];

const COLOR_OPTIONS = [
  { label: 'Blue', value: '#2563eb' },
  { label: 'Indigo', value: '#4f46e5' },
  { label: 'Teal', value: '#0d9488' },
  { label: 'Emerald', value: '#059669' },
  { label: 'Amber', value: '#d97706' },
  { label: 'Rose', value: '#e11d48' },
  { label: 'Violet', value: '#7c3aed' },
  { label: 'Slate', value: '#475569' },
];

export function StudyTimetablePage() {
  const [sessions, setSessions] = useLocalStorage<TimetableSession[]>(
    'sti_timetable_sessions_v1',
    []
  );
  const [selectedDays, setSelectedDays] = useState<string[]>(['Monday']);
  const [subject, setSubject] = useState('');
  const [sessionType, setSessionType] =
    useState<TimetableSession['type']>('Study');
  const [startTime, setStartTime] = useState('16:00');
  const [endTime, setEndTime] = useState('17:30');
  const [color, setColor] = useState('#2563eb');
  const [notes, setNotes] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [activeMobileDay, setActiveMobileDay] = useState<string>('Monday');
  const [formError, setFormError] = useState('');

  const sessionsByDay = useMemo(() => {
    const map: Record<string, TimetableSession[]> = {};
    for (const d of DAYS) map[d] = [];
    for (const s of sessions) {
      if (map[s.day]) map[s.day].push(s);
    }
    for (const d of DAYS) {
      map[d].sort((a, b) => a.startTime.localeCompare(b.startTime));
    }
    return map;
  }, [sessions]);

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const resetForm = () => {
    setSubject('');
    setSessionType('Study');
    setStartTime('16:00');
    setEndTime('17:30');
    setColor('#2563eb');
    setNotes('');
    setEditingId(null);
    setFormError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const safeSubject = sanitizePlainText(subject, 80);
    const safeNotes = sanitizePlainText(notes, 200) || undefined;
    const safeColor = validateHexColor(color);

    if (!safeSubject) {
      setFormError('Please enter a subject or activity name.');
      return;
    }
    if (selectedDays.length === 0) {
      setFormError('Select at least one day of the week.');
      return;
    }
    if (!startTime || !endTime || startTime >= endTime) {
      setFormError('End time must be after start time.');
      return;
    }

    if (editingId) {
      const targetDay = selectedDays[0];
      setSessions((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                day: targetDay,
                subject: safeSubject,
                type: sessionType,
                startTime,
                endTime,
                color: safeColor,
                notes: safeNotes,
              }
            : item
        )
      );
      setActiveMobileDay(targetDay);
      resetForm();
      return;
    }

    if (sessions.length + selectedDays.length > MAX_TIMETABLE_SESSIONS) {
      setFormError(
        `Maximum limit of ${MAX_TIMETABLE_SESSIONS} timetable sessions reached.`
      );
      return;
    }

    const newEntries: TimetableSession[] = selectedDays.map((day) => ({
      id: `${Date.now()}-${day}-${Math.random().toString(36).slice(2, 6)}`,
      day,
      subject: safeSubject,
      type: sessionType,
      startTime,
      endTime,
      color: safeColor,
      notes: safeNotes,
    }));

    setSessions((prev) => [...prev, ...newEntries]);
    setActiveMobileDay(selectedDays[0]);
    resetForm();
  };

  const startEdit = (session: TimetableSession) => {
    setEditingId(session.id);
    setSelectedDays([session.day]);
    setSubject(session.subject);
    setSessionType(session.type);
    setStartTime(session.startTime);
    setEndTime(session.endTime);
    setColor(session.color);
    setNotes(session.notes || '');
    setFormError('');
  };

  const deleteSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    if (editingId === id) resetForm();
  };

  const downloadCsv = () => {
    const header = ['Day', 'Start Time', 'End Time', 'Subject', 'Type', 'Notes'];
    const rows = [...sessions]
      .sort(
        (a, b) =>
          DAYS.indexOf(a.day as (typeof DAYS)[number]) -
            DAYS.indexOf(b.day as (typeof DAYS)[number]) ||
          a.startTime.localeCompare(b.startTime)
      )
      .map((s) => [
        escapeCsvCell(s.day),
        escapeCsvCell(s.startTime),
        escapeCsvCell(s.endTime),
        escapeCsvCell(s.subject),
        escapeCsvCell(s.type),
        escapeCsvCell(s.notes || ''),
      ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'weekly-study-timetable.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ToolLayout toolId="study-timetable">
      <div className="space-y-6">
        <section className="no-print rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {editingId ? 'Edit Timetable Session' : 'Add Timetable Session'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                Cancel Editing
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <span className="mb-2 block text-xs font-semibold text-slate-700">
                {editingId
                  ? 'Day of Week'
                  : 'Select Days (Choose one or multiple)'}
              </span>
              <div className="flex flex-wrap gap-2">
                {DAYS.map((day) => {
                  const active = selectedDays.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() =>
                        editingId ? setSelectedDays([day]) : toggleDay(day)
                      }
                      className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                        active
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {day.slice(0, 3)}
                    </button>
                  );
                })}
                {!editingId && (
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedDays([
                        'Monday',
                        'Tuesday',
                        'Wednesday',
                        'Thursday',
                        'Friday',
                      ])
                    }
                    className="rounded-xl border border-dashed border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-blue-400 hover:text-blue-600"
                  >
                    Mon–Fri
                  </button>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label
                  htmlFor="tt-subject"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Subject / Activity
                </label>
                <input
                  id="tt-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Organic Chemistry"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="tt-type"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Session Type
                </label>
                <select
                  id="tt-type"
                  value={sessionType}
                  onChange={(e) =>
                    setSessionType(e.target.value as TimetableSession['type'])
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                >
                  {SESSION_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="tt-start"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Start Time
                </label>
                <input
                  id="tt-start"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="tt-end"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  End Time
                </label>
                <input
                  id="tt-end"
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <span className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Subject Color
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {COLOR_OPTIONS.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      aria-label={`Select ${c.label} color`}
                      onClick={() => setColor(c.value)}
                      className={`h-7 w-7 rounded-full transition ${
                        color === c.value
                          ? 'ring-2 ring-slate-900 ring-offset-2'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: c.value }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="tt-notes"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Optional Note
                </label>
                <input
                  id="tt-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Solve 25 MCQs or Chapter 4"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {formError && (
              <p
                role="alert"
                className="text-xs font-semibold text-rose-600"
              >
                {formError}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                {editingId ? 'Save Changes' : 'Add to Timetable'}
              </button>
              <button
                type="button"
                onClick={() => setSessions([])}
                disabled={sessions.length === 0}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 px-3.5 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-40"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear All
              </button>
            </div>
          </form>
        </section>

        <section className="print-only-clean rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Weekly Timetable Preview
              </h2>
              <p className="text-xs text-slate-500">
                {sessions.length} scheduled session(s) • Saved automatically in
                your browser
              </p>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => exportTimetableToPdf(sessions)}
                disabled={sessions.length === 0}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
              >
                <FileDown className="h-4 w-4" />
                Export PDF
              </button>
              <button
                type="button"
                onClick={downloadCsv}
                disabled={sessions.length === 0}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                Download CSV
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                disabled={sessions.length === 0}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                <Printer className="h-4 w-4" />
                Print
              </button>
            </div>
          </div>

          {/* Mobile Day Selector */}
          <div className="no-print mb-4 flex gap-1.5 overflow-x-auto pb-1 lg:hidden">
            {DAYS.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => setActiveMobileDay(day)}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  activeMobileDay === day
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {day.slice(0, 3)} ({sessionsByDay[day].length})
              </button>
            ))}
          </div>

          {/* Mobile Active Day View */}
          <div className="space-y-3 lg:hidden">
            {sessionsByDay[activeMobileDay].length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
                No sessions scheduled for {activeMobileDay}.
              </p>
            ) : (
              sessionsByDay[activeMobileDay].map((s) => (
                <div
                  key={s.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 p-3.5"
                  style={{ borderLeftWidth: '5px', borderLeftColor: s.color }}
                >
                  <div>
                    <div className="font-mono text-xs font-semibold text-slate-500">
                      {s.startTime} – {s.endTime} • {s.type}
                    </div>
                    <div className="mt-0.5 font-semibold text-slate-900">
                      {s.subject}
                    </div>
                    {s.notes && (
                      <div className="mt-0.5 text-xs text-slate-500">
                        {s.notes}
                      </div>
                    )}
                  </div>
                  <div className="no-print flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => startEdit(s)}
                      aria-label={`Edit ${s.subject}`}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-blue-600"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteSession(s.id)}
                      aria-label={`Delete ${s.subject}`}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Desktop 7-Day Grid */}
          <div className="hidden grid-cols-7 gap-3 lg:grid">
            {DAYS.map((day) => (
              <div
                key={day}
                className="flex min-h-[260px] flex-col rounded-xl border border-slate-200 bg-slate-50/50 p-2.5"
              >
                <div className="mb-2.5 border-b border-slate-200 pb-2 text-center text-xs font-bold uppercase tracking-wider text-slate-700">
                  {day}
                </div>
                <div className="flex-1 space-y-2">
                  {sessionsByDay[day].length === 0 ? (
                    <div className="py-8 text-center text-[11px] text-slate-400">
                      Free Day
                    </div>
                  ) : (
                    sessionsByDay[day].map((s) => (
                      <div
                        key={s.id}
                        className="group relative rounded-lg border border-slate-200 bg-white p-2.5 shadow-2xs"
                        style={{
                          borderTopWidth: '3px',
                          borderTopColor: s.color,
                        }}
                      >
                        <div className="font-mono text-[11px] font-semibold text-slate-500">
                          {s.startTime}–{s.endTime}
                        </div>
                        <div className="mt-0.5 text-xs font-bold leading-snug text-slate-900">
                          {s.subject}
                        </div>
                        <div className="mt-1 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                          {s.type}
                        </div>
                        {s.notes && (
                          <p className="mt-1 text-[11px] text-slate-500">
                            {s.notes}
                          </p>
                        )}
                        <div className="no-print mt-2 flex justify-end gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                          <button
                            type="button"
                            onClick={() => startEdit(s)}
                            aria-label={`Edit ${s.subject}`}
                            className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-blue-600"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteSession(s.id)}
                            aria-label={`Delete ${s.subject}`}
                            className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </ToolLayout>
  );
}
