import {
  Award,
  BarChart3,
  Calculator,
  Calendar,
  CalendarDays,
  CheckSquare,
  Clock,
  FileText,
  Flame,
  GraduationCap,
  Percent,
  Sparkles,
  Target,
  Timer,
  Type,
  UserCheck,
} from 'lucide-react';
import type { ToolMeta } from '@/data/tools';

interface ToolIconProps {
  name: ToolMeta['iconName'];
  className?: string;
}

const ICON_MAP = {
  Percent,
  GraduationCap,
  Calculator,
  CalendarDays,
  CheckSquare,
  FileText,
  UserCheck,
  Timer,
  Calendar,
  BarChart3,
  Award,
  Target,
  Clock,
  Flame,
  Sparkles,
  Type,
};

export function ToolIcon({ name, className = 'h-5 w-5' }: ToolIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
