import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SeoHead } from '@/components/common/SeoHead';

export function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <SeoHead
        title="Disclaimer — Student Toolkit India"
        description="Important academic disclaimer regarding institution-dependent CGPA conversion formulas, board passing rules, and local storage."
        path="/disclaimer"
      />

      <Breadcrumbs items={[{ label: 'Disclaimer' }]} />

      <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-600 shadow-xs sm:p-8">
        <h1 className="font-display text-3xl font-extrabold text-slate-900">
          Academic &amp; General Disclaimer
        </h1>
        <p>
          Student Toolkit India provides calculators and study organizers for
          convenience and educational planning. We are an independent student
          utility platform and are not affiliated with CBSE, MSBSHSE (Maharashtra
          SSC/HSC), CISCE, NTA, or any state board or university.
        </p>
        <p>
          <strong>Institution-Dependent Formulas:</strong> CGPA-to-percentage
          conversion multipliers, Best-of-Five rules, grace marks, and minimum
          passing criteria vary significantly across boards, universities, and
          academic years. Always verify official rules from your board,
          institution handbook, or printed marksheet.
        </p>
        <p>
          <strong>Local Storage Notice:</strong> Data saved in your browser
          remains on your device only. Student Toolkit India cannot recover
          notes or study plans erased when browser cache/site data is cleared.
        </p>
      </article>
    </div>
  );
}
