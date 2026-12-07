import { Link } from 'react-router-dom';
import { SeoHead } from '@/components/common/SeoHead';

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <SeoHead
        title="Page Not Found"
        description="The requested page could not be found on Student Toolkit India."
        path="/404"
      />
      <div className="font-mono text-sm font-bold uppercase tracking-widest text-blue-600">
        404 Error
      </div>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm text-slate-600">
        The page you are looking for does not exist or may have moved. Jump back
        to the homepage or browse all free student tools.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          to="/"
          className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Go Home
        </Link>
        <Link
          to="/tools"
          className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Browse Tools
        </Link>
      </div>
    </div>
  );
}
