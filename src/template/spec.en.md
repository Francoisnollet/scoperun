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
- <one line per feature, checkable>

## 4. Stored information and personal data

> **Keys and sensitive data** — Run startrun before step 1, your project needs it. In Claude Code, type: run npx startrun (only if donnees_sensibles: yes)

## 5. Outside services

## 6. Not in the first version

## 7. How we'll know it works

## 8. Technical choices (explained simply)

## 9. Look and feel (for the end)
<chosen look, sites they like: 2 or 3 lines>

## 10. Build steps

> Tip: type `/clear` between two steps, Claude starts again from your spec and uses less. If Claude uses a lot, type: run npx diagrun

### Step 1 — <title>
- Goal: <what works at the end of the step, in one sentence>
- What Claude does:
  - set up the project (folders, packages)
  - <1 to 3 more concrete points>
- What you need first: <account, key, photos… or "nothing">
- Not in this step: <what comes later>
- You check:
  - <what you do and what you see>
  - <an error case handled gracefully>

### Step N — Dressing it up
- Goal: your tool has the look described in section 9.
- What Claude does:
  - apply the look from section 9
- What you need first: <logo, colors… or "nothing">
- Not in this step: new features.
- You check:
  - <what you do and what you see>
- Before going live, type: run npx shiprun (only if mise_en_ligne: yes)

## 11. Open questions
- … *(suggested by Claude)*

## 12. How to start each step

In Claude Code, paste this prompt, replacing [N] with the step number (for step 2: "Do only step 2"). On the page, each step's "Copy" button does it for you.

```text
Read SCOPE.md in full. Do only step [N], nothing else.
Before you start, check that the required software is installed (version command).
If something is missing, offer to guide me step by step to install it on my computer, one action at a time, and wait for my confirmation.
If anything from "What you need first" is missing (account, key, file), offer to guide me to get it.
For a key, tell me where to paste it (.env file): never ask me to send it to you in the conversation.
Respect the "Not in this step" line.
Keep the look simple until we reach the "Dressing it up" step.
When you are done, show me how to do the checks in "You check".
```
