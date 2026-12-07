# Student Toolkit India

**Everything a Student Needs. All in One Place.**

A 100% free, fast, privacy-respecting EdTech utility suite built with React, Vite, TypeScript, and Tailwind CSS. Designed for CBSE, Maharashtra SSC/HSC, State Board, College, University, and Competitive Exam students.

## Key Features
- **Zero Login & Zero Paywalls**: Every tool opens immediately—no accounts, subscriptions, credits, or email walls.
- **16 Functional Tools**:
  1. Percentage Calculator (`/tools/percentage-calculator`)
  2. CGPA Calculator (`/tools/cgpa-calculator`) — Simple & credit-weighted, with editable institution-dependent conversion formula
  3. Marks Calculator (`/tools/marks-calculator`) — Theory, Practical & Internal breakdown with optional passing criteria
  4. Study Timetable Generator (`/tools/study-timetable`) — Multi-day scheduling, mobile/desktop views, print & PDF export
  5. Study Planner (`/tools/study-planner`) — Tasks, daily goals, 7-day overview, revision reminders, JSON export/import
  6. Notes Organizer (`/tools/notes-organizer`) — Subject/category filtering, pinning, formatting, TXT & PDF export, localStorage privacy notice
  7. Attendance Percentage Calculator (`/tools/attendance-calculator`)
  8. Exam Countdown (`/tools/exam-countdown`)
  9. Age Calculator (`/tools/age-calculator`)
  10. Average Calculator (`/tools/average-calculator`)
  11. Grade Calculator (`/tools/grade-calculator`)
  12. Target Marks Calculator (`/tools/target-marks-calculator`)
  13. Study Hours Calculator (`/tools/study-hours-calculator`)
  14. Pomodoro Timer (`/tools/pomodoro-timer`)
  15. Daily Habit Tracker (`/tools/habit-tracker`)
  16. Word Counter (`/tools/word-counter`)
- **Education Board Guides**: Dedicated customizable guides for CBSE, Maharashtra SSC, Maharashtra HSC, Other State Boards, and College/University.
- **SEO & AdSense Readiness**: Per-route titles/descriptions/canonicals/OG tags, JSON-LD structured data, `sitemap.xml`, `robots.txt`, Privacy Policy, Terms, Disclaimer, About, Contact, and non-intrusive `AdSlot` placements.

## Local Development

```bash
pnpm install
pnpm run dev
```

Run tests, typecheck, lint, and production build:

```bash
./node_modules/.bin/tsc -b
./node_modules/.bin/eslint .
./node_modules/.bin/vitest run
./node_modules/.bin/vite build
```

## Deploying to Cloudflare Pages

1. Push this repository to GitHub or GitLab.
2. In Cloudflare Pages, create a new project connected to the repository.
3. Configure build settings:
   - **Build command**: `npm run build` (or `pnpm run build`)
   - **Build output directory**: `dist`
4. `public/_redirects` (`/* /index.html 200`) is included so all tool and board routes resolve cleanly on refresh.

## Enabling Google AdSense (After Approval)
`src/components/common/AdSlot.tsx` reserves safe placements (`below-hero`, `between-sections`, `in-article`, `page-bottom`) away from interactive buttons and download controls. Once your publisher account is approved:
1. Add the approved AdSense script to `index.html`.
2. Set `VITE_ADSENSE_CLIENT` in your hosting environment and insert your `<ins class="adsbygoogle">` unit inside `AdSlot.tsx`.
