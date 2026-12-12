# Changelog

## 0.1.0 — 2026-12

First release.

- `npx scoperun`: prints the interview guide for Claude Code (12 questions, French and English). In a regular terminal, tells you to run it from Claude Code instead.
- Claude writes `SCOPE.md`: who it's for, user journey, features, data, outside services, what's not in v1, how to know it works, technical choices explained simply, look and feel (for the end), build steps, open questions, and one reusable prompt for every step.
- Build steps in 5 lines: goal, what Claude does, what you need first, not in this step, you check.
- `npx scoperun show`: local page in the allrun colors, with Download as PDF, Download SCOPE.md and Copy the prompt for each step.
- 100% local: page served on 127.0.0.1 only, Host header check, strict Content-Security-Policy, no outgoing request.
