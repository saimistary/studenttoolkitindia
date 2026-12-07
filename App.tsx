import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { HomePage } from '@/pages/HomePage';
import { AllToolsPage } from '@/pages/AllToolsPage';
import { BoardsPage } from '@/pages/BoardsPage';
import { BoardDetailPage } from '@/pages/BoardDetailPage';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { PrivacyPolicyPage } from '@/pages/PrivacyPolicyPage';
import { TermsPage } from '@/pages/TermsPage';
import { DisclaimerPage } from '@/pages/DisclaimerPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

const PercentageCalculatorPage = lazy(() =>
  import('@/pages/tools/PercentageCalculatorPage').then((m) => ({
    default: m.PercentageCalculatorPage,
  }))
);
const CgpaCalculatorPage = lazy(() =>
  import('@/pages/tools/CgpaCalculatorPage').then((m) => ({
    default: m.CgpaCalculatorPage,
  }))
);
const MarksCalculatorPage = lazy(() =>
  import('@/pages/tools/MarksCalculatorPage').then((m) => ({
    default: m.MarksCalculatorPage,
  }))
);
const StudyTimetablePage = lazy(() =>
  import('@/pages/tools/StudyTimetablePage').then((m) => ({
    default: m.StudyTimetablePage,
  }))
);
const StudyPlannerPage = lazy(() =>
  import('@/pages/tools/StudyPlannerPage').then((m) => ({
    default: m.StudyPlannerPage,
  }))
);
const NotesOrganizerPage = lazy(() =>
  import('@/pages/tools/NotesOrganizerPage').then((m) => ({
    default: m.NotesOrganizerPage,
  }))
);
const AttendanceCalculatorPage = lazy(() =>
  import('@/pages/tools/AttendanceCalculatorPage').then((m) => ({
    default: m.AttendanceCalculatorPage,
  }))
);
const ExamCountdownPage = lazy(() =>
  import('@/pages/tools/ExamCountdownPage').then((m) => ({
    default: m.ExamCountdownPage,
  }))
);
const AgeCalculatorPage = lazy(() =>
  import('@/pages/tools/AgeCalculatorPage').then((m) => ({
    default: m.AgeCalculatorPage,
  }))
);
const AverageCalculatorPage = lazy(() =>
  import('@/pages/tools/AverageCalculatorPage').then((m) => ({
    default: m.AverageCalculatorPage,
  }))
);
const GradeCalculatorPage = lazy(() =>
  import('@/pages/tools/GradeCalculatorPage').then((m) => ({
    default: m.GradeCalculatorPage,
  }))
);
const TargetMarksCalculatorPage = lazy(() =>
  import('@/pages/tools/TargetMarksCalculatorPage').then((m) => ({
    default: m.TargetMarksCalculatorPage,
  }))
);
const StudyHoursCalculatorPage = lazy(() =>
  import('@/pages/tools/StudyHoursCalculatorPage').then((m) => ({
    default: m.StudyHoursCalculatorPage,
  }))
);
const PomodoroTimerPage = lazy(() =>
  import('@/pages/tools/PomodoroTimerPage').then((m) => ({
    default: m.PomodoroTimerPage,
  }))
);
const HabitTrackerPage = lazy(() =>
  import('@/pages/tools/HabitTrackerPage').then((m) => ({
    default: m.HabitTrackerPage,
  }))
);
const WordCounterPage = lazy(() =>
  import('@/pages/tools/WordCounterPage').then((m) => ({
    default: m.WordCounterPage,
  }))
);

function PageLoader() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 text-center text-sm text-slate-500">
      Loading tool...
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/tools" element={<AllToolsPage />} />
            <Route
              path="/tools/percentage-calculator"
              element={<PercentageCalculatorPage />}
            />
            <Route
              path="/tools/cgpa-calculator"
              element={<CgpaCalculatorPage />}
            />
            <Route
              path="/tools/marks-calculator"
              element={<MarksCalculatorPage />}
            />
            <Route
              path="/tools/study-timetable"
              element={<StudyTimetablePage />}
            />
            <Route
              path="/tools/study-planner"
              element={<StudyPlannerPage />}
            />
            <Route
              path="/tools/notes-organizer"
              element={<NotesOrganizerPage />}
            />
            <Route
              path="/tools/attendance-calculator"
              element={<AttendanceCalculatorPage />}
            />
            <Route
              path="/tools/exam-countdown"
              element={<ExamCountdownPage />}
            />
            <Route
              path="/tools/age-calculator"
              element={<AgeCalculatorPage />}
            />
            <Route
              path="/tools/average-calculator"
              element={<AverageCalculatorPage />}
            />
            <Route
              path="/tools/grade-calculator"
              element={<GradeCalculatorPage />}
            />
            <Route
              path="/tools/target-marks-calculator"
              element={<TargetMarksCalculatorPage />}
            />
            <Route
              path="/tools/study-hours-calculator"
              element={<StudyHoursCalculatorPage />}
            />
            <Route
              path="/tools/pomodoro-timer"
              element={<PomodoroTimerPage />}
            />
            <Route
              path="/tools/habit-tracker"
              element={<HabitTrackerPage />}
            />
            <Route
              path="/tools/word-counter"
              element={<WordCounterPage />}
            />

            <Route path="/boards" element={<BoardsPage />} />
            <Route path="/boards/:boardId" element={<BoardDetailPage />} />

            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
