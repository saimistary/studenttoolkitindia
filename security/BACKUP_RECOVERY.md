# Disaster Backup & Recovery Plan — Student Toolkit India

## 1. Architecture Overview
Student Toolkit India is a stateless static web application. Application source code, configuration, and security headers live in Git; user notes, study plans, and timetables live locally in each visitor's browser `localStorage` (with user-initiated JSON, TXT, and PDF exports).

---

## 2. Website & Deployment Recovery

### A. Roll Back a Faulty Deployment (RTO < 5 minutes)
1. Log into the **Cloudflare Dashboard → Workers & Pages → student-toolkit-india**.
2. Open **Deployments**, locate the last verified production deployment, and click **Manage deployment → Rollback to this deployment**.
3. Verify the live site and HTTP security headers (`curl -I https://studenttoolkitindia.in`).

### B. Full Rebuild from Git Source
1. Clone the verified Git repository (or mirror backup):
   ```bash
   git clone <verified-repo-url>
   cd student-toolkit-india
   pnpm install --frozen-lockfile
   ```
2. Verify integrity and build:
   ```bash
   pnpm run build
   ```
3. Deploy `dist/` to Cloudflare Pages (note: `public/_headers` and `public/_redirects` are automatically copied into `dist/`).

### C. Deployment Configuration Recovery
- Critical hosting configs are version-controlled in the repo:
  - `public/_headers` (CSP, HSTS, X-Frame-Options, caching)
  - `public/_redirects` (SPA routing fallback)
  - `vite.config.ts` (chunking, `sourcemap: false`)
  - `.env.example` (non-secret env template)
- Keep an offline export of Cloudflare DNS zone records (`BIND` zone file) in a secure password manager / encrypted vault owned by the maintainer.

---

## 3. Credential & Access Rotation
If any GitHub PAT, Cloudflare API token, or domain registrar credential is suspected compromised:
1. Revoke the token immediately in the respective dashboard.
2. Generate a new least-privilege token scoped only to the single project/zone.
3. Update environment variables separately for **Preview/Staging** and **Production**—never reuse tokens across environments.

---

## 4. Visitor Data Backup Guidance
- Because Student Toolkit India intentionally avoids servers and logins, visitors control their own backups:
  - **Study Planner**: Export/Import `.json` backup files.
  - **Notes Organizer**: Export `.txt` or `.pdf` files.
  - **Study Timetable**: Export `.pdf` or `.csv` files.

---

## 5. Future Database Recovery (If Introduced Later)
If a backend database is added in a future phase:
- Enable daily encrypted automated snapshots stored separately from production credentials.
- Test point-in-time restore quarterly in an isolated staging environment before signing off.
- Maintain separate staging and production connection credentials with least-privilege roles and Row Level Security (RLS).
