import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bold,
  Download,
  Eye,
  FileDown,
  Heading2,
  Info,
  Italic,
  List,
  ListOrdered,
  Pin,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { ToolLayout } from '@/components/common/ToolLayout';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import {
  exportAllNotesToPdf,
  exportNoteToPdf,
  type StudyNote,
} from '@/utils/pdfExport';
import {
  MAX_NOTE_CONTENT_LENGTH,
  MAX_NOTES,
  sanitizeFilename,
  sanitizePlainText,
} from '@/utils/security';

const CATEGORIES = [
  'Lecture Notes',
  'Formulas',
  'Summary',
  'Revision',
  'Assignment',
  'Other',
];

function renderFormattedLines(content: string) {
  const lines = content.split('\n');
  return lines.map((line, i) => {
    if (line.startsWith('## ')) {
      return (
        <h3
          key={i}
          className="mt-3 mb-1 font-display text-base font-bold text-slate-900"
        >
          {line.slice(3)}
        </h3>
      );
    }
    if (line.startsWith('- ')) {
      return (
        <li key={i} className="ml-5 list-disc text-sm leading-relaxed">
          {renderInlineFormatting(line.slice(2))}
        </li>
      );
    }
    if (/^\d+\.\s/.test(line)) {
      return (
        <li key={i} className="ml-5 list-decimal text-sm leading-relaxed">
          {renderInlineFormatting(line.replace(/^\d+\.\s/, ''))}
        </li>
      );
    }
    if (!line.trim()) {
      return <div key={i} className="h-2" />;
    }
    return (
      <p key={i} className="text-sm leading-relaxed">
        {renderInlineFormatting(line)}
      </p>
    );
  });
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*.*?\*\*|\*.*?\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

export function NotesOrganizerPage() {
  const [notes, setNotes, clearNotes] = useLocalStorage<StudyNote[]>(
    'sti_notes_v1',
    []
  );
  const [selectedId, setSelectedId] = useState<string | null>(
    notes[0]?.id ?? null
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [previewMode, setPreviewMode] = useState(false);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const activeNote = useMemo(
    () => notes.find((n) => n.id === selectedId) ?? null,
    [notes, selectedId]
  );

  const uniqueSubjects = useMemo(() => {
    const set = new Set(notes.map((n) => n.subject.trim() || 'General'));
    return ['All', ...Array.from(set).sort()];
  }, [notes]);

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...notes]
      .filter((n) => {
        if (
          subjectFilter !== 'All' &&
          (n.subject.trim() || 'General') !== subjectFilter
        ) {
          return false;
        }
        if (!q) return true;
        return (
          n.title.toLowerCase().includes(q) ||
          n.subject.toLowerCase().includes(q) ||
          n.category.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return sortOrder === 'newest'
          ? b.updatedAt.localeCompare(a.updatedAt)
          : a.updatedAt.localeCompare(b.updatedAt);
      });
  }, [notes, searchQuery, subjectFilter, sortOrder]);

  const createNote = () => {
    if (notes.length >= MAX_NOTES) return;
    const now = new Date().toISOString();
    const next: StudyNote = {
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: 'Untitled Study Note',
      subject: 'General',
      category: 'Lecture Notes',
      content: '',
      pinned: false,
      createdAt: now,
      updatedAt: now,
    };
    setNotes((prev) => [next, ...prev]);
    setSelectedId(next.id);
    setPreviewMode(false);
  };

  const updateActiveNote = (patch: Partial<StudyNote>) => {
    if (!activeNote) return;
    const sanitizedPatch: Partial<StudyNote> = { ...patch };
    if (typeof sanitizedPatch.title === 'string') {
      sanitizedPatch.title = sanitizedPatch.title.slice(0, 150);
    }
    if (typeof sanitizedPatch.subject === 'string') {
      sanitizedPatch.subject = sanitizedPatch.subject.slice(0, 80);
    }
    if (typeof sanitizedPatch.content === 'string') {
      sanitizedPatch.content = sanitizedPatch.content.slice(
        0,
        MAX_NOTE_CONTENT_LENGTH
      );
    }
    setNotes((prev) =>
      prev.map((n) =>
        n.id === activeNote.id
          ? { ...n, ...sanitizedPatch, updatedAt: new Date().toISOString() }
          : n
      )
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => {
      const remaining = prev.filter((n) => n.id !== id);
      if (selectedId === id) {
        setSelectedId(remaining[0]?.id ?? null);
      }
      return remaining;
    });
  };

  const applyFormat = (prefix: string, suffix = '') => {
    if (!activeNote || !textareaRef.current) return;
    const el = textareaRef.current;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = activeNote.content.slice(start, end) || 'text';
    const nextContent =
      activeNote.content.slice(0, start) +
      prefix +
      selected +
      suffix +
      activeNote.content.slice(end);
    updateActiveNote({ content: nextContent });
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(
        start + prefix.length,
        start + prefix.length + selected.length
      );
    }, 0);
  };

  const downloadTxt = (note: StudyNote) => {
    const safeTitle = sanitizePlainText(note.title, 150) || 'Untitled Note';
    const body = [
      safeTitle,
      `Subject: ${sanitizePlainText(note.subject, 80) || 'General'} | Category: ${sanitizePlainText(note.category, 50)}`,
      `Updated: ${new Date(note.updatedAt).toLocaleString('en-IN')}`,
      '----------------------------------------',
      sanitizePlainText(note.content, MAX_NOTE_CONTENT_LENGTH, true),
    ].join('\n');
    const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${sanitizeFilename(safeTitle, 'study-note')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleConfirmClearAll = () => {
    clearNotes();
    setNotes([]);
    setSelectedId(null);
    setConfirmClearOpen(false);
  };

  return (
    <ToolLayout toolId="notes-organizer">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-200/80 bg-blue-50/70 px-4 py-3 text-xs text-slate-700">
          <div className="flex items-start gap-2">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
            <span>
              <strong>Local-Only Privacy:</strong> Notes are saved only in this
              browser’s local storage and are never uploaded to any server. They
              will not automatically sync between different devices or browsers
              — export TXT or PDF copies whenever you want backups.
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => exportAllNotesToPdf(notes)}
              disabled={notes.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 font-semibold text-blue-700 hover:bg-blue-50 disabled:opacity-50"
            >
              <FileDown className="h-3.5 w-3.5" />
              Export All PDF
            </button>
            <button
              type="button"
              onClick={() => setConfirmClearOpen(true)}
              disabled={notes.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-2.5 py-1.5 font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear Data
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Sidebar Notes List */}
          <aside className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                Your Notes ({filteredNotes.length})
              </h2>
              <button
                type="button"
                onClick={createNote}
                className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                New Note
              </button>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes..."
                aria-label="Search saved notes"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <select
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                aria-label="Filter by subject"
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700"
              >
                {uniqueSubjects.map((s) => (
                  <option key={s} value={s}>
                    {s === 'All' ? 'All Subjects' : s}
                  </option>
                ))}
              </select>
              <select
                value={sortOrder}
                onChange={(e) =>
                  setSortOrder(e.target.value as 'newest' | 'oldest')
                }
                aria-label="Sort notes"
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>

            <div className="max-h-[420px] space-y-2 overflow-y-auto pr-1">
              {filteredNotes.length === 0 ? (
                <p className="py-8 text-center text-xs text-slate-500">
                  No notes found. Create one to start organizing.
                </p>
              ) : (
                filteredNotes.map((note) => (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => setSelectedId(note.id)}
                    className={`w-full rounded-xl border p-3 text-left transition ${
                      activeNote?.id === note.id
                        ? 'border-blue-400 bg-blue-50/70'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="line-clamp-1 text-sm font-semibold text-slate-900">
                        {note.title || 'Untitled Note'}
                      </span>
                      {note.pinned && (
                        <Pin className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                      )}
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-500">
                      <span>{note.subject || 'General'}</span>
                      <span>•</span>
                      <span>{note.category}</span>
                    </div>
                  </button>
                ))
              )}
            </div>
          </aside>

          {/* Note Editor / Viewer */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-8">
            {!activeNote ? (
              <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                <p className="text-sm text-slate-500">
                  Select a note or create a new one to begin writing.
                </p>
                <button
                  type="button"
                  onClick={createNote}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4" />
                  Create First Note
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <input
                    type="text"
                    value={activeNote.title}
                    onChange={(e) =>
                      updateActiveNote({ title: e.target.value })
                    }
                    placeholder="Note title..."
                    aria-label="Note title"
                    className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 font-display text-lg font-bold text-slate-900 focus:border-blue-500 focus:outline-none"
                  />

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateActiveNote({ pinned: !activeNote.pinned })
                      }
                      aria-label={
                        activeNote.pinned ? 'Unpin note' : 'Pin note'
                      }
                      className={`inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                        activeNote.pinned
                          ? 'border-amber-300 bg-amber-50 text-amber-700'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Pin className="h-3.5 w-3.5" />
                      {activeNote.pinned ? 'Pinned' : 'Pin'}
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadTxt(activeNote)}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Download className="h-3.5 w-3.5" />
                      TXT
                    </button>
                    <button
                      type="button"
                      onClick={() => exportNoteToPdf(activeNote)}
                      className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      <FileDown className="h-3.5 w-3.5" />
                      PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteNote(activeNote.id)}
                      aria-label="Delete this note"
                      className="rounded-xl border border-rose-200 p-2 text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="note-subject"
                      className="mb-1 block text-xs font-semibold text-slate-600"
                    >
                      Subject
                    </label>
                    <input
                      id="note-subject"
                      type="text"
                      value={activeNote.subject}
                      onChange={(e) =>
                        updateActiveNote({ subject: e.target.value })
                      }
                      placeholder="e.g. Physics"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="note-category"
                      className="mb-1 block text-xs font-semibold text-slate-600"
                    >
                      Category
                    </label>
                    <select
                      id="note-category"
                      value={activeNote.category}
                      onChange={(e) =>
                        updateActiveNote({ category: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Formatting Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                  <div className="flex flex-wrap items-center gap-1">
                    <button
                      type="button"
                      onClick={() => applyFormat('## ', '')}
                      title="Heading"
                      aria-label="Insert heading"
                      className="rounded-lg p-1.5 text-slate-600 hover:bg-white"
                    >
                      <Heading2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => applyFormat('**', '**')}
                      title="Bold"
                      aria-label="Bold text"
                      className="rounded-lg p-1.5 text-slate-600 hover:bg-white"
                    >
                      <Bold className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => applyFormat('*', '*')}
                      title="Italic"
                      aria-label="Italic text"
                      className="rounded-lg p-1.5 text-slate-600 hover:bg-white"
                    >
                      <Italic className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => applyFormat('\n- ', '')}
                      title="Bullet list"
                      aria-label="Insert bullet list"
                      className="rounded-lg p-1.5 text-slate-600 hover:bg-white"
                    >
                      <List className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => applyFormat('\n1. ', '')}
                      title="Numbered list"
                      aria-label="Insert numbered list"
                      className="rounded-lg p-1.5 text-slate-600 hover:bg-white"
                    >
                      <ListOrdered className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPreviewMode((p) => !p)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      previewMode
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-slate-700 ring-1 ring-slate-200'
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {previewMode ? 'Back to Edit' : 'Formatted Preview'}
                  </button>
                </div>

                {previewMode ? (
                  <div className="min-h-[280px] rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-slate-800">
                    {activeNote.content.trim() ? (
                      renderFormattedLines(activeNote.content)
                    ) : (
                      <p className="text-sm text-slate-400">
                        Nothing written yet.
                      </p>
                    )}
                  </div>
                ) : (
                  <textarea
                    ref={textareaRef}
                    rows={12}
                    value={activeNote.content}
                    onChange={(e) =>
                      updateActiveNote({ content: e.target.value })
                    }
                    placeholder="Write your notes, formulas, summaries, or key points here..."
                    aria-label="Note content"
                    className="w-full rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                )}
              </div>
            )}
          </section>
        </div>

        {/* Confirmation Modal for Clear All Data */}
        {confirmClearOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Confirm clear all notes"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          >
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
              <div className="flex items-center gap-3 text-rose-600">
                <AlertTriangle className="h-6 w-6" />
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Clear All Saved Notes?
                </h3>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                This will permanently remove all {notes.length} note(s) stored
                in your browser. Export a PDF or TXT backup first if you want to
                keep them.
              </p>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmClearOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmClearAll}
                  className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
                >
                  Yes, Delete All Notes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
}
