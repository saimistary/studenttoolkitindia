import { useEffect, useMemo } from 'react';
import { BookOpen, Info } from 'lucide-react';
import { TOOLS, getToolById } from '@/data/tools';
import { useRecentTools } from '@/hooks/useRecentTools';
import { AdSlot } from './AdSlot';
import { Breadcrumbs } from './Breadcrumbs';
import { SeoHead } from './SeoHead';
import { ToolCard } from './ToolCard';
import { ToolIcon } from './ToolIcon';

interface ToolLayoutProps {
  toolId: string;
  children: React.ReactNode;
}

export function ToolLayout({ toolId, children }: ToolLayoutProps) {
  const tool = getToolById(toolId);
  const { recordToolVisit } = useRecentTools();

  useEffect(() => {
    if (tool) {
      recordToolVisit(tool.id);
    }
  }, [tool, recordToolVisit]);

  const relatedTools = useMemo(() => {
    if (!tool) return [];
    const sameCategory = TOOLS.filter(
      (t) => t.id !== tool.id && t.category === tool.category
    );
    const others = TOOLS.filter(
      (t) => t.id !== tool.id && t.category !== tool.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [tool]);

  if (!tool) return null;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.name,
    description: tool.seoDescription,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <SeoHead
        title={tool.seoTitle}
        description={tool.seoDescription}
        path={tool.path}
        structuredData={structuredData}
      />

      <Breadcrumbs
        items={[
          { label: 'All Tools', to: '/tools' },
          { label: tool.name },
        ]}
      />

      <header className="no-print mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div
            className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl ${tool.accentBg} ${tool.accentText}`}
          >
            <ToolIcon name={tool.iconName} className="h-6 w-6" />
          </div>
          <div>
            <div className="mb-1 inline-flex items-center gap-2">
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                {tool.category}
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                100% Free • No Login
              </span>
            </div>
            <h1 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {tool.name}
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600 sm:text-base">
              {tool.description}
            </p>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <AdSlot placement="in-article" />

      <section
        aria-labelledby="tool-guide-heading"
        className="no-print mt-12 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8"
      >
        <div className="flex items-center gap-2.5 text-blue-600">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
          <h2
            id="tool-guide-heading"
            className="font-display text-xl font-bold text-slate-900"
          >
            {tool.guideTitle}
          </h2>
        </div>

        <ol className="mt-4 space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 list-decimal sm:text-base">
          {tool.guideSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>

        {tool.guideNotes.length > 0 && (
          <div className="mt-5 space-y-2 rounded-xl border border-blue-200/80 bg-blue-50/70 p-4 text-sm text-slate-700">
            {tool.guideNotes.map((note) => (
              <p key={note} className="flex items-start gap-2">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                  aria-hidden="true"
                />
                <span>{note}</span>
              </p>
            ))}
          </div>
        )}

        {tool.faqs.length > 0 && (
          <div className="mt-7 border-t border-slate-200 pt-6">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Frequently Asked Questions
            </h3>
            <dl className="mt-4 space-y-4">
              {tool.faqs.map((faq) => (
                <div key={faq.question}>
                  <dt className="font-semibold text-slate-900">
                    {faq.question}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </section>

      <section
        aria-labelledby="related-tools-heading"
        className="no-print mt-12"
      >
        <h2
          id="related-tools-heading"
          className="font-display text-xl font-bold text-slate-900"
        >
          Related Student Tools
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {relatedTools.map((rel) => (
            <ToolCard key={rel.id} tool={rel} showCategoryBadge />
          ))}
        </div>
      </section>

      <AdSlot placement="page-bottom" />
    </div>
  );
}
