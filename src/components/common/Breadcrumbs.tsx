import { ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="no-print mb-5 flex flex-wrap items-center gap-1.5 text-sm text-slate-500"
    >
      <Link
        to="/"
        className="inline-flex items-center gap-1 rounded px-1 py-0.5 transition hover:text-blue-600"
      >
        <Home className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          {item.to && idx < items.length - 1 ? (
            <Link
              to={item.to}
              className="rounded px-1 py-0.5 transition hover:text-blue-600"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-slate-800">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
