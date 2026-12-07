# Security Checklist — Student Toolkit India

Use this checklist before every production deployment and during routine maintenance.

## A. Code & Application Security
- [x] Zero private API keys, tokens, or credentials in `src/`, `public/`, or `index.html`.
- [x] Zero `dangerouslySetInnerHTML`, `eval()`, `new Function()`, or `innerHTML` sinks.
- [x] JSON-LD metadata serialized via `safeJsonLdStringify()` in `src/components/common/SeoHead.tsx`.
- [x] All `localStorage` reads use `safeJsonParse()` (strips `__proto__`, `constructor`, `prototype`).
- [x] Study Planner JSON import validates `.json` extension, `<= 512 KB` size, task count (`<= 500`), ISO dates, and numeric bounds.
- [x] Timetable CSV export escapes formula prefixes (`=`, `+`, `-`, `@`, `\t`, `\r`).
- [x] Downloaded `.txt` and `.pdf` filenames sanitized via `sanitizeFilename()`.
- [x] Production Vite build has `build.sourcemap: false` configured.
- [x] No authentication, login, admin panel, or database exposed in the initial release.

## B. GitHub & Repository Controls
- [x] `.gitignore` excludes `.env`, `.env.*` (except `.env.example`), `node_modules/`, `dist/`, and logs.
- [ ] Enable GitHub **Secret Scanning** and **Push Protection** in Repository Settings → Code security and analysis.
- [ ] Enable GitHub **Dependabot alerts** and security updates.
- [ ] Protect `main` branch (require PR reviews and passing CI checks: `tsc -b`, `eslint`, `vitest`, `vite build`).
- [ ] Restrict Cloudflare Pages deployment permissions to authorized maintainers only.

## C. Cloudflare Pages, DNS & DDoS Protection
- [ ] Verify `public/_headers` is active in production by inspecting HTTP response headers (`curl -I https://studenttoolkitindia.in`).
- [ ] Enforce **Always Use HTTPS** and **TLS 1.2+ / TLS 1.3** in Cloudflare SSL/TLS settings.
- [ ] Enable **DNSSEC** on the production domain registrar and Cloudflare DNS.
- [ ] Enable Cloudflare **Managed WAF Rules** and **Bot Fight Mode**.
- [ ] Configure Cloudflare **Rate Limiting Rules** (if any future Edge Functions/Workers or API endpoints are added).
- [ ] Keep **Development / Preview** deployments separate from **Production** (`main` branch).

## D. Future Feature Gates (Only If Added Later)
- [ ] **Google AdSense (post-approval)**: Update CSP in `public/_headers` to allow only required Google AdSense domains; test in preview deployment before merging to `main`.
- [ ] **AI or Backend APIs**: Never place API keys in `VITE_*` variables; proxy all calls through a protected server/Worker with server-side env vars, strict input validation, timeouts, and per-IP rate limiting.
- [ ] **Database (if introduced)**: Enable Row Level Security (RLS), least-privilege roles, parameterized queries, and encrypted automated backups.
- [ ] **Admin Panel (if introduced)**: Separate admin auth with mandatory MFA, server-side route authorization, audit logging, and brute-force rate limiting.

## E. Maintenance Schedule
- **Weekly**: Check GitHub Dependabot alerts and Cloudflare security analytics/logs.
- **Monthly**: Run `pnpm audit` and `vitest run`; review package updates.
- **Quarterly**: Review CSP headers, `public/sitemap.xml`, privacy/disclaimer accuracy, and test backup/rollback procedure.
