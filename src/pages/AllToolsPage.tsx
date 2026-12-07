import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SeoHead } from '@/components/common/SeoHead';
import { ToolCard } from '@/components/common/ToolCard';
import { TOOL_CATEGORIES, TOOLS, type ToolCategory } from '@/data/tools';
import { sanitizePlainText } from '@/utils/security';

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialQuery = sanitizePlainText(searchParams.get('q') || '', 100);

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    TOOL_CATEGORIES.includes(initialCategory as ToolCategory)
      ? initialCategory
      : 'All'
  );

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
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

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <SeoHead
        title="All Free Student Tools — Calculators, Study Planners & Notes"
        description="Browse all 16 free student tools including Percentage Calculator, CGPA Calculator, Marks Calculator, Study Timetable Generator, Study Planner, and Notes Organizer."
        path="/tools"
      />

      <Breadcrumbs items={[{ label: 'All Tools' }]} />

      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-slate-900">
            All Student Tools ({TOOLS.length})
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Every calculator, study planner, and productivity utility—100% free
            with zero login required.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tools by name or keyword..."
            aria-label="Filter tools"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="mb-7 flex flex-wrap gap-2">
        {(['All', ...TOOL_CATEGORIES] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleCategorySelect(cat)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white shadow-xs'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 py-16 text-center text-sm text-slate-500">
          No tools matched "{query}". Try clearing the search or choosing "All".
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => (
            <ToolCard key={tool.id} tool={tool} showCategoryBadge />
          ))}
        </div>
      )}
    </div>
  );
}
