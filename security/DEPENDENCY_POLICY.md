# Dependency Security Policy — Student Toolkit India

## 1. Core Principles
- **Minimal Dependency Footprint**: Keep runtime dependencies strictly limited to essential, well-maintained packages (`react`, `react-dom`, `react-router-dom`, `lucide-react`, `jspdf`, `jspdf-autotable`).
- **Committed Lockfile**: `pnpm-lock.yaml` must always be committed and installed in CI using `--frozen-lockfile`.
- **Zero Unverified Packages**: Never install unknown or typosquatted packages or use unverified packages to silence warnings.

---

## 2. Vulnerability Scanning & Patching SLA
Run `pnpm audit` before every release and at least monthly:

| Severity | Action Required | Target SLA |
|----------|-----------------|------------|
| **Critical / High** | Upgrade or replace affected package immediately; block production deploys until resolved or formally mitigated | 24–72 hours |
| **Moderate** | Evaluate exploitability in this static SPA context; upgrade on next scheduled patch cycle | 14 days |
| **Low** | Track and resolve during routine dependency maintenance | 30 days |

---

## 3. Current Production Dependency Inventory

| Package | Version | Purpose | Security Notes |
|---------|---------|---------|----------------|
| `react` / `react-dom` | `^18.3.1` | UI rendering | JSX auto-escaping; zero `dangerouslySetInnerHTML` used |
| `react-router-dom` | `^7.18.7` | Client-side routing | Upgraded from 6.x to resolve ReDoS & open-redirect advisories |
| `lucide-react` | `^0.468.0` | SVG icons | Static tree-shaken icon components |
| `jspdf` | `^4.2.1` | Client-side PDF export | Upgraded from 2.5.2 to resolve LFI, ReDoS, DoS, and PDF/HTML injection advisories |
| `jspdf-autotable` | `^5.0.9` | Timetable PDF tables | Compatible with `jspdf@^4.x` |

---

## 4. Upgrade & Verification Procedure
Before merging any dependency update:
1. Inspect release notes / changelog for breaking changes or maintainer transfers.
2. Run `pnpm audit`.
3. Run the full verification pipeline:
   - `tsc -b`
   - `eslint . --max-warnings 0`
   - `vitest run`
   - `vite build`
4. Verify PDF exports, routing, and CSP compliance in a preview build before deploying to production.
