import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ToolMeta } from '@/data/tools';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolMeta;
  showCategoryBadge?: boolean;
}

export function ToolCard({ tool, showCategoryBadge = false }: ToolCardProps) {
  return (
    <Link
      to={tool.path}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
    >
      <div>
        <div className="mb-4 flex items-start justify-between gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${tool.accentBg} ${tool.accentText}`}
          >
            <ToolIcon name={tool.iconName} className="h-6 w-6" />
          </div>
          {showCategoryBadge && (
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
              {tool.category}
            </span>
          )}
        </div>
        <h3 className="font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600">
          {tool.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          {tool.description}
        </p>
      </div>

      <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
        <span>Open Tool</span>
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
