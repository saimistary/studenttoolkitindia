# Security Audit Report — Student Toolkit India

**Audit Date:** 2026-12-07  
**Scope:** Full frontend codebase (`src/`, `public/`, `index.html`, `vite.config.ts`), dependency graph (`package.json`, `pnpm-lock.yaml`), client storage, file import/export, and Cloudflare Pages deployment configuration.  
**Architecture Summary:** Client-side static SPA (React + Vite + TypeScript + Tailwind CSS). No backend APIs, no user authentication, no database, and no server-side file storage.

---

## 1. Executive Summary

An initial security audit identified **5 Critical**, **11 High**, **29 Moderate**, and **7 Low** advisories in npm dependencies (primarily `jspdf@2.5.2`, `dompurify@2.5.9`, `react-router@6.30.6`, `vite@5.4.21`, and `vitest@2.1.9`), along with missing HTTP security headers, missing `.gitignore` / sourcemap hardening, unvalidated JSON import file sizes/schemas, potential CSV formula injection, potential JSON-LD script breakout, and unvalidated `mailto:` header characters.

All critical, high, moderate, and low dependency advisories were resolved by upgrading to patched releases (`pnpm audit`: **0 vulnerabilities across 394 dependencies**), and application-level + deployment-level controls were implemented and tested.

---

## 2. Findings & Remediation Matrix

### Critical Findings

| ID | Finding | Affected Area | Remediation Implemented | Status |
|----|---------|---------------|-------------------------|--------|
| **CRIT-01** | `jspdf@2.5.2` affected by Local File Inclusion / Path Traversal (`GHSA-f8cm-6447-x5h2`) and HTML Injection in New Window paths (`<=4.2.0`) | `package.json`, `src/utils/pdfExport.ts` | Upgraded `jspdf` to `4.2.1` and `jspdf-autotable` to `5.0.9`. Verified `pnpm audit` reports 0 advisories. | **Fixed** |
| **CRIT-02** | `vitest@2.1.9` & `tinypool` dev-time arbitrary file read / prototype pollution RCE advisories | `package.json` (devDependencies) | Upgraded `vitest` to `4.1.12` (pulls patched `tinypool`). Verified `pnpm audit` reports 0 advisories. | **Fixed** |

### High-Risk Findings

| ID | Finding | Affected Area | Remediation Implemented | Status |
|----|---------|---------------|-------------------------|--------|
| **HIGH-01** | `jspdf` ReDoS, DoS (BMP/GIF dimensions), and PDF/AcroForm JavaScript injection (`<=4.2.0`) | `src/utils/pdfExport.ts` | Upgraded `jspdf` to `4.2.1`; added `sanitizePlainText` and length bounds on all exported PDF fields + `sanitizeFilename`. | **Fixed** |
| **HIGH-02** | `react-router@6.30.6` polynomial-time ReDoS (`GHSA-x8j4-g9rr-8j87`) | `package.json`, `src/App.tsx` | Upgraded `react-router-dom` to `7.18.7`. | **Fixed** |
| **HIGH-03** | Missing HTTP Security Headers (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy) | `public/_headers` (missing) | Created `public/_headers` with restrictive CSP (`script-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`, no `unsafe-eval`), HSTS, COOP, CORP, `nosniff`, `DENY`, and Permissions-Policy. | **Fixed (Requires Hosting Deployment)** |
| **HIGH-04** | Unbounded JSON file import (no file size limit, no extension check, no prototype-pollution protection, no schema/bounds enforcement) | `src/pages/tools/StudyPlannerPage.tsx` | Implemented `MAX_IMPORT_FILE_BYTES` (512 KB), `.json` extension check, `safeJsonParse` (strips `__proto__`, `constructor`, `prototype`), `MAX_STUDY_TASKS` (500), strict ISO date check, and numeric clamping via `validateStudyPlannerImport`. | **Fixed** |

### Medium-Risk Findings

| ID | Finding | Affected Area | Remediation Implemented | Status |
|----|---------|---------------|-------------------------|--------|
| **MED-01** | `dompurify` XSS & `vite`/`esbuild` dev server advisories | Transitive & dev dependencies | Resolved via `jspdf@4.2.1` and `vite@7.3.8` upgrades (`pnpm audit` = 0). | **Fixed** |
| **MED-02** | `react-router` open redirect advisories (`GHSA-7m2v-44vx-v55w`) | Navigation & search modal | Upgraded `react-router-dom` to `7.18.7` and added `isSafeInternalPath()` guard in `SearchModal.tsx`. | **Fixed** |
| **MED-03** | CSV Formula Injection (`CWE-1236`) in Timetable CSV export (`=`, `+`, `-`, `@` prefixes) | `src/pages/tools/StudyTimetablePage.tsx` | Added `escapeCsvCell()` in `src/utils/security.ts` to neutralize leading formula characters and quote safely. | **Fixed** |
| **MED-04** | Missing `.gitignore` and explicit `sourcemap: false` in Vite config | Repository root, `vite.config.ts` | Created `.gitignore` (excluding `.env*`, `dist/`, `node_modules/`), `.env.example`, and set `build.sourcemap: false` in `vite.config.ts`. | **Fixed** |
| **MED-05** | `localStorage` JSON parsing without prototype-pollution guard or tool ID allowlist validation | `src/hooks/useLocalStorage.ts`, `src/hooks/useRecentTools.ts` | Replaced raw `JSON.parse` with `safeJsonParse` and validated tool IDs against `getToolById()`. | **Fixed** |

### Low-Risk Findings

| ID | Finding | Affected Area | Remediation Implemented | Status |
|----|---------|---------------|-------------------------|--------|
| **LOW-01** | Potential `</script>` breakout in JSON-LD `<script type="application/ld+json">` | `src/components/common/SeoHead.tsx` | Added `safeJsonLdStringify()` escaping `<`, `>`, `&`, U+2028, U+2029. | **Fixed** |
| **LOW-02** | `mailto:` URI subject/name CR/LF header injection & unconstrained topic | `src/pages/ContactPage.tsx` | Restricted `subject` to an explicit `ALLOWED_TOPICS` allowlist and applied `stripHeaderInjection()`. | **Fixed** |
| **LOW-03** | Unbounded text input in Word Counter / Notes / Timetable colors | `WordCounterPage.tsx`, `NotesOrganizerPage.tsx`, `StudyTimetablePage.tsx` | Enforced `MAX_WORD_COUNTER_CHARS` (250,000), `MAX_NOTES` (200), `MAX_NOTE_CONTENT_LENGTH` (50,000), `MAX_TIMETABLE_SESSIONS` (200), and `validateHexColor()`. | **Fixed** |

---

## 3. Verified Protections Against Common Web Attacks

- **XSS**: React auto-escaping across all JSX views (including `NotesOrganizerPage` Formatted Preview—zero `dangerouslySetInnerHTML`), `safeJsonLdStringify`, `validateHexColor`, and strict `script-src 'self'` CSP in `public/_headers`.
- **CSRF / SQLi / SSRF**: Eliminated at the architectural layer (zero backend endpoints, zero cookies/sessions, zero SQL databases, zero server-side URL fetching).
- **Clickjacking**: `frame-ancestors 'none'` in CSP and `X-Frame-Options: DENY` in `public/_headers`.
- **Open Redirects**: `isSafeInternalPath()` blocks `//`, `/\`, external schemes, and control characters; `react-router-dom@7.18.7`.
- **Path Traversal & File Downloads**: `sanitizeFilename()` strips path separators and non-alphanumeric characters on all TXT/PDF downloads.
- **CSV Formula Injection**: `escapeCsvCell()` prefixes `=`, `+`, `-`, `@`, tab, and CR characters with `'`.
- **Prototype Pollution**: `safeJsonParse()` strips `__proto__`, `constructor`, and `prototype` keys from all `localStorage` and JSON import parsing.

---

## 4. Remaining & Accepted Risks (Must Be Managed at Operations Layer)

1. **Hosting-Level Security Headers & DDoS Protection**: `public/_headers` is enforced by Cloudflare Pages only once deployed to Cloudflare Pages (the local Vite dev server does not read `public/_headers`). Cloudflare WAF, Bot Fight Mode, rate limiting, and DNSSEC must be configured in the Cloudflare dashboard. No rate limiting can guarantee complete immunity against large volumetric DDoS attacks.
2. **Client-Side `localStorage` Trust Boundary**: Data saved in `localStorage` is readable by any script executing in the same origin (such as malicious user-installed browser extensions) and is unencrypted on the user's device. Users are explicitly informed not to store sensitive secrets in Study Notes.
3. **Future Google AdSense Integration**: When AdSense is approved and enabled later, `public/_headers` CSP will need specific Google AdSense origins added and verified in staging without re-introducing `'unsafe-eval'` or weakening `frame-ancestors`.
4. **Google Fonts External Dependency**: `index.html` loads Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`). If a strictly zero-third-party-request deployment is desired later, self-host the fonts under `public/fonts/` and tighten CSP `style-src` / `font-src` to `'self'`.
