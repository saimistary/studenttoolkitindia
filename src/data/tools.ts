export type ToolCategory =
  | 'Calculators'
  | 'Study Planning'
  | 'Notes and Organization'
  | 'Productivity';

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolMeta {
  id: string;
  name: string;
  shortName: string;
  path: string;
  category: ToolCategory;
  popular: boolean;
  description: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  iconName:
    | 'Percent'
    | 'GraduationCap'
    | 'Calculator'
    | 'CalendarDays'
    | 'CheckSquare'
    | 'FileText'
    | 'UserCheck'
    | 'Timer'
    | 'Calendar'
    | 'BarChart3'
    | 'Award'
    | 'Target'
    | 'Clock'
    | 'Flame'
    | 'Sparkles'
    | 'Type';
  accentBg: string;
  accentText: string;
  guideTitle: string;
  guideSteps: string[];
  guideNotes: string[];
  faqs: ToolFaq[];
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  'Calculators',
  'Study Planning',
  'Notes and Organization',
  'Productivity',
];

export const TOOLS: ToolMeta[] = [
  {
    id: 'percentage-calculator',
    name: 'Percentage Calculator',
    shortName: 'Percentage',
    path: '/tools/percentage-calculator',
    category: 'Calculators',
    popular: true,
    description:
      'Calculate overall and subject-wise percentages from obtained and maximum marks with instant validation.',
    seoTitle: 'Percentage Calculator for Students (India) — Marks to Percentage',
    seoDescription:
      'Free online percentage calculator for CBSE, SSC, HSC, and college students. Enter subject-wise obtained and maximum marks to calculate exact percentage, print, or copy results.',
    keywords: [
      'percentage calculator',
      'percentage calculator for students',
      'hsc percentage calculator',
      'ssc marks percentage',
      'marks to percentage',
    ],
    iconName: 'Percent',
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-600',
    guideTitle: 'How to Calculate Your Exam Percentage',
    guideSteps: [
      'Enter the subject name (optional) along with Obtained Marks and Maximum Marks for each paper.',
      'Use "Add Subject" to include more subjects or remove rows you do not need.',
      'Review individual subject percentages as well as your combined Total Obtained, Total Maximum, and Overall Percentage.',
      'Copy the formatted summary or print a clean sheet for your records.',
    ],
    guideNotes: [
      'Formula used: Percentage = (Obtained Marks / Maximum Marks) × 100.',
      'Some boards allow Best-of-5 or specific language/elective combinations; include only the subjects applicable to your board rule.',
    ],
    faqs: [
      {
        question: 'Can I enter decimal marks like 78.5 out of 100?',
        answer:
          'Yes. Both obtained marks and maximum marks accept decimal values so internal assessments and practical averages stay accurate.',
      },
      {
        question: 'How do I calculate CBSE or HSC percentage?',
        answer:
          'Add the subjects counted by your board (for example, 5 or 6 subjects), enter obtained and maximum marks for each, and the calculator computes the exact aggregate percentage.',
      },
    ],
  },
  {
    id: 'cgpa-calculator',
    name: 'CGPA Calculator',
    shortName: 'CGPA',
    path: '/tools/cgpa-calculator',
    category: 'Calculators',
    popular: true,
    description:
      'Compute simple or credit-weighted CGPA and optionally convert to percentage with an editable formula.',
    seoTitle: 'CGPA Calculator India — Credit-Weighted CGPA & Percentage Converter',
    seoDescription:
      'Flexible CGPA calculator for Indian universities and colleges. Supports simple average and credit-weighted CGPA with an editable institution-specific percentage conversion factor.',
    keywords: [
      'cgpa calculator india',
      'cgpa to percentage calculator',
      'credit weighted cgpa',
      'sgpa to cgpa',
    ],
    iconName: 'GraduationCap',
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-600',
    guideTitle: 'How CGPA & Percentage Conversion Work',
    guideSteps: [
      'Choose between Credit-Weighted CGPA (standard in most universities) or Simple Average Grade Point mode.',
      'Enter each subject or semester grade point and its credit weight.',
      'If you want an approximate percentage, enable conversion and enter your institution’s official multiplier and offset.',
    ],
    guideNotes: [
      'Percentage conversion rules are institution-dependent. For example, some institutions use CGPA × 9.5, some use CGPA × 10, and others subtract an offset first (such as (CGPA - 0.75) × 10 or (CGPA - 0.5) × 10).',
      'Always verify your university or board’s official conversion certificate or ordinance before submitting forms.',
    ],
    faqs: [
      {
        question: 'Why is the conversion factor editable?',
        answer:
          'Different Indian universities and boards follow different CGPA-to-percentage conversion formulas. Making the multiplier and offset editable prevents misleading universal assumptions.',
      },
      {
        question: 'What is the difference between simple and credit-weighted CGPA?',
        answer:
          'Simple average divides the sum of grade points by subject count. Credit-weighted CGPA multiplies each grade point by its subject credits and divides by total credits.',
      },
    ],
  },
  {
    id: 'marks-calculator',
    name: 'Marks Calculator',
    shortName: 'Marks',
    path: '/tools/marks-calculator',
    category: 'Calculators',
    popular: true,
    description:
      'Track Theory, Practical, and Internal Assessment marks with customizable structure and passing rules.',
    seoTitle: 'Marks Calculator — Theory, Practical & Internal Assessment Breakdown',
    seoDescription:
      'Advanced student marks calculator supporting theory, practical, and internal assessment scores with customizable maximum marks and optional passing criteria.',
    keywords: [
      'marks calculator',
      'ssc marks calculator',
      'theory practical marks calculator',
      'internal assessment calculator',
    ],
    iconName: 'Calculator',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-600',
    guideTitle: 'Configuring Theory, Practical, and Internal Marks',
    guideSteps: [
      'Toggle which mark components apply to your course: Theory, Practical, and/or Internal Assessment.',
      'Set the Maximum Marks for each active component per subject (for instance, 80 Theory + 20 Internal, or 70 Theory + 30 Practical).',
      'Optionally enable Passing Criteria if you want the summary to check against your institution’s minimum overall or subject threshold.',
    ],
    guideNotes: [
      'Without user-provided passing criteria, this tool never assumes Pass or Fail status because passing rules vary across boards and universities.',
    ],
    faqs: [
      {
        question: 'Can I disable Practical marks for non-lab subjects?',
        answer:
          'Yes. You can set a component’s maximum marks to 0 for a specific subject or toggle components globally.',
      },
      {
        question: 'Does it automatically declare Pass or Fail?',
        answer:
          'No. Pass/Fail badges only appear if you turn on the optional Passing Criteria configuration and specify your exact minimum percentage or marks.',
      },
    ],
  },
  {
    id: 'study-timetable',
    name: 'Study Timetable Generator',
    shortName: 'Timetable',
    path: '/tools/study-timetable',
    category: 'Study Planning',
    popular: true,
    description:
      'Design a color-coded weekly study schedule with school, coaching, breaks, and PDF export.',
    seoTitle: 'Study Timetable Maker — Free Weekly Schedule Generator & PDF Export',
    seoDescription:
      'Create a customized weekly study timetable with subjects, coaching hours, breaks, and revision blocks. Preview on mobile, print, or export as PDF for free.',
    keywords: [
      'study timetable maker',
      'weekly timetable generator',
      'study schedule pdf',
      'student timetable planner',
    ],
    iconName: 'CalendarDays',
    accentBg: 'bg-teal-50',
    accentText: 'text-teal-600',
    guideTitle: 'Building an Effective Weekly Timetable',
    guideSteps: [
      'Select one or more days of the week for a study block, school/coaching slot, break, or revision session.',
      'Pick start and end times, choose a subject color, and add the block to your schedule.',
      'Switch between Weekly Grid and Mobile Day View, edit or remove blocks anytime, and export to PDF or print.',
    ],
    guideNotes: [
      'Your timetable is saved automatically in your browser’s localStorage so it stays ready when you revisit on the same device.',
    ],
    faqs: [
      {
        question: 'Can I export my timetable as a PDF?',
        answer:
          'Yes. Click "Export PDF" to generate a clean, structured weekly timetable PDF right in your browser using jsPDF—no upload or login needed.',
      },
      {
        question: 'Can I add the same class across Monday to Friday at once?',
        answer:
          'Yes. Simply check multiple days in the day selector when adding a session.',
      },
    ],
  },
  {
    id: 'study-planner',
    name: 'Study Planner',
    shortName: 'Study Planner',
    path: '/tools/study-planner',
    category: 'Study Planning',
    popular: true,
    description:
      'Plan chapters, target dates, daily goals, and revision reminders with JSON backup & restore.',
    seoTitle: 'Free Study Planner Online — Chapters, Daily Goals & Revision Tracker',
    seoDescription:
      'Organize subjects, chapters, target dates, and study durations. Track daily goals, revision reminders, and weekly progress locally with JSON import/export.',
    keywords: [
      'free study planner',
      'chapter tracker',
      'exam study planner india',
      'revision reminder planner',
    ],
    iconName: 'CheckSquare',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-600',
    guideTitle: 'Managing Chapters, Goals, and Revisions',
    guideSteps: [
      'Add tasks with Subject, Chapter/Topic, Target Date, and planned Study Duration.',
      'Set your Daily Study Goal in hours and monitor completion progress and pending tasks.',
      'Flag important topics for revision to see automatic on-site revision reminders.',
      'Use Export JSON to back up your plan and Import JSON to restore or move it to another device.',
    ],
    guideNotes: [
      'All study plan data is stored locally in your browser. No account is needed, and nothing is sent to a server.',
    ],
    faqs: [
      {
        question: 'Will my study plan disappear if I close the tab?',
        answer:
          'No. Tasks and daily goals are stored in browser localStorage and persist across refreshes and restarts on the same browser.',
      },
      {
        question: 'How do I move my study plan to another phone or laptop?',
        answer:
          'Use the "Export JSON" button to download a backup file, then open the Study Planner on your other device and choose "Import JSON".',
      },
    ],
  },
  {
    id: 'notes-organizer',
    name: 'Notes Organizer',
    shortName: 'Notes',
    path: '/tools/notes-organizer',
    category: 'Notes and Organization',
    popular: true,
    description:
      'Write, format, categorize, pin, and search study notes locally with TXT & PDF export.',
    seoTitle: 'Free Notes Organizer for Students — Subject Notes with PDF & TXT Export',
    seoDescription:
      'Create, edit, pin, and organize study notes by subject and category. Format text, search instantly, and export notes to TXT or PDF. 100% private local storage.',
    keywords: [
      'notes organizer',
      'student notes app free',
      'study notes pdf export',
      'offline browser notes',
    ],
    iconName: 'FileText',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-600',
    guideTitle: 'Organizing & Exporting Your Study Notes',
    guideSteps: [
      'Create a new note with a title, subject tag, and category (e.g., Formulas, Summary, Lecture, Revision).',
      'Use the formatting toolbar for headings, bold, italic, bullet lists, numbered lists, and checklists.',
      'Pin high-priority notes to the top, filter by subject, or search across titles and note bodies.',
      'Download individual notes as plain TXT files or cleanly formatted PDF documents.',
    ],
    guideNotes: [
      'Privacy notice: Notes are stored solely in your browser’s localStorage and are never uploaded to any server. They do not automatically sync across different browsers or devices.',
    ],
    faqs: [
      {
        question: 'Do my notes sync between my phone and laptop?',
        answer:
          'No. To keep the tool 100% free without logins or servers, notes stay in your current browser’s local storage. Download TXT or PDF copies when you want to share or archive them.',
      },
      {
        question: 'Can I clear all saved notes at once?',
        answer:
          'Yes. There is a Clear All Data button with a confirmation step so you never erase notes by accident.',
      },
    ],
  },
  {
    id: 'attendance-calculator',
    name: 'Attendance Percentage Calculator',
    shortName: 'Attendance',
    path: '/tools/attendance-calculator',
    category: 'Calculators',
    popular: false,
    description:
      'Check current attendance percentage and see how many classes you must attend or can miss.',
    seoTitle: 'Attendance Percentage Calculator — Classes Needed for 75% Attendance',
    seoDescription:
      'Calculate your college or school attendance percentage instantly. Find out how many consecutive classes to attend to reach your target (like 75%) or how many you can safely skip.',
    keywords: [
      'attendance calculator',
      '75 percent attendance calculator',
      'college attendance tracker',
    ],
    iconName: 'UserCheck',
    accentBg: 'bg-cyan-50',
    accentText: 'text-cyan-600',
    guideTitle: 'How Attendance Planning Works',
    guideSteps: [
      'Enter total classes conducted so far and the number of classes you attended.',
      'Set your required target percentage (commonly 75% or 80%, editable to match your college).',
      'Instantly see your current attendance percentage and exact classes needed or buffer available.',
    ],
    guideNotes: [
      'Formulas account for both attended and total classes increasing together as future lectures occur.',
    ],
    faqs: [
      {
        question: 'Does this support targets other than 75%?',
        answer: 'Yes. You can adjust the target attendance percentage to any value between 1% and 100%.',
      },
    ],
  },
  {
    id: 'exam-countdown',
    name: 'Exam Countdown',
    shortName: 'Exam Countdown',
    path: '/tools/exam-countdown',
    category: 'Study Planning',
    popular: false,
    description:
      'Track live countdowns in days, hours, and minutes for board exams, semester tests, and entrances.',
    seoTitle: 'Exam Countdown Timer — Track Board, College & Entrance Exam Dates',
    seoDescription:
      'Add upcoming exams and track real-time days, hours, minutes, and seconds remaining. Saved locally in your browser with zero login.',
    keywords: ['exam countdown', 'board exam countdown', 'jee neet countdown'],
    iconName: 'Timer',
    accentBg: 'bg-rose-50',
    accentText: 'text-rose-600',
    guideTitle: 'Tracking Upcoming Exam Dates',
    guideSteps: [
      'Enter the exam name, subject or board label, and target exam date & time.',
      'Pin your primary exam and monitor live remaining days and hours.',
    ],
    guideNotes: ['Saved locally in your browser so your exam list stays available across visits.'],
    faqs: [
      {
        question: 'Can I track multiple exams at once?',
        answer: 'Yes. Add as many exams as you need—each card updates live every second.',
      },
    ],
  },
  {
    id: 'age-calculator',
    name: 'Age Calculator',
    shortName: 'Age Calculator',
    path: '/tools/age-calculator',
    category: 'Calculators',
    popular: false,
    description:
      'Calculate exact age in years, months, and days on today or any exam eligibility cutoff date.',
    seoTitle: 'Age Calculator for Competitive Exams & Admissions — Exact Y/M/D',
    seoDescription:
      'Calculate your exact age in years, months, and days as on today or any official exam eligibility cut-off date.',
    keywords: ['age calculator', 'exam eligibility age calculator', 'date of birth calculator'],
    iconName: 'Calendar',
    accentBg: 'bg-violet-50',
    accentText: 'text-violet-600',
    guideTitle: 'Checking Age on an Exam Cutoff Date',
    guideSteps: [
      'Select your Date of Birth.',
      'Keep today’s date or choose a custom "Age as on Date" specified in your exam notification.',
    ],
    guideNotes: ['Calendar month lengths and leap years are handled accurately.'],
    faqs: [
      {
        question: 'Why is there an "Age as on Date" field?',
        answer:
          'Competitive exams and university admissions often specify a cutoff date (such as 1st August or 1st January) to determine age eligibility.',
      },
    ],
  },
  {
    id: 'average-calculator',
    name: 'Average Calculator',
    shortName: 'Average',
    path: '/tools/average-calculator',
    category: 'Calculators',
    popular: false,
    description:
      'Find mean, median, mode, sum, minimum, and maximum from a list of scores or numbers.',
    seoTitle: 'Average Calculator — Mean, Median, Mode & Range for Students',
    seoDescription:
      'Compute arithmetic mean, median, mode, sum, count, minimum, and maximum from test scores or lab readings.',
    keywords: ['average calculator', 'mean median mode calculator', 'score average'],
    iconName: 'BarChart3',
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-600',
    guideTitle: 'Calculating Mean, Median & Mode',
    guideSteps: [
      'Paste or type numbers separated by commas, spaces, or new lines.',
      'View instant statistical results including count, sum, mean, median, mode, and range.',
    ],
    guideNotes: ['Useful for test averages, lab experiment readings, and statistics homework.'],
    faqs: [
      {
        question: 'How should I separate numbers?',
        answer: 'You can separate values using commas, spaces, or line breaks.',
      },
    ],
  },
  {
    id: 'grade-calculator',
    name: 'Grade Calculator',
    shortName: 'Grade Calculator',
    path: '/tools/grade-calculator',
    category: 'Calculators',
    popular: false,
    description:
      'Calculate weighted course grades across assignments, quizzes, labs, midterms, and finals.',
    seoTitle: 'Weighted Grade Calculator — Course & Semester Score Estimator',
    seoDescription:
      'Compute weighted course grades across exams, assignments, and labs, and find out what score you need on your final exam.',
    keywords: ['grade calculator', 'weighted grade calculator', 'final grade calculator'],
    iconName: 'Award',
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-600',
    guideTitle: 'Using Weighted Assessment Categories',
    guideSteps: [
      'Enter each coursework component, your percentage or score, and its syllabus weight (%).',
      'Optionally enter your target course percentage and remaining exam weight to see the required final score.',
    ],
    guideNotes: ['Ensure total weights match your course syllabus (typically 100%).'],
    faqs: [
      {
        question: 'What if my entered weights do not add up to 100% yet?',
        answer:
          'The calculator computes your current weighted average over the completed weight and clearly displays how much syllabus weight remains.',
      },
    ],
  },
  {
    id: 'target-marks-calculator',
    name: 'Target Marks Calculator',
    shortName: 'Target Marks',
    path: '/tools/target-marks-calculator',
    category: 'Calculators',
    popular: false,
    description:
      'Find out exactly how many marks you need in remaining papers to reach your goal percentage.',
    seoTitle: 'Target Marks Calculator — Marks Needed to Reach Your Goal Percentage',
    seoDescription:
      'Enter marks scored so far, remaining maximum marks, and your target percentage to calculate the exact score required in upcoming exams.',
    keywords: ['target marks calculator', 'marks needed calculator', 'goal percentage'],
    iconName: 'Target',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-600',
    guideTitle: 'Planning Marks Needed in Upcoming Exams',
    guideSteps: [
      'Enter total marks obtained so far and their combined maximum marks.',
      'Enter the maximum marks of your remaining exams and your overall goal percentage.',
    ],
    guideNotes: ['Tells you clearly if a target percentage is achievable within remaining maximum marks.'],
    faqs: [
      {
        question: 'What happens if the target requires more than 100% in remaining papers?',
        answer:
          'The calculator alerts you that the goal exceeds the remaining maximum marks and displays the maximum possible overall percentage you can still achieve.',
      },
    ],
  },
  {
    id: 'study-hours-calculator',
    name: 'Study Hours Calculator',
    shortName: 'Study Hours',
    path: '/tools/study-hours-calculator',
    category: 'Study Planning',
    popular: false,
    description:
      'Estimate total available study hours before exams and allocate hours per subject or chapter.',
    seoTitle: 'Study Hours Calculator — Plan Daily & Weekly Exam Prep Hours',
    seoDescription:
      'Calculate total available study hours across weekdays and weekends until your exam and divide hours fairly across subjects or chapters.',
    keywords: ['study hours calculator', 'exam prep hours', 'chapter hour allocation'],
    iconName: 'Clock',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-600',
    guideTitle: 'Estimating Study Time Before Exams',
    guideSteps: [
      'Enter days remaining (or pick a target date), weekday study hours, and weekend study hours.',
      'Optionally subtract rest/buffer days and enter total chapters to find hours available per chapter.',
    ],
    guideNotes: ['Helps build realistic study plans without overestimating available time.'],
    faqs: [
      {
        question: 'Should I include buffer days?',
        answer:
          'Yes—setting aside 10–15% buffer days covers unexpected school events, illness, or extra revision.',
      },
    ],
  },
  {
    id: 'pomodoro-timer',
    name: 'Pomodoro Timer',
    shortName: 'Pomodoro',
    path: '/tools/pomodoro-timer',
    category: 'Productivity',
    popular: false,
    description:
      'Stay focused with customizable Pomodoro study intervals, breaks, task label, and chime alerts.',
    seoTitle: 'Free Pomodoro Timer for Students — Focus & Break Study Timer',
    seoDescription:
      'Distraction-free Pomodoro timer for students with customizable focus durations, short and long breaks, session counter, and optional Web Audio chime.',
    keywords: ['pomodoro timer', 'study focus timer', '25 5 study timer'],
    iconName: 'Flame',
    accentBg: 'bg-orange-50',
    accentText: 'text-orange-600',
    guideTitle: 'Studying with the Pomodoro Technique',
    guideSteps: [
      'Type what you are working on, adjust Focus/Break lengths if desired, and click Start.',
      'Focus without distractions until the timer completes, then take your scheduled break.',
    ],
    guideNotes: ['Audio chimes use your browser’s built-in Web Audio synthesizer—no audio downloads needed.'],
    faqs: [
      {
        question: 'Can I customize the 25-minute default duration?',
        answer: 'Yes. Focus, short break, and long break durations are all customizable.',
      },
    ],
  },
  {
    id: 'habit-tracker',
    name: 'Daily Habit Tracker',
    shortName: 'Habit Tracker',
    path: '/tools/habit-tracker',
    category: 'Productivity',
    popular: false,
    description:
      'Build consistent daily study habits like reading, problem solving, and revision with streaks.',
    seoTitle: 'Daily Study Habit Tracker — Free Streak & Consistency Tracker',
    seoDescription:
      'Track daily academic habits across a 7-day rolling view, monitor completion streaks, and save progress locally in your browser.',
    keywords: ['daily habit tracker', 'study habit tracker', 'student streak tracker'],
    iconName: 'Sparkles',
    accentBg: 'bg-purple-50',
    accentText: 'text-purple-600',
    guideTitle: 'Building Daily Study Consistency',
    guideSteps: [
      'Add daily habits (e.g., "Solve 20 Math Problems", "Revise Flashcards 20 mins").',
      'Check off completed days in the 7-day grid and watch your streaks grow.',
    ],
    guideNotes: ['Stored locally in your browser’s localStorage with zero account required.'],
    faqs: [
      {
        question: 'How are streaks calculated?',
        answer:
          'Streaks count consecutive completed days up to today (or yesterday if today is still in progress).',
      },
    ],
  },
  {
    id: 'word-counter',
    name: 'Word Counter',
    shortName: 'Word Counter',
    path: '/tools/word-counter',
    category: 'Notes and Organization',
    popular: false,
    description:
      'Count words, characters, sentences, paragraphs, and estimated reading time for essays & answers.',
    seoTitle: 'Word Counter for Students — Essays, Assignments & Reading Time',
    seoDescription:
      'Free online word and character counter for essays, SOPs, assignments, and exam practice answers with reading time and keyword frequency.',
    keywords: ['word counter', 'essay word count', 'character counter online'],
    iconName: 'Type',
    accentBg: 'bg-slate-100',
    accentText: 'text-slate-700',
    guideTitle: 'Checking Essay & Assignment Lengths',
    guideSteps: [
      'Paste or type your essay, report, or statement of purpose into the editor.',
      'Check live word count, character limits (with/without spaces), paragraphs, and reading/speaking time.',
    ],
    guideNotes: ['Everything runs locally in your browser—your text is never transmitted anywhere.'],
    faqs: [
      {
        question: 'Does it work for long essays or reports?',
        answer: 'Yes. Counting happens instantaneously in your browser even for multi-thousand-word drafts.',
      },
    ],
  },
];

export const POPULAR_TOOLS = TOOLS.filter((tool) => tool.popular);

export function getToolById(id: string): ToolMeta | undefined {
  return TOOLS.find((t) => t.id === id);
}

export function getToolByPath(pathname: string): ToolMeta | undefined {
  return TOOLS.find((t) => t.path === pathname);
}
