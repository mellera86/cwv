# Vitals Lab

Course companion repo for "Core Web Vitals: Zero to Hero". The learner works on Windows with PowerShell 7+.

- `main` holds the learner's own progress. `v0-slow` is the untouched slow starter.
- Code marked `slow on purpose` is deliberate: only change it as part of the course exercise that fixes it.
- Check work with `npm run verify -- <section>` / `--upto <section>` / `--runtime` (see `scripts/verify.mjs`).
- Measure only production builds (`npm run build` + `npm run start`), never `next dev`.
- README "Course notes" sections hold the learner's own measurements: never copy numbers from elsewhere, measure.
- Commands you give the learner must work in PowerShell 7 on Windows (`curl.exe`, backslash paths).
- Reference solutions per section (`step-<id>` tags) don't exist yet: use the course page's code for that section.
