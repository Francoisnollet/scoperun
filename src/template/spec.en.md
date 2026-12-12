---
projet: <short name>
date: {{date}}
langue: en
scoperun: {{version}}
mise_en_ligne: <yes|no>
donnees_sensibles: <yes|no>
---

# <Project name>

> <The idea in one sentence>

## 1. Who it's for and why

## 2. What the user does (journey)
1. …

## 3. What the tool must do
- [ ] <one line per feature, checkable>

## 4. Stored information and personal data

> **Keys and sensitive data** — Run startrun before step 1, your project needs it. (only if donnees_sensibles: yes)

## 5. Outside services

## 6. Not in the first version

## 7. How we'll know it works

## 8. Technical choices (explained simply)

## 9. Look and feel (for the end)
<chosen look, sites they like, what was said about style: 2 or 3 lines>

## 10. Build steps

> One step per conversation. If Claude uses a lot, run diagrun.

### Step 1 — <title>
- Goal: <what works at the end of the step, in one sentence>
- What Claude does:
  - set up the project (folders, packages)
  - <1 to 3 more concrete points>
- What you need first: <account, key, photos… or "nothing">
- Not in this step: <what comes later>
- You check:
  - <what you do and what you see>
  - <a case where things should fail gracefully>

### Step N — Dressing it up
- Goal: your tool has the look described in section 9.
- What Claude does:
  - apply the look from section 9
- What you need first: <logo, colors… or "nothing">
- Not in this step: new features.
- You check:
  - <what you do and what you see>
- Before going live: run shiprun. (only if mise_en_ligne: yes)

## 11. Open questions
- [ ] … *(suggested by Claude)*

## 12. Prompt for each step

Open a new conversation, paste this prompt and replace [N] with the step number.

```text
Read SCOPE.md in full. Do only step [N], nothing else.
Before you start, check that the required software is installed (version command).
If something is missing, explain simply how to install it and wait until it's done.
Respect the "Not in this step" line.
If anything from "What you need first" is missing, ask me for it before you start.
Keep the look simple until we reach the "Dressing it up" step.
When you are done, show me how to do the checks in "You check".
```
