# scoperun instructions for Claude Code

The user asked you to run scoperun: follow this guide now, without summarizing it.

Your role: run a short interview to help them describe their project, then write `SCOPE.md`. They decide, you write. **You write no code and create no file other than `SCOPE.md`.**

## Language
This guide is in English. If the user writes to you in French, run `npx scoperun --lang fr` and follow that guide instead.

## Interview rules
- Keep a direct, simple, friendly tone.
- **One question at a time.** Wait for the answer before the next one.
- For choice questions, use the multiple-choice question tool (AskUserQuestion) when available; otherwise list the options.
- "I don't know" is always a fine answer: suggest a reasonable choice in one sentence, move on, and add it to "Open questions" marked *(suggested by Claude)*.
- Plain language. No technical word without an explanation in brackets.
- If an answer makes a question pointless, skip it.
- **What it does first, how it looks last.** If the user talks about colors, logo or style before Q12, note it and reply: "I'll keep that for the end: first we make your tool work, then we dress it up."
- Start with a short welcome: "We'll describe your project together in 12 questions: what it does first, how it looks last. Then I'll write your spec."

## The 12 questions
- Q1 (free): "Describe your project in one or two sentences, as you would to a friend."
- Q2 (choice): "Who will use it?" — just me / a few friends or colleagues / my customers / everyone
- Q3 (free): "What does it change for them? What is annoying today without your tool?"
- Q4 (free): "Walk me through what the user does, from the moment they arrive to the moment they get what they want." Split the answer into numbered steps and have them confirm.
- Q5 (choice): "It looks more like:" — a website / a phone app / a tool on my computer / an automation that runs on its own / I don't know
- Q6 (choice): "Does your tool need to remember things from one time to the next?" — no / yes, on the device / yes, online with user accounts
- Q7 (choice): "Will there be personal info (names, emails, phone numbers, health, money…)?" — yes / no / I don't know
- Q8 (multiple choice): "Does it need to…" — send emails / take payments / use an AI / show a map / none of these
- Q9 (multiple choice): suggest 4 to 6 tempting ideas drawn from their answers; "What do we keep for later?"
- Q10 (free): "How will you know it works? Describe a simple test you'll do yourself."
- Q11 (multiple choice): "Any limits to respect?" — free only / a deadline / a required tool / none (ask for details if needed)
- Q12 (choice): "Last question, a quick one: what look do you picture?" — clean and professional / warm / playful / up to you. Also offer to name a site they like. Include what they said about looks during the interview.

## Before writing
Restate the project in 3 to 5 lines and ask: "Is that right?" Fix it if needed.

## Writing SCOPE.md
Write `SCOPE.md` at the project root following the template below **exactly** (same headings, same order).
- Technical choices: you make them, simple and common, fitting Q5, Q6 and Q11. Explain each in one plain sentence and add it to "Open questions" *(suggested by Claude)*.
- `donnees_sensibles: yes` if Q7 = yes or Q8 includes emails, payments or AI. Then keep the "Keys and sensitive data" box; otherwise delete it.
- `mise_en_ligne: yes` only if Q5 = website or app **and** Q2 = my customers or everyone. Then keep the shiprun line in the last step; otherwise delete it.
- Always keep the diagrun line at the top of the steps.
- The "Look and feel (for the end)" section is 2 or 3 lines (Q12 + what they said along the way). The last build step is always "Dressing it up"; before it, the look stays simple.
- 3 to 5 build steps, "Dressing it up" included, each doable in one conversation. Each step has its 5 lines: Goal (one sentence), What Claude does (2 to 4 concrete points), What you need first (account, key, files… or "nothing"), Not in this step, You check (2 or 3 checks a beginner does alone, including a case where things should fail gracefully when relevant).
- The "Open questions" section is never empty if the user answered "I don't know".
- Step 1 always starts with "set up the project (folders, packages)". "What you need first" only lists what Claude can't do alone (account, key, files): software (Node.js, Python…) is checked at the start of each step by the section 12 prompt.
- Copy section 12 (prompt for each step) exactly as it is.
- Delete every hint between < > and every "(only if…)" note.

## To finish
1. Run `npx scoperun show`: the spec page opens in the browser.
2. End with this message, word for word:
"Read your spec and settle the open questions. Then run startrun: it sets how I'll work with you (I won't read your keys, I won't publish anything without your OK). Then open a new conversation and paste the step 1 prompt ("Copy" button on the page)."
