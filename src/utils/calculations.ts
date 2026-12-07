export interface PercentageSubject {
  id: string;
  name: string;
  obtained: string;
  maximum: string;
}

export interface PercentageSubjectResult {
  id: string;
  name: string;
  obtained: number;
  maximum: number;
  percentage: number;
  error?: string;
}

export interface PercentageSummary {
  subjects: PercentageSubjectResult[];
  totalObtained: number;
  totalMaximum: number;
  overallPercentage: number;
  validCount: number;
  hasErrors: boolean;
}

export function calculatePercentageSummary(
  subjects: PercentageSubject[]
): PercentageSummary {
  let totalObtained = 0;
  let totalMaximum = 0;
  let validCount = 0;
  let hasErrors = false;

  const results: PercentageSubjectResult[] = subjects.map((subj, idx) => {
    const label = subj.name.trim() || `Subject ${idx + 1}`;
    const obtainedRaw = subj.obtained.trim();
    const maximumRaw = subj.maximum.trim();

    if (obtainedRaw === '') {
      if (maximumRaw !== '' && !Number.isNaN(Number(maximumRaw)) && Number(maximumRaw) <= 0) {
        hasErrors = true;
        return {
          id: subj.id,
          name: label,
          obtained: 0,
          maximum: Number(maximumRaw),
          percentage: 0,
          error: 'Maximum marks must be greater than zero',
        };
      }
      return {
        id: subj.id,
        name: label,
        obtained: 0,
        maximum: 0,
        percentage: 0,
        error: 'Enter obtained marks',
      };
    }

    if (maximumRaw === '') {
      hasErrors = true;
      return {
        id: subj.id,
        name: label,
        obtained: Number(obtainedRaw) || 0,
        maximum: 0,
        percentage: 0,
        error: 'Enter maximum marks',
      };
    }

    const obtained = Number(obtainedRaw);
    const maximum = Number(maximumRaw);

    if (Number.isNaN(obtained) || Number.isNaN(maximum)) {
      hasErrors = true;
      return {
        id: subj.id,
        name: label,
        obtained: 0,
        maximum: 0,
        percentage: 0,
        error: 'Enter valid numeric marks',
      };
    }

    if (obtained < 0) {
      hasErrors = true;
      return {
        id: subj.id,
        name: label,
        obtained,
        maximum,
        percentage: 0,
        error: 'Obtained marks cannot be negative',
      };
    }

    if (maximum <= 0) {
      hasErrors = true;
      return {
        id: subj.id,
        name: label,
        obtained,
        maximum,
        percentage: 0,
        error: 'Maximum marks must be greater than zero',
      };
    }

    if (obtained > maximum) {
      hasErrors = true;
      return {
        id: subj.id,
        name: label,
        obtained,
        maximum,
        percentage: 0,
        error: 'Obtained marks cannot exceed maximum marks',
      };
    }

    const percentage = (obtained / maximum) * 100;
    totalObtained += obtained;
    totalMaximum += maximum;
    validCount += 1;

    return {
      id: subj.id,
      name: label,
      obtained,
      maximum,
      percentage,
    };
  });

  const overallPercentage =
    totalMaximum > 0 ? (totalObtained / totalMaximum) * 100 : 0;

  return {
    subjects: results,
    totalObtained,
    totalMaximum,
    overallPercentage,
    validCount,
    hasErrors,
  };
}

export interface CgpaSubject {
  id: string;
  name: string;
  gradePoint: string;
  credits: string;
}

export interface CgpaSummary {
  cgpa: number;
  totalCredits: number;
  validSubjects: number;
  convertedPercentage: number | null;
  errors: Record<string, string>;
}

export function calculateCgpaSummary(
  subjects: CgpaSubject[],
  mode: 'weighted' | 'simple',
  maxGradeScale: number,
  conversionEnabled: boolean,
  conversionMultiplier: number,
  conversionOffset: number
): CgpaSummary {
  const errors: Record<string, string> = {};
  let weightedSum = 0;
  let totalCredits = 0;
  let simpleSum = 0;
  let validSubjects = 0;

  subjects.forEach((subj) => {
    const gpRaw = subj.gradePoint.trim();
    const crRaw = subj.credits.trim();

    if (gpRaw === '') return;

    const gp = Number(gpRaw);
    if (Number.isNaN(gp) || gp < 0 || gp > maxGradeScale) {
      errors[subj.id] = `Grade point must be between 0 and ${maxGradeScale}`;
      return;
    }

    if (mode === 'weighted') {
      const credits = Number(crRaw);
      if (crRaw === '' || Number.isNaN(credits) || credits <= 0) {
        errors[subj.id] = 'Credits must be greater than 0';
        return;
      }
      weightedSum += gp * credits;
      totalCredits += credits;
      validSubjects += 1;
    } else {
      simpleSum += gp;
      validSubjects += 1;
    }
  });

  const cgpa =
    mode === 'weighted'
      ? totalCredits > 0
        ? weightedSum / totalCredits
        : 0
      : validSubjects > 0
        ? simpleSum / validSubjects
        : 0;

  let convertedPercentage: number | null = null;
  if (conversionEnabled && validSubjects > 0) {
    const rawPct = (cgpa - conversionOffset) * conversionMultiplier;
    convertedPercentage = Math.max(0, Math.min(100, rawPct));
  }

  return {
    cgpa,
    totalCredits,
    validSubjects,
    convertedPercentage,
    errors,
  };
}

export interface MarksSubjectInput {
  id: string;
  name: string;
  theoryObtained: string;
  theoryMax: string;
  practicalObtained: string;
  practicalMax: string;
  internalObtained: string;
  internalMax: string;
}

export interface MarksConfig {
  includeTheory: boolean;
  includePractical: boolean;
  includeInternal: boolean;
  passingEnabled: boolean;
  minOverallPercent: number;
  minSubjectPercent: number;
}

export interface MarksSubjectResult {
  id: string;
  name: string;
  obtainedTotal: number;
  maximumTotal: number;
  percentage: number;
  error?: string;
  passedSubject?: boolean;
}

export interface MarksSummary {
  subjects: MarksSubjectResult[];
  grandObtained: number;
  grandMaximum: number;
  overallPercentage: number;
  hasErrors: boolean;
  overallPassed?: boolean;
}

export function calculateMarksSummary(
  subjects: MarksSubjectInput[],
  config: MarksConfig
): MarksSummary {
  let grandObtained = 0;
  let grandMaximum = 0;
  let hasErrors = false;
  let allSubjectsPassed = true;

  const results: MarksSubjectResult[] = subjects.map((s, idx) => {
    const name = s.name.trim() || `Subject ${idx + 1}`;
    const components: { obt: string; max: string; label: string }[] = [];
    if (config.includeTheory) {
      components.push({
        obt: s.theoryObtained,
        max: s.theoryMax,
        label: 'Theory',
      });
    }
    if (config.includePractical) {
      components.push({
        obt: s.practicalObtained,
        max: s.practicalMax,
        label: 'Practical',
      });
    }
    if (config.includeInternal) {
      components.push({
        obt: s.internalObtained,
        max: s.internalMax,
        label: 'Internal',
      });
    }

    const hasAnyObtained = components.some((c) => c.obt.trim() !== '');
    if (!hasAnyObtained) {
      return {
        id: s.id,
        name,
        obtainedTotal: 0,
        maximumTotal: 0,
        percentage: 0,
      };
    }

    let obtainedTotal = 0;
    let maximumTotal = 0;
    let error: string | undefined;

    for (const comp of components) {
      const obtStr = comp.obt.trim();
      const maxStr = comp.max.trim();
      if (obtStr === '' && maxStr === '') continue;

      const obt = obtStr === '' ? 0 : Number(obtStr);
      const max = maxStr === '' ? 0 : Number(maxStr);

      if (Number.isNaN(obt) || Number.isNaN(max)) {
        error = `${comp.label} marks must be numeric`;
        break;
      }
      if (obt < 0 || max < 0) {
        error = `${comp.label} marks cannot be negative`;
        break;
      }
      if (obt > max) {
        error = `${comp.label} obtained (${obt}) exceeds max (${max})`;
        break;
      }
      obtainedTotal += obt;
      maximumTotal += max;
    }

    if (error) {
      hasErrors = true;
      allSubjectsPassed = false;
      return {
        id: s.id,
        name,
        obtainedTotal: 0,
        maximumTotal: 0,
        percentage: 0,
        error,
      };
    }

    if (maximumTotal <= 0) {
      return {
        id: s.id,
        name,
        obtainedTotal: 0,
        maximumTotal: 0,
        percentage: 0,
        error: 'Set at least one component max > 0',
      };
    }

    const percentage = (obtainedTotal / maximumTotal) * 100;
    grandObtained += obtainedTotal;
    grandMaximum += maximumTotal;

    let passedSubject: boolean | undefined;
    if (config.passingEnabled) {
      passedSubject = percentage >= config.minSubjectPercent;
      if (!passedSubject) allSubjectsPassed = false;
    }

    return {
      id: s.id,
      name,
      obtainedTotal,
      maximumTotal,
      percentage,
      passedSubject,
    };
  });

  const overallPercentage =
    grandMaximum > 0 ? (grandObtained / grandMaximum) * 100 : 0;

  let overallPassed: boolean | undefined;
  if (config.passingEnabled && grandMaximum > 0 && !hasErrors) {
    overallPassed =
      allSubjectsPassed && overallPercentage >= config.minOverallPercent;
  }

  return {
    subjects: results,
    grandObtained,
    grandMaximum,
    overallPercentage,
    hasErrors,
    overallPassed,
  };
}

export interface AttendanceResult {
  valid: boolean;
  error?: string;
  currentPercentage: number;
  status: 'above' | 'exact' | 'below';
  classesNeeded: number;
  classesCanMiss: number;
}

export function calculateAttendance(
  attended: number,
  total: number,
  targetPercent: number
): AttendanceResult {
  if (
    Number.isNaN(attended) ||
    Number.isNaN(total) ||
    Number.isNaN(targetPercent)
  ) {
    return {
      valid: false,
      error: 'Enter valid numbers.',
      currentPercentage: 0,
      status: 'below',
      classesNeeded: 0,
      classesCanMiss: 0,
    };
  }
  if (total <= 0) {
    return {
      valid: false,
      error: 'Total classes must be greater than 0.',
      currentPercentage: 0,
      status: 'below',
      classesNeeded: 0,
      classesCanMiss: 0,
    };
  }
  if (attended < 0 || attended > total) {
    return {
      valid: false,
      error: 'Attended classes must be between 0 and total classes.',
      currentPercentage: 0,
      status: 'below',
      classesNeeded: 0,
      classesCanMiss: 0,
    };
  }
  if (targetPercent <= 0 || targetPercent > 100) {
    return {
      valid: false,
      error: 'Target percentage must be between 1 and 100.',
      currentPercentage: 0,
      status: 'below',
      classesNeeded: 0,
      classesCanMiss: 0,
    };
  }

  const currentPercentage = (attended / total) * 100;
  const targetRatio = targetPercent / 100;

  if (Math.abs(currentPercentage - targetPercent) < 0.0001) {
    return {
      valid: true,
      currentPercentage,
      status: 'exact',
      classesNeeded: 0,
      classesCanMiss: 0,
    };
  }

  if (currentPercentage < targetPercent) {
    // (attended + x) / (total + x) >= targetRatio
    // attended + x >= targetRatio * total + targetRatio * x
    // x * (1 - targetRatio) >= targetRatio * total - attended
    if (targetRatio >= 1) {
      return {
        valid: true,
        currentPercentage,
        status: 'below',
        classesNeeded: Infinity,
        classesCanMiss: 0,
      };
    }
    const needed = Math.ceil(
      (targetRatio * total - attended) / (1 - targetRatio)
    );
    return {
      valid: true,
      currentPercentage,
      status: 'below',
      classesNeeded: Math.max(0, needed),
      classesCanMiss: 0,
    };
  }

  // attended / (total + y) >= targetRatio => y <= attended / targetRatio - total
  const canMiss = Math.floor(attended / targetRatio - total);
  return {
    valid: true,
    currentPercentage,
    status: 'above',
    classesNeeded: 0,
    classesCanMiss: Math.max(0, canMiss),
  };
}

export interface AgeResult {
  valid: boolean;
  error?: string;
  years: number;
  months: number;
  days: number;
  totalDays: number;
  daysUntilNextBirthday: number;
}

export function calculateAge(dobStr: string, asOfStr: string): AgeResult {
  if (!dobStr || !asOfStr) {
    return {
      valid: false,
      error: 'Select both dates.',
      years: 0,
      months: 0,
      days: 0,
      totalDays: 0,
      daysUntilNextBirthday: 0,
    };
  }

  const dob = new Date(`${dobStr}T00:00:00`);
  const asOf = new Date(`${asOfStr}T00:00:00`);

  if (Number.isNaN(dob.getTime()) || Number.isNaN(asOf.getTime())) {
    return {
      valid: false,
      error: 'Invalid date format.',
      years: 0,
      months: 0,
      days: 0,
      totalDays: 0,
      daysUntilNextBirthday: 0,
    };
  }

  if (dob > asOf) {
    return {
      valid: false,
      error: 'Date of Birth cannot be after the target date.',
      years: 0,
      months: 0,
      days: 0,
      totalDays: 0,
      daysUntilNextBirthday: 0,
    };
  }

  let years = asOf.getFullYear() - dob.getFullYear();
  let months = asOf.getMonth() - dob.getMonth();
  let days = asOf.getDate() - dob.getDate();

  if (days < 0) {
    const prevMonth = new Date(asOf.getFullYear(), asOf.getMonth(), 0);
    days += prevMonth.getDate();
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const msPerDay = 1000 * 60 * 60 * 24;
  const totalDays = Math.round((asOf.getTime() - dob.getTime()) / msPerDay);

  let nextBirthday = new Date(
    asOf.getFullYear(),
    dob.getMonth(),
    dob.getDate()
  );
  if (nextBirthday < asOf) {
    nextBirthday = new Date(
      asOf.getFullYear() + 1,
      dob.getMonth(),
      dob.getDate()
    );
  }
  const daysUntilNextBirthday = Math.round(
    (nextBirthday.getTime() - asOf.getTime()) / msPerDay
  );

  return {
    valid: true,
    years,
    months,
    days,
    totalDays,
    daysUntilNextBirthday,
  };
}

export interface AverageStats {
  count: number;
  sum: number;
  mean: number;
  median: number;
  modes: number[];
  min: number;
  max: number;
  range: number;
}

export function calculateAverageStats(numbers: number[]): AverageStats | null {
  if (numbers.length === 0) return null;
  const sorted = [...numbers].sort((a, b) => a - b);
  const count = sorted.length;
  const sum = sorted.reduce((acc, n) => acc + n, 0);
  const mean = sum / count;
  const mid = Math.floor(count / 2);
  const median =
    count % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];

  const freq = new Map<number, number>();
  let maxFreq = 0;
  for (const n of sorted) {
    const f = (freq.get(n) ?? 0) + 1;
    freq.set(n, f);
    if (f > maxFreq) maxFreq = f;
  }
  const modes =
    maxFreq > 1
      ? Array.from(freq.entries())
          .filter(([, f]) => f === maxFreq)
          .map(([val]) => val)
      : [];

  const min = sorted[0];
  const max = sorted[count - 1];

  return {
    count,
    sum,
    mean,
    median,
    modes,
    min,
    max,
    range: max - min,
  };
}

export interface TargetMarksResult {
  valid: boolean;
  error?: string;
  totalMax: number;
  totalRequired: number;
  marksNeededInRemaining: number;
  requiredPercentageInRemaining: number;
  achievable: boolean;
  maxPossibleOverallPercentage: number;
}

export function calculateTargetMarks(
  obtainedSoFar: number,
  maxSoFar: number,
  remainingMax: number,
  targetOverallPercent: number
): TargetMarksResult {
  if (
    obtainedSoFar < 0 ||
    maxSoFar < 0 ||
    remainingMax <= 0 ||
    obtainedSoFar > maxSoFar ||
    targetOverallPercent < 0 ||
    targetOverallPercent > 100
  ) {
    return {
      valid: false,
      error:
        'Check inputs: obtained <= current max, remaining max > 0, target 0–100%.',
      totalMax: 0,
      totalRequired: 0,
      marksNeededInRemaining: 0,
      requiredPercentageInRemaining: 0,
      achievable: false,
      maxPossibleOverallPercentage: 0,
    };
  }

  const totalMax = maxSoFar + remainingMax;
  const totalRequired = (targetOverallPercent / 100) * totalMax;
  const marksNeededInRemaining = totalRequired - obtainedSoFar;
  const requiredPercentageInRemaining =
    (marksNeededInRemaining / remainingMax) * 100;
  const maxPossibleOverallPercentage =
    ((obtainedSoFar + remainingMax) / totalMax) * 100;

  return {
    valid: true,
    totalMax,
    totalRequired,
    marksNeededInRemaining,
    requiredPercentageInRemaining,
    achievable: marksNeededInRemaining <= remainingMax,
    maxPossibleOverallPercentage,
  };
}

export interface TextAnalysis {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
  readingTimeMinutes: number;
  speakingTimeMinutes: number;
  topKeywords: { word: string; count: number }[];
}

const STOP_WORDS = new Set([
  'the',
  'and',
  'a',
  'an',
  'in',
  'on',
  'of',
  'to',
  'for',
  'is',
  'are',
  'was',
  'were',
  'be',
  'with',
  'that',
  'this',
  'it',
  'as',
  'at',
  'by',
  'from',
  'or',
  'not',
]);

export function analyzeText(text: string): TextAnalysis {
  const trimmed = text.trim();
  if (!trimmed) {
    return {
      words: 0,
      characters: 0,
      charactersNoSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      readingTimeMinutes: 0,
      speakingTimeMinutes: 0,
      topKeywords: [],
    };
  }

  const wordMatches = trimmed.match(/\S+/g) ?? [];
  const words = wordMatches.length;
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, '').length;
  const sentences = trimmed
    .split(/[.!?]+/)
    .filter((s) => s.trim().length > 0).length;
  const paragraphs = trimmed
    .split(/\n\s*\n/)
    .filter((p) => p.trim().length > 0).length;

  const readingTimeMinutes = Math.max(1, Math.ceil(words / 200));
  const speakingTimeMinutes = Math.max(1, Math.ceil(words / 130));

  const freq = new Map<string, number>();
  for (const raw of wordMatches) {
    const clean = raw.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (clean.length < 3 || STOP_WORDS.has(clean)) continue;
    freq.set(clean, (freq.get(clean) ?? 0) + 1);
  }

  const topKeywords = Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([word, count]) => ({ word, count }));

  return {
    words,
    characters,
    charactersNoSpaces,
    sentences,
    paragraphs,
    readingTimeMinutes,
    speakingTimeMinutes,
    topKeywords,
  };
}
