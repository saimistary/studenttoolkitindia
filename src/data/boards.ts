export interface BoardMeta {
  id: string;
  name: string;
  shortName: string;
  path: string;
  badge: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  overview: string;
  howToUseTools: {
    toolName: string;
    toolPath: string;
    tip: string;
  }[];
  importantNotice: string;
  customizableChecklist: string[];
}

export const BOARDS: BoardMeta[] = [
  {
    id: 'cbse',
    name: 'CBSE (Central Board of Secondary Education)',
    shortName: 'CBSE',
    path: '/boards/cbse',
    badge: 'Class 9–12',
    summary:
      'Flexible percentage, internal + theory marks, and optional CGPA-to-percentage calculators tailored for CBSE learners.',
    seoTitle: 'CBSE Student Tools — Percentage, Marks & Study Planner Guide',
    seoDescription:
      'Free CBSE percentage calculator, theory + internal marks calculator, study timetable maker, and planner. Fully customizable to match your CBSE subject combination.',
    overview:
      'CBSE students often combine theory marks with internal assessment or practical scores, and older transcripts may report CGPA rather than percentages. Because subject combinations (such as main 5 subjects vs additional 6th subject) depend on school and admission guidelines, our calculators let you select the exact subjects and marks structure you need.',
    howToUseTools: [
      {
        toolName: 'Percentage Calculator',
        toolPath: '/tools/percentage-calculator',
        tip: 'Add your 5 main subjects (or specific subjects required by your college form) with exact obtained and maximum marks.',
      },
      {
        toolName: 'Marks Calculator',
        toolPath: '/tools/marks-calculator',
        tip: 'Split each paper into Theory and Internal/Practical marks (for example, 80 + 20 or 70 + 30) and configure your own passing threshold if desired.',
      },
      {
        toolName: 'CGPA Calculator',
        toolPath: '/tools/cgpa-calculator',
        tip: 'If converting historical CBSE CGPA to indicative percentage, use the editable conversion multiplier (such as 9.5 when applicable to your certificate) and verify against your official marksheet.',
      },
    ],
    importantNotice:
      'Examination policies, Best-of-5 eligibility, and grade-to-percentage rules can change across academic sessions and admissions bodies. Always confirm official criteria on cbse.gov.in or your target institution’s prospectus.',
    customizableChecklist: [
      'Choose exact subject count (5, 6, or custom)',
      'Configure Theory + Practical / Internal maximum marks per subject',
      'Create NCERT chapter-wise targets in the Study Planner',
    ],
  },
  {
    id: 'maharashtra-ssc',
    name: 'Maharashtra SSC (Class 10 State Board)',
    shortName: 'Maharashtra SSC',
    path: '/boards/maharashtra-ssc',
    badge: 'Class 10',
    summary:
      'Calculate SSC aggregate or custom subject-group percentages and organize Class 10 board revision schedules.',
    seoTitle: 'Maharashtra SSC Marks & Percentage Calculator — Class 10 Tools',
    seoDescription:
      'Free Maharashtra SSC percentage calculator, marks calculator, and board study planner. Customize subjects and internal marks without hardcoded assumptions.',
    overview:
      'Maharashtra State Board Class 10 (SSC) students prepare across languages, Mathematics, Science, and Social Sciences, often combining written board marks with school internal/oral assessments. Because aggregate rules (such as whether Best-of-Five applies to a specific stream or admission form) vary by context, our tools keep subject selection and maximum marks completely customizable.',
    howToUseTools: [
      {
        toolName: 'Percentage Calculator',
        toolPath: '/tools/percentage-calculator',
        tip: 'Enter all appeared subjects or the specific subject subset required for your FYJC/diploma application.',
      },
      {
        toolName: 'Marks Calculator',
        toolPath: '/tools/marks-calculator',
        tip: 'Separate Written Theory marks and Internal/Oral/Practical marks per subject and review individual subject percentages.',
      },
      {
        toolName: 'Study Timetable Generator',
        toolPath: '/tools/study-timetable',
        tip: 'Balance school hours, coaching classes, and daily Mathematics/Science practice blocks.',
      },
    ],
    importantNotice:
      'Do not rely on unofficial calculators for pass/fail or Best-of-Five eligibility. Verify official Maharashtra State Board (MSBSHSE) notifications and your printed marksheet.',
    customizableChecklist: [
      'Customize subject names and maximum marks per subject',
      'Track written + internal/practical totals clearly',
      'Set board exam countdown and daily chapter targets',
    ],
  },
  {
    id: 'maharashtra-hsc',
    name: 'Maharashtra HSC (Class 12 State Board)',
    shortName: 'Maharashtra HSC',
    path: '/boards/maharashtra-hsc',
    badge: 'Class 12',
    summary:
      'Track Science, Commerce, or Arts HSC theory + practical marks, PCM/PCB totals, and entrance exam prep.',
    seoTitle: 'Maharashtra HSC Percentage & Marks Calculator — Class 12 Tools',
    seoDescription:
      'Free HSC percentage calculator, theory + practical marks calculator, and study planner for Maharashtra Class 12 Science, Commerce, and Arts students.',
    overview:
      'Class 12 (HSC) students frequently need both overall aggregate percentage and specific subject-group calculations (such as Physics-Chemistry-Mathematics or Physics-Chemistry-Biology percentages for entrance eligibility). With Student Toolkit India, you can compute full-subject totals or group-specific percentages cleanly.',
    howToUseTools: [
      {
        toolName: 'Marks Calculator',
        toolPath: '/tools/marks-calculator',
        tip: 'Enter Theory and Practical/Internal marks for Science, Commerce, or Arts subjects with custom maximum marks.',
      },
      {
        toolName: 'Target Marks Calculator',
        toolPath: '/tools/target-marks-calculator',
        tip: 'Estimate how many marks you need in upcoming papers or practicals to meet your target overall percentage.',
      },
      {
        toolName: 'Exam Countdown',
        toolPath: '/tools/exam-countdown',
        tip: 'Track both HSC board dates and entrance tests like MHT-CET, JEE, NEET, or CUET in one place.',
      },
    ],
    importantNotice:
      'Entrance exam group eligibility rules (such as PCM/PCB minimum percentage criteria) are set by respective exam authorities and may change yearly. Confirm criteria from official brochures.',
    customizableChecklist: [
      'Calculate full 6-subject aggregate or 3-subject PCM/PCB group percentages',
      'Separate Theory and Practical/Oral scores transparently',
      'Manage board and competitive prep simultaneously in Study Planner',
    ],
  },
  {
    id: 'state-boards',
    name: 'Other State Boards (ICSE/ISC, UP, RBSE, KSEEB, TN, WB & More)',
    shortName: 'Other State Boards',
    path: '/boards/state-boards',
    badge: 'All States',
    summary:
      'Adaptable calculators and study planners that work with any state board marking scheme or language group.',
    seoTitle: 'State Board Student Calculators & Study Planner — India',
    seoDescription:
      'Universal marks calculator, percentage calculator, and study planner designed for ICSE, ISC, and all Indian State Board students.',
    overview:
      'Every Indian state board—and national councils like CISCE (ICSE/ISC)—uses its own combination of subject counts, internal assessments, practical weightage, and optional subjects. Instead of locking you into rigid assumptions, every calculator here lets you define your own subjects, maximum marks, and assessment components.',
    howToUseTools: [
      {
        toolName: 'Percentage Calculator',
        toolPath: '/tools/percentage-calculator',
        tip: 'Works with any maximum marks (500, 600, 700, 1000, or custom totals) and decimal scores.',
      },
      {
        toolName: 'Notes Organizer',
        toolPath: '/tools/notes-organizer',
        tip: 'Organize chapter summaries, definitions, and formulas by subject and export to PDF for offline revision.',
      },
    ],
    importantNotice:
      'Always refer to your respective state education board’s official passing criteria and subject-grouping rules.',
    customizableChecklist: [
      'Flexible maximum marks per paper',
      'Optional passing marks configuration',
      'Zero hardcoded board assumptions',
    ],
  },
  {
    id: 'college-university',
    name: 'College & University Students',
    shortName: 'College & University',
    path: '/boards/college-university',
    badge: 'UG / PG',
    summary:
      'Credit-weighted CGPA, attendance tracking, weighted course grades, and Pomodoro productivity tools.',
    seoTitle: 'College & University Student Toolkit — CGPA, Attendance & Grades',
    seoDescription:
      'Free CGPA calculator, attendance percentage calculator, weighted grade calculator, and study organizer built for college and university students.',
    overview:
      'University life brings credit-weighted grading systems, strict attendance thresholds, continuous internal evaluation (CIE), lab practicals, and end-semester exams. Our college toolkit keeps track of your credits, attendance buffer, and coursework weights without requiring any signup.',
    howToUseTools: [
      {
        toolName: 'CGPA Calculator',
        toolPath: '/tools/cgpa-calculator',
        tip: 'Enter subject or semester credits and grade points, and customize your university’s conversion formula.',
      },
      {
        toolName: 'Attendance Percentage Calculator',
        toolPath: '/tools/attendance-calculator',
        tip: 'See how many consecutive classes you need to reach 75% (or your college’s custom requirement).',
      },
      {
        toolName: 'Grade Calculator',
        toolPath: '/tools/grade-calculator',
        tip: 'Combine quizzes, assignments, mid-sem, and end-sem weights to plan your target final grade.',
      },
    ],
    importantNotice:
      'University CGPA-to-percentage conversions and attendance condonation policies vary across institutions (e.g., VTU, SPPU, Mumbai University, DU, KTU, MAKAUT). Always check your academic handbook.',
    customizableChecklist: [
      'Credit-weighted and simple average CGPA modes',
      'Editable percentage conversion factor and offset',
      'Custom attendance target percentage',
    ],
  },
];

export function getBoardById(id: string): BoardMeta | undefined {
  return BOARDS.find((b) => b.id === id);
}
