import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SeoHead } from '@/components/common/SeoHead';

export function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <SeoHead
        title="Terms and Conditions — Student Toolkit India"
        description="Terms of use for Student Toolkit India’s free academic calculators and study productivity tools."
        path="/terms"
      />

      <Breadcrumbs items={[{ label: 'Terms & Conditions' }]} />

      <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-600 shadow-xs sm:p-8">
        <h1 className="font-display text-3xl font-extrabold text-slate-900">
          Terms and Conditions
        </h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900">
            1. Free Educational Use
          </h2>
          <p>
            All tools on Student Toolkit India are provided free of charge for
            personal academic planning, estimation, and study organization.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900">
            2. User Responsibility &amp; Official Verification
          </h2>
          <p>
            While we design all calculators with strict input validation and
            clear mathematical formulas, students are responsible for verifying
            final figures, subject eligibility, passing requirements, and
            university conversion formulas against official board or university
            documents before submitting admissions or scholarship forms.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900">
            3. Local Data Backups
          </h2>
          <p>
            Because planner tasks, timetables, and notes are stored locally in
            your browser without cloud accounts, clearing browser storage or
            switching devices will not transfer saved items unless you export
            JSON, TXT, or PDF backups.
          </p>
        </section>
      </article>
    </div>
  );
}
