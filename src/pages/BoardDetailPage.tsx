import { AlertTriangle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SeoHead } from '@/components/common/SeoHead';
import { getBoardById } from '@/data/boards';
import { NotFoundPage } from './NotFoundPage';

export function BoardDetailPage() {
  const { boardId } = useParams<{ boardId: string }>();
  const board = boardId ? getBoardById(boardId) : undefined;

  if (!board) {
    return <NotFoundPage />;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <SeoHead
        title={board.seoTitle}
        description={board.seoDescription}
        path={board.path}
      />

      <Breadcrumbs
        items={[
          { label: 'Education Boards', to: '/boards' },
          { label: board.shortName },
        ]}
      />

      <header className="mb-8">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          {board.badge}
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-slate-900">
          {board.name}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          {board.overview}
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900">
          Recommended Tools for {board.shortName}
        </h2>
        <div className="grid gap-4">
          {board.howToUseTools.map((item) => (
            <Link
              key={item.toolPath}
              to={item.toolPath}
              className="group flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-blue-300 hover:shadow-md"
            >
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-blue-600">
                  {item.toolName}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {item.tip}
                </p>
              </div>
              <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-blue-600 transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
        <h2 className="font-display text-lg font-bold text-slate-900">
          Customizable Setup Highlights
        </h2>
        <ul className="mt-3 space-y-2">
          {board.customizableChecklist.map((point) => (
            <li
              key={point}
              className="flex items-center gap-2 text-sm text-slate-700"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-5 text-sm text-amber-900">
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <strong className="font-semibold">Official Verification Notice:</strong>{' '}
            {board.importantNotice}
          </div>
        </div>
      </div>
    </div>
  );
}
