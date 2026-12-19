# Dependency security review

**Last verified audit:** 19 December 2026  
**Repository:** `MrCMT/GlobalTourism`  
**Branch:** `feat/digital-gateway-proposal-experience`

## Current remediation

The initial dependency audit reported 14 vulnerabilities, including one critical issue. The dependency lockfile has since been updated:

| Package | Previous version | Patched version | Reason |
|---|---:|---:|---|
| `vite` | 7.3.7 | 7.3.8 | Resolve the critical development-server advisory |
| `semver` | 6.3.1 | 6.3.2 | Resolve the moderate transitive advisory |

The quality workflow's dependency audit step on commit `d238b7ca25f7d06c13c14bbc29a9faa73e165b24` reported:

```text
info: 0
low: 0
moderate: 0
high: 0
critical: 0
total: 0
```

The lockfile has not changed since that audit. Code-quality corrections continued afterward; a green current-head quality run is still required before release acceptance.

## Verification requirements

- Keep `package.json` and `package-lock.json` in sync.
- Run `npm ci` from the committed lockfile.
- Run `npm audit` and review the full advisory paths if any new issue appears.
- Run TypeScript typecheck, ESLint and the production build after dependency changes.
- Do not use a non-blocking audit step as proof of security certification.
- Do not blindly apply major-version upgrades or mutate dependencies during normal CI.
- Recheck dependencies immediately before any production release.

## Release status

**Dependency audit:** last verified zero vulnerabilities on the cited commit.  
**Current branch acceptance:** pending a green quality workflow on the latest branch head.  
**Application security:** dependency health does not replace Supabase RLS, Auth, storage, Edge Function, browser and operational security checks.
