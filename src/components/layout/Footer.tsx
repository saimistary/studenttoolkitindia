import { Link } from 'react-router-dom';
import { BOARDS } from '@/data/boards';
import { POPULAR_TOOLS } from '@/data/tools';
import { Logo } from '@/components/common/Logo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Logo />
            <p className="text-sm leading-relaxed text-slate-600">
              Everything a Student Needs. All in One Place. Free academic
              calculators, study planners, and productivity tools built for
              students in India and worldwide.
            </p>
            <p className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              100% Free Forever • No Login Required
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900">
              Popular Tools
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {POPULAR_TOOLS.map((tool) => (
                <li key={tool.id}>
                  <Link
                    to={tool.path}
                    className="text-slate-600 transition hover:text-blue-600"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/tools"
                  className="font-medium text-blue-600 transition hover:underline"
                >
                  View All 16 Tools →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900">
              Education Boards
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {BOARDS.map((board) => (
                <li key={board.id}>
                  <Link
                    to={board.path}
                    className="text-slate-600 transition hover:text-blue-600"
                  >
                    {board.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/boards"
                  className="font-medium text-blue-600 transition hover:underline"
                >
                  All Board Guides →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900">
              Information &amp; Legal
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  to="/about"
                  className="text-slate-600 transition hover:text-blue-600"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-slate-600 transition hover:text-blue-600"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-slate-600 transition hover:text-blue-600"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-slate-600 transition hover:text-blue-600"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="text-slate-600 transition hover:text-blue-600"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {year} Student Toolkit India. Built for students—free forever with
            no accounts or paywalls.
          </p>
          <p>
            Calculations run locally in your browser. Verify official board and
            university rules before final submissions.
          </p>
        </div>
      </div>
    </footer>
  );
}
