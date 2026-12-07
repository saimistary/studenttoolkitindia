import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  ChevronDown,
  GraduationCap,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AdSlot } from '@/components/common/AdSlot';
import { SeoHead } from '@/components/common/SeoHead';
import { ToolCard } from '@/components/common/ToolCard';
import { ToolIcon } from '@/components/common/ToolIcon';
import { BOARDS } from '@/data/boards';
import { POPULAR_TOOLS, TOOL_CATEGORIES, TOOLS } from '@/data/tools';
import { useRecentTools } from '@/hooks/useRecentTools';

const HOME_FAQS = [
  {
    q: 'Is Student Toolkit India completely free?',
    a: 'Yes. Every calculator, planner, timetable generator, and notes tool on Student Toolkit India is 100% free with no login, no subscription plans, and no locked premium features.',
  },
  {
    q: 'Do I need to create an account to save my study planner or notes?',
    a: 'No. Your Study Planner tasks, Weekly Timetable, Exam Countdowns, Daily Habits, and Notes are saved directly in your browser’s localStorage. You can also export JSON backups, TXT files, and PDFs anytime.',
  },
  {
    q: 'Are CBSE, Maharashtra SSC, HSC, and University rules hardcoded?',
    a: 'No. Because grading schemes, Best-of-5 rules, internal assessment weights, and CGPA-to-percentage formulas vary by board, university, and academic year, every calculator lets you customize subjects, maximum marks, passing thresholds, and conversion factors.',
  },
  {
    q: 'Does Student Toolkit India upload my marks or study notes to a server?',
    a: 'No. All calculations and local storage happen directly inside your browser. Your personal marks and notes stay on your device.',
  },
];

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { recentTools } = useRecentTools();
  const navigate = useNavigate();

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/tools?q=${encodeURIComponent(q)}` : '/tools');
  };

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Student Toolkit India',
    url: 'https://studenttoolkitindia.in/',
    description:
      'Everything a Student Needs. All in One Place. Free academic calculators, study timetable maker, study planner, and notes organizer.',
  };

  return (
    <>
      <SeoHead
        title="Student Toolkit India — Everything a Student Needs. All in One Place."
        description="Calculate your marks, plan your studies, organize your timetable and stay ahead in academics. 100% free student calculators and planners with no login required."
        path="/"
        structuredData={orgSchema}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-blue-50/80 via-white to-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1 text-xs font-semibold text-blue-700 shadow-2xs">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Everything a Student Needs. All in One Place.</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Your Complete Student Toolkit
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Calculate your marks, plan your studies, organize your timetable
              and stay ahead in academics. Everything you need, completely free.
            </p>

            {/* Prominent Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="relative mx-auto mt-8 max-w-xl"
            >
              <div className="flex items-center rounded-2xl border border-slate-300 bg-white p-1.5 shadow-sm transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
                <Search
                  className="ml-3 h-5 w-5 shrink-0 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search percentage calculator, CGPA, study timetable, notes..."
                  aria-label="Search student tools"
                  className="w-full bg-transparent px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Search
                </button>
              </div>

              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xl">
                  {searchResults.map((item) => (
                    <Link
                      key={item.id}
                      to={item.path}
                      className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 transition last:border-0 hover:bg-slate-50"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.accentBg} ${item.accentText}`}
                        >
                          <ToolIcon name={item.iconName} className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            {item.name}
                          </div>
                          <div className="text-xs text-slate-500">
                            {item.category}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400" />
                    </Link>
                  ))}
                </div>
              )}
            </form>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/tools"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700"
              >
                Explore Tools
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#popular-tools"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Popular Tools
              </a>
            </div>
          </div>

          {/* Factual Platform Facts (No invented visitor counts) */}
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { value: `${TOOLS.length} Tools`, label: 'Ready to Use Instantly' },
              { value: '100% Free', label: 'No Subscriptions Ever' },
              { value: 'Zero Login', label: 'No Account Required' },
              { value: 'Browser Local', label: 'Private Notes & Plans' },
            ].map((fact) => (
              <div
                key={fact.value}
                className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 text-center shadow-2xs"
              >
                <div className="font-display text-lg font-extrabold text-blue-600">
                  {fact.value}
                </div>
                <div className="mt-0.5 text-xs font-medium text-slate-600">
                  {fact.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AdSlot placement="below-hero" />

        {/* Popular Tools Section */}
        <section id="popular-tools" className="py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Popular Student Tools
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Essential academic calculators, planners, and note organizers
                ready to open immediately.
              </p>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline"
            >
              View All {TOOLS.length} Tools
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {POPULAR_TOOLS.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* Recently Used Tools (Real browser history) */}
        {recentTools.length > 0 && (
          <section className="border-t border-slate-200/80 py-10">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Recently Used Tools
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Quickly jump back into tools you opened in this browser.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {recentTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} showCategoryBadge />
              ))}
            </div>
          </section>
        )}

        {/* Browse by Education Board */}
        <section className="border-t border-slate-200/80 py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Browse by Education Board
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Customizable guides and tool setups for Indian school boards and
                universities.
              </p>
            </div>
            <Link
              to="/boards"
              className="text-sm font-semibold text-blue-600 hover:underline"
            >
              Compare Board Guides →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {BOARDS.map((board) => (
              <Link
                key={board.id}
                to={board.path}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                    {board.badge}
                  </span>
                  <h3 className="mt-2.5 font-display text-base font-bold text-slate-900 group-hover:text-blue-600">
                    {board.shortName}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {board.summary}
                  </p>
                </div>
                <span className="mt-4 text-xs font-semibold text-blue-600">
                  Open Guide →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Browse by Category */}
        <section className="border-t border-slate-200/80 py-12">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Browse by Category
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Explore all {TOOLS.length} utilities organized by academic workflow.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOOL_CATEGORIES.map((category) => {
              const catTools = TOOLS.filter((t) => t.category === category);
              return (
                <Link
                  key={category}
                  to={`/tools?category=${encodeURIComponent(category)}`}
                  className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition hover:border-blue-300 hover:bg-white hover:shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-blue-100/80 px-2.5 py-1 text-xs font-bold text-blue-700">
                      {catTools.length} Tools
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
                    {category}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                    {catTools.map((t) => t.shortName).join(', ')}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        <AdSlot placement="between-sections" />

        {/* Why Use Student Toolkit India */}
        <section className="border-t border-slate-200/80 py-12">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Why Use Student Toolkit India?
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Zap,
                title: 'Instant, Zero-Friction Access',
                desc: 'Open any calculator or planner and start typing immediately—no login screens, paywalls, or credit limits.',
              },
              {
                icon: BookOpenCheck,
                title: 'Built for Indian Academics',
                desc: 'Supports Theory + Practical + Internal splits, editable CGPA conversion factors, and board-agnostic inputs.',
              },
              {
                icon: Lock,
                title: 'Private Browser Storage',
                desc: 'Study plans, notes, and timetables stay locally in your browser with optional JSON, TXT, and PDF exports.',
              },
              {
                icon: ShieldCheck,
                title: 'Transparent Math',
                desc: 'Every tool explains its formula clearly and avoids assuming unverified pass/fail rules or universal university multipliers.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3.5 font-display text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="border-t border-slate-200/80 py-12">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center gap-2 text-blue-600">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-6 space-y-3">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-bold text-slate-900 sm:text-base"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
