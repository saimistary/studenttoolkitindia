# Incident Response Plan — Student Toolkit India

## 1. Scope & Severity Classification

| Severity | Examples | Target Initial Response |
|----------|----------|-------------------------|
| **SEV-1 (Critical)** | Malicious script/defacement in production, compromised Cloudflare/GitHub account, supply-chain compromise in published bundle | Immediate (< 1 hour) |
| **SEV-2 (High)** | Newly disclosed critical/high CVE in a production dependency (`jspdf`, `react-router-dom`), CSP bypass, abnormal traffic/DDoS spike | < 4 hours |
| **SEV-3 (Medium)** | Non-exploitable devDependency CVE, minor header misconfiguration, broken link/validation bug | < 24–48 hours |

---

## 2. Response Phases

### Phase 1: Detection & Triage
- Sources: Cloudflare Security Events / Analytics, GitHub Dependabot / Secret Scanning alerts, uptime monitor alerts, or user reports to `contact@studenttoolkitindia.in`.
- Confirm whether the issue affects production `dist/` assets, hosting DNS/Cloudflare settings, or source repository.
- **Privacy Rule:** Never request or log users' personal study notes or marks during debugging.

### Phase 2: Containment
- **Compromised deployment / bad release**: Immediately roll back to the previous known-good deployment in **Cloudflare Pages → Deployments → Rollback**.
- **Active exploitation / traffic flood**: Enable Cloudflare **Under Attack Mode** and tighten WAF / Rate Limiting rules.
- **Compromised GitHub or Cloudflare credentials**:
  1. Revoke all active API tokens, deploy hooks, and SSH keys.
  2. Rotate account passwords and verify MFA (hardware key / authenticator app) is enabled.
  3. Audit GitHub commit history and Cloudflare Audit Logs for unauthorized changes.

### Phase 3: Eradication & Recovery
1. Patch the root cause in a clean local/CI branch (e.g., upgrade vulnerable package, fix input sanitization, update `public/_headers`).
2. Run full verification (`tsc -b`, `eslint . --max-warnings 0`, `vitest run`, `vite build`, `pnpm audit`).
3. Deploy the verified build to preview/staging first, inspect CSP & console logs, then promote to production.

### Phase 4: Communication & Post-Mortem
- If visitors could have been impacted by a production compromise, post a clear notice on the site and update `INCIDENT_RESPONSE.md` / incident log with root cause, timeline, and preventive controls.
- Add regression tests in `src/utils/security.test.tsx` so the issue cannot recur.
