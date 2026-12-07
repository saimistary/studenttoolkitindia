import { ArrowRight, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SeoHead } from '@/components/common/SeoHead';
import { BOARDS } from '@/data/boards';

export function BoardsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <SeoHead
        title="Education Board Guides — CBSE, Maharashtra SSC, HSC, State Boards & College"
        description="Explore customizable calculator and study planner guides for CBSE, Maharashtra SSC, Maharashtra HSC, State Boards, and College/University students."
        path="/boards"
      />

      <Breadcrumbs items={[{ label: 'Education Boards' }]} />

      <div className="mb-8 max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          <GraduationCap className="h-4 w-4" />
          Board &amp; University Support
        </div>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-slate-900">
          Tools Tailored for Every Education Board
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          Examination structures, passing thresholds, and grading conversions
          differ across boards and universities. Our tools never lock you into
          unverified rules—pick your stream or board below for practical setup
          guides.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {BOARDS.map((board) => (
          <Link
            key={board.id}
            to={board.path}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
          >
            <div>
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                {board.badge}
              </span>
              <h2 className="mt-3 font-display text-xl font-bold text-slate-900 group-hover:text-blue-600">
                {board.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {board.summary}
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
              View Guide
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
