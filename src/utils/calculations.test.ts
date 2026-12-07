import { describe, expect, it } from 'vitest';
import {
  analyzeText,
  calculateAge,
  calculateAttendance,
  calculateAverageStats,
  calculateCgpaSummary,
  calculateMarksSummary,
  calculatePercentageSummary,
  calculateTargetMarks,
} from './calculations';

describe('calculatePercentageSummary', () => {
  it('computes accurate decimal percentage across multiple subjects', () => {
    const res = calculatePercentageSummary([
      { id: '1', name: 'Math', obtained: '92.5', maximum: '100' },
      { id: '2', name: 'Science', obtained: '77.5', maximum: '100' },
    ]);
    expect(res.hasErrors).toBe(false);
    expect(res.totalObtained).toBe(170);
    expect(res.totalMaximum).toBe(200);
    expect(res.overallPercentage).toBeCloseTo(85, 2);
  });

  it('rejects negative marks, obtained > maximum, and max <= 0', () => {
    const res = calculatePercentageSummary([
      { id: '1', name: 'A', obtained: '-5', maximum: '100' },
      { id: '2', name: 'B', obtained: '105', maximum: '100' },
      { id: '3', name: 'C', obtained: '50', maximum: '0' },
    ]);
    expect(res.hasErrors).toBe(true);
    expect(res.validCount).toBe(0);
    expect(res.subjects[0].error).toContain('negative');
    expect(res.subjects[1].error).toContain('exceed');
    expect(res.subjects[2].error).toContain('greater than zero');
  });
});

describe('calculateCgpaSummary', () => {
  it('computes credit-weighted CGPA and editable conversion formula', () => {
    const res = calculateCgpaSummary(
      [
        { id: '1', name: 'S1', gradePoint: '9', credits: '4' },
        { id: '2', name: 'S2', gradePoint: '8', credits: '2' },
      ],
      'weighted',
      10,
      true,
      9.5,
      0
    );
    // (9*4 + 8*2) / 6 = 52 / 6 = 8.6667
    expect(res.cgpa).toBeCloseTo(8.6667, 3);
    expect(res.totalCredits).toBe(6);
    expect(res.convertedPercentage).toBeCloseTo((52 / 6) * 9.5, 2);
  });

  it('supports simple average and offset conversion formula', () => {
    const res = calculateCgpaSummary(
      [
        { id: '1', name: 'S1', gradePoint: '8.75', credits: '4' },
        { id: '2', name: 'S2', gradePoint: '8.75', credits: '2' },
      ],
      'simple',
      10,
      true,
      10,
      0.75
    );
    expect(res.cgpa).toBeCloseTo(8.75, 2);
    expect(res.convertedPercentage).toBeCloseTo(80, 2);
  });
});

describe('calculateMarksSummary', () => {
  it('combines theory, practical, and internal without auto pass/fail when disabled', () => {
    const res = calculateMarksSummary(
      [
        {
          id: '1',
          name: 'Physics',
          theoryObtained: '50',
          theoryMax: '70',
          practicalObtained: '25',
          practicalMax: '30',
          internalObtained: '0',
          internalMax: '0',
        },
      ],
      {
        includeTheory: true,
        includePractical: true,
        includeInternal: true,
        passingEnabled: false,
        minOverallPercent: 35,
        minSubjectPercent: 35,
      }
    );
    expect(res.grandObtained).toBe(75);
    expect(res.grandMaximum).toBe(100);
    expect(res.overallPercentage).toBe(75);
    expect(res.overallPassed).toBeUndefined();
  });

  it('checks passing status only when explicitly configured', () => {
    const res = calculateMarksSummary(
      [
        {
          id: '1',
          name: 'Math',
          theoryObtained: '20',
          theoryMax: '80',
          practicalObtained: '0',
          practicalMax: '0',
          internalObtained: '10',
          internalMax: '20',
        },
      ],
      {
        includeTheory: true,
        includePractical: false,
        includeInternal: true,
        passingEnabled: true,
        minOverallPercent: 35,
        minSubjectPercent: 35,
      }
    );
    expect(res.overallPercentage).toBe(30);
    expect(res.overallPassed).toBe(false);
  });
});

describe('calculateAttendance', () => {
  it('calculates classes needed when below target', () => {
    const res = calculateAttendance(40, 60, 75);
    // (40 + x) / (60 + x) >= 0.75 => 40 + x >= 45 + 0.75x => 0.25x >= 5 => x = 20
    expect(res.valid).toBe(true);
    expect(res.status).toBe('below');
    expect(res.classesNeeded).toBe(20);
  });

  it('calculates classes skippable when above target', () => {
    const res = calculateAttendance(45, 50, 75);
    // 45 / (50 + y) >= 0.75 => 45 / 0.75 = 60 => y = 10
    expect(res.valid).toBe(true);
    expect(res.status).toBe('above');
    expect(res.classesCanMiss).toBe(10);
  });
});

describe('calculateAge, calculateAverageStats, calculateTargetMarks, analyzeText', () => {
  it('computes exact age accurately across months', () => {
    const res = calculateAge('2005-08-20', '2026-12-07');
    expect(res.valid).toBe(true);
    expect(res.years).toBe(21);
    expect(res.months).toBe(3);
    expect(res.days).toBe(17);
  });

  it('computes mean, median, mode, min, max', () => {
    const stats = calculateAverageStats([10, 20, 20, 40]);
    expect(stats?.mean).toBe(22.5);
    expect(stats?.median).toBe(20);
    expect(stats?.modes).toEqual([20]);
    expect(stats?.range).toBe(30);
  });

  it('computes required marks in remaining papers', () => {
    const res = calculateTargetMarks(240, 300, 200, 80);
    // 80% of 500 = 400; 400 - 240 = 160 needed out of 200 (80%)
    expect(res.valid).toBe(true);
    expect(res.marksNeededInRemaining).toBe(160);
    expect(res.requiredPercentageInRemaining).toBe(80);
    expect(res.achievable).toBe(true);
  });

  it('analyzes word count and character count accurately', () => {
    const analysis = analyzeText('Hello world.\n\nStudent Toolkit India is free!');
    expect(analysis.words).toBe(7);
    expect(analysis.paragraphs).toBe(2);
    expect(analysis.sentences).toBe(2);
  });
});
