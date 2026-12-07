export const MAX_IMPORT_FILE_BYTES = 512 * 1024; // 512 KB
export const MAX_JSON_STORAGE_CHARS = 2_000_000;
export const MAX_STUDY_TASKS = 500;
export const MAX_NOTES = 200;
export const MAX_NOTE_CONTENT_LENGTH = 50_000;
export const MAX_TIMETABLE_SESSIONS = 200;
export const MAX_WORD_COUNTER_CHARS = 250_000;

const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/**
 * Parses JSON safely while stripping prototype-pollution keys and bounding input size.
 */
export function safeJsonParse<T>(raw: string): T | null {
  if (typeof raw !== 'string' || raw.length === 0 || raw.length > MAX_JSON_STORAGE_CHARS) {
    return null;
  }
  try {
    return JSON.parse(raw, (key, value) => {
      if (DANGEROUS_KEYS.has(key)) {
        return undefined;
      }
      return value;
    }) as T;
  } catch {
    return null;
  }
}

function stripControlChars(input: string, allowNewlines: boolean): string {
  let out = '';
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    const isLineBreak = code === 10 || code === 13 || code === 9;
    if (code === 127 || (code < 32 && !(allowNewlines && isLineBreak))) {
      if (!allowNewlines && isLineBreak) out += ' ';
      continue;
    }
    out += input[i];
  }
  return out;
}

/**
 * Strips ASCII control characters and caps string length.
 */
export function sanitizePlainText(
  value: unknown,
  maxLength = 200,
  allowNewlines = false
): string {
  if (typeof value !== 'string') return '';
  return stripControlChars(value, allowNewlines).trim().slice(0, maxLength);
}

/**
 * Prevents CRLF / header injection in mailto: URIs.
 */
export function stripHeaderInjection(value: string, maxLength = 150): string {
  return value
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/%0[ad]/gi, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Neutralizes CSV formula injection (=, +, -, @, tab, CR) and quotes safely.
 */
export function escapeCsvCell(value: unknown): string {
  const str = sanitizePlainText(value, 500, false);
  const formulaSafe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${formulaSafe.replace(/"/g, '""')}"`;
}

/**
 * Produces a safe single-segment filename without path traversal or unsafe characters.
 */
export function sanitizeFilename(
  rawName: string,
  fallback = 'export',
  maxLength = 64
): string {
  const slug = rawName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, maxLength);
  return slug || fallback;
}

/**
 * Escapes HTML-sensitive characters inside JSON-LD script blocks to prevent </script> breakout.
 */
export function safeJsonLdStringify(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

/**
 * Validates #RRGGBB hex colors for style bindings.
 */
export function validateHexColor(
  color: unknown,
  fallback = '#2563eb'
): string {
  if (typeof color === 'string' && /^#[0-9a-fA-F]{6}$/.test(color)) {
    return color;
  }
  return fallback;
}

/**
 * Validates internal SPA paths to block open redirects (e.g. //evil.com, /\evil.com, javascript:).
 */
export function isSafeInternalPath(path: string): boolean {
  if (typeof path !== 'string' || !path.startsWith('/')) return false;
  if (path.startsWith('//') || path.startsWith('/\\')) return false;
  for (let i = 0; i < path.length; i += 1) {
    const code = path.charCodeAt(i);
    if (code < 32 || code === 127) return false;
  }
  return true;
}

export interface ImportedStudyTask {
  id: string;
  subject: string;
  topic: string;
  targetDate: string;
  durationMinutes: number;
  completed: boolean;
  needsRevision: boolean;
  createdAt: string;
}

export function isValidIsoDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const dt = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(dt.getTime()) && dt.toISOString().startsWith(value);
}

export function validateStudyPlannerImport(
  rawText: string,
  fallbackDate: string
):
  | { ok: true; tasks: ImportedStudyTask[]; dailyGoalMinutes?: number }
  | { ok: false; error: string } {
  const parsed = safeJsonParse<unknown>(rawText);
  if (!parsed || (typeof parsed !== 'object' && !Array.isArray(parsed))) {
    return { ok: false, error: 'Invalid JSON file format.' };
  }

  const rawTasks = Array.isArray(parsed)
    ? parsed
    : (parsed as { tasks?: unknown }).tasks;

  if (!Array.isArray(rawTasks)) {
    return {
      ok: false,
      error: 'Backup file does not contain a valid study tasks array.',
    };
  }

  if (rawTasks.length > MAX_STUDY_TASKS) {
    return {
      ok: false,
      error: `Import exceeds maximum limit of ${MAX_STUDY_TASKS} tasks.`,
    };
  }

  const tasks: ImportedStudyTask[] = [];
  for (const item of rawTasks) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const subject = sanitizePlainText(rec.subject, 80);
    const topic = sanitizePlainText(rec.topic, 200);
    if (!subject || !topic) continue;

    const rawDuration = Number(rec.durationMinutes);
    const durationMinutes = Number.isFinite(rawDuration)
      ? Math.min(1440, Math.max(5, Math.round(rawDuration)))
      : 30;

    const targetDate = isValidIsoDate(rec.targetDate)
      ? rec.targetDate
      : fallbackDate;

    const rawCreated =
      typeof rec.createdAt === 'string' &&
      !Number.isNaN(Date.parse(rec.createdAt))
        ? rec.createdAt
        : new Date().toISOString();

    tasks.push({
      id:
        sanitizePlainText(rec.id, 64) ||
        `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      subject,
      topic,
      targetDate,
      durationMinutes,
      completed: Boolean(rec.completed),
      needsRevision: Boolean(rec.needsRevision),
      createdAt: rawCreated,
    });
  }

  let dailyGoalMinutes: number | undefined;
  if (!Array.isArray(parsed)) {
    const rawGoal = Number((parsed as { dailyGoalMinutes?: unknown }).dailyGoalMinutes);
    if (Number.isFinite(rawGoal) && rawGoal >= 15 && rawGoal <= 960) {
      dailyGoalMinutes = Math.round(rawGoal);
    }
  }

  return { ok: true, tasks, dailyGoalMinutes };
}
