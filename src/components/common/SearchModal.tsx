import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BOARDS } from '@/data/boards';
import { TOOL_CATEGORIES, TOOLS, type ToolCategory } from '@/data/tools';
import { isSafeInternalPath, sanitizePlainText } from '@/utils/security';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory | 'All'>(
    'All'
  );
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery('');
      setSelectedCategory('All');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      if (selectedCategory !== 'All' && tool.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const filteredBoards = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return BOARDS.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.shortName.toLowerCase().includes(q) ||
        b.summary.toLowerCase().includes(q)
    );
  }, [query]);

  if (!open) return null;

  const handleSelect = (path: string) => {
    if (!isSafeInternalPath(path)) return;
    onClose();
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/50 p-4 pt-16 backdrop-blur-xs sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search tools and board guides"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            maxLength={100}
            onChange={(e) => setQuery(sanitizePlainText(e.target.value, 100))}
            placeholder="Search percentage calculator, CGPA, timetable, attendance, notes..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 border-b border-slate-100 px-4 py-2.5">
          {(['All', ...TOOL_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {filteredTools.length === 0 && filteredBoards.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              No matching tools found for "{query}". Try searching "percentage",
              "CGPA", "timetable", or "notes".
            </div>
          ) : (
            <div className="space-y-1">
              {filteredTools.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => handleSelect(tool.path)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl p-3 text-left transition hover:bg-slate-50"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tool.accentBg} ${tool.accentText}`}
                    >
                      <ToolIcon name={tool.iconName} className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        {tool.name}
                      </div>
                      <div className="line-clamp-1 text-xs text-slate-500">
                        {tool.description}
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="hidden rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 sm:inline-block">
                      {tool.category}
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </div>
                </button>
              ))}

              {filteredBoards.length > 0 && (
                <div className="pt-2">
                  <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Education Boards
                  </div>
                  {filteredBoards.map((board) => (
                    <button
                      key={board.id}
                      type="button"
                      onClick={() => handleSelect(board.path)}
                      className="flex w-full items-center justify-between rounded-xl p-3 text-left transition hover:bg-slate-50"
                    >
                      <div>
                        <div className="text-sm font-semibold text-slate-900">
                          {board.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {board.summary}
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
