# Dependency security review

## Audit observed during the first quality run

The repository's `npm ci` audit reported 14 vulnerabilities:
- 1 low
- 4 moderate
- 8 high
- 1 critical

The npm audit report identified the affected packages as transitive dependencies (no direct dependency was marked vulnerable in that report). The report indicated that a compatible fix was available for each package.

Affected transitive package names included `cross-spawn` (critical), `brace-expansion`, `browserslist`, `flatted`, `glob`, `js-yaml`, `minimatch`, `picomatch`, `ws`, `@humanfs/node`, `ajv`, `postcss-selector-parser`, `yaml` and `@eslint/plugin-kit`.

## Remediation approach

- Do not blindly upgrade all direct dependencies or apply major-version changes as part of the visual foundation release.
- Review the full npm advisory paths and minimum fixed versions, then update the lockfile with compatible transitive resolutions.
- Run `npm ci`, `npm audit`, TypeScript typecheck, ESLint and production build after the lockfile change.
- Keep dependency remediation in a separately reviewable commit/PR if it changes the dependency graph materially.
- Do not claim the repository is security-clean until the audit is rerun and the remaining advisories are reviewed.

The quality workflow reports vulnerability counts without mutating the lockfile. This keeps normal CI deterministic and prevents dependency changes from being silently introduced during a visual/code-quality run.
