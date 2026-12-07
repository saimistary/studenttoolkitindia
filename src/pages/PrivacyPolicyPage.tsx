import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SeoHead } from '@/components/common/SeoHead';

export function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <SeoHead
        title="Privacy Policy — Student Toolkit India"
        description="Read how Student Toolkit India handles local browser storage, zero account data collection, and future advertising disclosures."
        path="/privacy-policy"
      />

      <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />

      <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-600 shadow-xs sm:p-8">
        <h1 className="font-display text-3xl font-extrabold text-slate-900">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900">
            1. No Accounts or Personal Data Collection
          </h2>
          <p>
            Student Toolkit India does not require registration, login, email
            sign-up, or payment details. We do not collect or store your marks,
            timetables, study tasks, or notes on any server.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900">
            2. Local Browser Storage (localStorage)
          </h2>
          <p>
            Tools such as the Study Planner, Study Timetable Generator, Notes
            Organizer, Exam Countdown, Daily Habit Tracker, and Recently Used
            Tools store your preferences and entries locally in your browser’s{' '}
            <code>localStorage</code>. You can clear this data at any time via
            tool controls or your browser settings.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900">
            3. Advertising &amp; Cookies (Future Google AdSense Readiness)
          </h2>
          <p>
            To keep Student Toolkit India 100% free forever, we may display
            non-intrusive advertisements in the future through third-party
            advertising networks such as Google AdSense. When enabled, such
            partners may use cookies or similar technologies in accordance with
            applicable privacy laws and Google’s advertising policies to serve
            relevant ads.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900">
            4. Contact
          </h2>
          <p>
            If you have questions about this Privacy Policy, please reach us at{' '}
            <a
              href="mailto:contact@studenttoolkitindia.in"
              className="font-semibold text-blue-600 hover:underline"
            >
              contact@studenttoolkitindia.in
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
