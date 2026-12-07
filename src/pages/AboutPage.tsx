import { CheckCircle2, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SeoHead } from '@/components/common/SeoHead';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <SeoHead
        title="About Us — Student Toolkit India"
        description="Learn about Student Toolkit India’s mission to provide 100% free, fast, privacy-respecting academic calculators and study tools for students."
        path="/about"
      />

      <Breadcrumbs items={[{ label: 'About Us' }]} />

      <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          <GraduationCap className="h-4 w-4" />
          Our Mission
        </div>
        <h1 className="font-display text-3xl font-extrabold text-slate-900">
          About Student Toolkit India
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          Student Toolkit India was created with one clear promise:{' '}
          <strong>every academic calculator, study planner, and organizer should be 100% free forever</strong>
          , without forced account sign-ups, paywalls, or misleading dark
          patterns.
        </p>
        <p className="text-sm leading-relaxed text-slate-600">
          Whether you are checking CBSE or state board subject percentages,
          splitting HSC theory and practical marks, computing credit-weighted
          university CGPA, or building a weekly study timetable before exams,
          every tool opens instantly and runs directly inside your browser.
        </p>

        <div className="rounded-2xl bg-slate-50 p-5">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Our Core Principles
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
            {[
              '100% free access to every utility—no subscriptions, credits, or locked features.',
              'Zero login or personal data collection required to use any tool.',
              'Transparent, customizable formulas that respect institutional differences.',
              'Local-first browser storage with full JSON, TXT, and PDF export controls.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-2">
          <Link
            to="/tools"
            className="inline-flex items-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Explore All Tools
          </Link>
        </div>
      </article>
    </div>
  );
}
