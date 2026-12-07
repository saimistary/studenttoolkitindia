import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { StudyPlannerPage } from '@/pages/tools/StudyPlannerPage';
import { NotesOrganizerPage } from '@/pages/tools/NotesOrganizerPage';
import {
  escapeCsvCell,
  isSafeInternalPath,
  MAX_IMPORT_FILE_BYTES,
  MAX_STUDY_TASKS,
  safeJsonLdStringify,
  safeJsonParse,
  sanitizeFilename,
  sanitizePlainText,
  stripHeaderInjection,
  validateHexColor,
  validateStudyPlannerImport,
} from './security';

describe('Security Controls — Unit Tests', () => {
  it('safeJsonParse strips prototype-pollution keys and rejects oversized JSON', () => {
    const malicious = '{"__proto__":{"polluted":true},"constructor":{"x":1},"ok":"yes"}';
    const parsed = safeJsonParse<Record<string, unknown>>(malicious);
    expect(parsed).toEqual({ ok: 'yes' });
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();

    const oversized = `"${'a'.repeat(2_000_005)}"`;
    expect(safeJsonParse(oversized)).toBeNull();
  });

  it('sanitizePlainText strips control characters and caps length', () => {
    const raw = 'Hello\x00\x07World\nNext';
    expect(sanitizePlainText(raw, 10, false)).toBe('HelloWorld');
    expect(sanitizePlainText('A'.repeat(50), 12)).toHaveLength(12);
  });

  it('stripHeaderInjection removes CR/LF and percent-encoded newlines', () => {
    expect(stripHeaderInjection('Test%0d%0aBcc:evil@example.com\r\n')).toBe(
      'TestBcc:evil@example.com'
    );
  });

  it('escapeCsvCell neutralizes spreadsheet formula injection', () => {
    expect(escapeCsvCell('=cmd|"/C calc"!A0')).toBe('"\'=cmd|""/C calc""!A0"');
    expect(escapeCsvCell('+1+1')).toBe('"\'+1+1"');
    expect(escapeCsvCell('@SUM(A1:A2)')).toBe('"\'@SUM(A1:A2)"');
    expect(escapeCsvCell('Mathematics')).toBe('"Mathematics"');
  });

  it('sanitizeFilename prevents path traversal and special chars', () => {
    expect(sanitizeFilename('../../etc/passwd')).toBe('etc-passwd');
    expect(sanitizeFilename('///...')).toBe('export');
  });

  it('safeJsonLdStringify escapes </script> breakout sequences', () => {
    const serialized = safeJsonLdStringify({
      name: '</script><script>alert(1)</script>',
    });
    expect(serialized).not.toContain('</script>');
    expect(serialized).toContain('\\u003c/script\\u003e');
  });

  it('validateHexColor blocks CSS injection payloads', () => {
    expect(validateHexColor('#2563eb')).toBe('#2563eb');
    expect(validateHexColor('red; background: url(https://evil.test)')).toBe(
      '#2563eb'
    );
  });

  it('isSafeInternalPath blocks open redirects and dangerous schemes', () => {
    expect(isSafeInternalPath('/tools/cgpa-calculator')).toBe(true);
    expect(isSafeInternalPath('//evil.com')).toBe(false);
    expect(isSafeInternalPath('/\\evil.com')).toBe(false);
    expect(isSafeInternalPath('https://evil.com')).toBe(false);
    expect(isSafeInternalPath('javascript:alert(1)')).toBe(false);
  });

  it('validateStudyPlannerImport enforces bounds, date format, and max task limit', () => {
    const tooMany = Array.from({ length: MAX_STUDY_TASKS + 1 }, (_, i) => ({
      subject: `S${i}`,
      topic: `T${i}`,
    }));
    const overLimitRes = validateStudyPlannerImport(
      JSON.stringify({ tasks: tooMany }),
      '2026-12-07'
    );
    expect(overLimitRes.ok).toBe(false);

    const validRes = validateStudyPlannerImport(
      JSON.stringify({
        dailyGoalMinutes: 9999,
        tasks: [
          {
            subject: 'Physics\x00',
            topic: 'Optics',
            targetDate: 'invalid-date',
            durationMinutes: 99999,
          },
        ],
      }),
      '2026-12-07'
    );
    expect(validRes.ok).toBe(true);
    if (validRes.ok) {
      expect(validRes.tasks[0].subject).toBe('Physics');
      expect(validRes.tasks[0].targetDate).toBe('2026-12-07');
      expect(validRes.tasks[0].durationMinutes).toBe(1440);
      expect(validRes.dailyGoalMinutes).toBeUndefined();
    }
  });
});

describe('Security Controls — UI Integration Tests', () => {
  it('StudyPlannerPage rejects non-JSON and oversized import files', () => {
    window.localStorage.clear();
    render(
      <MemoryRouter>
        <StudyPlannerPage />
      </MemoryRouter>
    );

    const input = screen.getByLabelText('Import study plan JSON file');

    const badExtFile = new File(['{}'], 'malware.html', { type: 'text/html' });
    fireEvent.change(input, { target: { files: [badExtFile] } });
    expect(
      screen.getByText(/only \.json backup files are permitted/i)
    ).toBeInTheDocument();

    const oversizedPayload = 'a'.repeat(MAX_IMPORT_FILE_BYTES + 10);
    const bigFile = new File([oversizedPayload], 'huge.json', {
      type: 'application/json',
    });
    fireEvent.change(input, { target: { files: [bigFile] } });
    expect(
      screen.getByText(/exceeds the 512 kb maximum import size limit/i)
    ).toBeInTheDocument();
  });

  it('NotesOrganizerPage safely escapes HTML/script markup in Formatted Preview', () => {
    window.localStorage.clear();
    render(
      <MemoryRouter>
        <NotesOrganizerPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /create first note/i }));
    const textarea = screen.getByLabelText('Note content');
    fireEvent.change(textarea, {
      target: { value: '<img src=x onerror="alert(1)" /><script>evil()</script>' },
    });

    fireEvent.click(screen.getByRole('button', { name: /formatted preview/i }));
    expect(
      screen.getByText('<img src=x onerror="alert(1)" /><script>evil()</script>')
    ).toBeInTheDocument();
    expect(document.querySelector('img[src="x"]')).toBeNull();
  });
});
