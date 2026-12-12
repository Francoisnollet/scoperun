# Changelog

## 0.1.2 — 2026-12

- README (English and French) brought up to date: start from anywhere, project folder created if needed, startrun offered at the end, one command per tool, claude.ai note on privacy. No code change.

## 0.1.1 — 2026-12

- Exact commands everywhere: "run npx startrun", "run npx shiprun", "run npx diagrun" (in SCOPE.md, in the journey band and in the final message).
- New final message: Claude offers to run startrun right away, and explains how to settle open questions (just tell Claude, it updates SCOPE.md).
- No more checkboxes: they could be ticked on the page but changed nothing. Features and open questions are plain bullets.
- The allrun.be link is removed until the site is online; the PDF footer keeps "Scoped with scoperun · allrun".
- Project folder: if Claude Code was opened in a folder that already holds other things, Claude offers to create a folder for the project, and the final message explains how to continue there (terminal or editor).
- Section 12 is now "How to start each step": a plain how-to, and on the page the prompt is already filled in (no [N] to replace by hand).
- `/clear` between steps is a tip, not a rule.
- claude.ai: the interview also works there. `npx scoperun export` saves the page as `scope.html` (one file, fonts inside, no server); Claude sends it with `SCOPE.md` and explains how to install Claude Code and Node.js to build.
- The step prompt now has Claude offer to guide you step by step when software, an account or a key is missing, and never ask for a key in the conversation.

## 0.1.0 — 2026-12

First release.

- `npx scoperun`: prints the interview guide for Claude Code (12 questions, French and English). In a regular terminal, tells you to run it from Claude Code instead.
- Claude writes `SCOPE.md`: who it's for, user journey, features, data, outside services, what's not in v1, how to know it works, technical choices explained simply, look and feel (for the end), build steps, open questions, and one reusable prompt for every step.
- Build steps in 5 lines: goal, what Claude does, what you need first, not in this step, you check.
- `npx scoperun show`: local page in the allrun colors, with Download as PDF, Download SCOPE.md and Copy the prompt for each step.
- 100% local: page served on 127.0.0.1 only, Host header check, strict Content-Security-Policy, no outgoing request.
