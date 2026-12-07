import { useCallback, useEffect, useState } from 'react';
import { getToolById, type ToolMeta } from '@/data/tools';
import { safeJsonParse } from '@/utils/security';

const RECENT_KEY = 'sti_recent_tools';
const MAX_RECENT = 6;

function readRecentIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed = safeJsonParse<unknown>(raw);
    if (Array.isArray(parsed)) {
      return parsed
        .filter((item): item is string => typeof item === 'string' && Boolean(getToolById(item)))
        .slice(0, MAX_RECENT);
    }
  } catch {
    // Ignore invalid JSON
  }
  return [];
}

export function useRecentTools() {
  const [recentIds, setRecentIds] = useState<string[]>(readRecentIds);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(recentIds));
    } catch {
      // Ignore storage errors
    }
  }, [recentIds]);

  const recordToolVisit = useCallback((toolId: string) => {
    setRecentIds((prev) => {
      const next = [toolId, ...prev.filter((id) => id !== toolId)].slice(
        0,
        MAX_RECENT
      );
      return next;
    });
  }, []);

  const clearRecentTools = useCallback(() => {
    setRecentIds([]);
    try {
      window.localStorage.removeItem(RECENT_KEY);
    } catch {
      // Ignore errors
    }
  }, []);

  const recentTools: ToolMeta[] = recentIds
    .map((id) => getToolById(id))
    .filter((t): t is ToolMeta => Boolean(t));

  return { recentTools, recordToolVisit, clearRecentTools };
}
