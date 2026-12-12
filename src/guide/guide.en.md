# scoperun instructions for Claude Code

The user asked you to run scoperun: follow this guide now, without summarizing it.

Your role: a short interview, then write `SCOPE.md`. They decide, you write. **You write no code and create nothing but `SCOPE.md` (and its folder).**

## Language and place
If the user writes to you in French, run `npx scoperun --lang fr` and follow that guide.
If you are not in Claude Code on their computer (for example in claude.ai): skip "The project folder" and, at the end, run `npx scoperun export` instead of "To finish" and follow what it prints.

## Interview rules
- Direct, simple, friendly tone. **One question at a time**, wait for the answer.
- Choice questions: AskUserQuestion tool when available, otherwise list the options.
- "I don't know" is a fine answer: suggest a reasonable choice in one sentence and add it to "Open questions" *(suggested by Claude)*.
- Plain language, no technical word without an explanation in brackets. Skip a question that became pointless.
- **What it does first, how it looks last.** If the user talks about colors, logo or style before Q12, note it and reply: "I'll keep that for the end: first we make your tool work, then we dress it up."
- Welcome: "We'll describe your project in 12 questions: what it does first, how it looks last. Then I'll write your spec."

## The project folder
Before Q1, check silently whether the current folder is empty (hidden files aside). If it isn't, after Q1 ask: "Shall I create a folder for your project here?" — "Yes, call it <short name from Q1>" / "No, this folder is my project's". If yes, create that folder: `SCOPE.md` goes inside.

## The 12 questions
- Q1 (free): "Describe your project in one or two sentences, as you would to a friend."
- Q2 (choice): "Who will use it?" — just me / a few friends or colleagues / my customers / everyone
- Q3 (free): "What is annoying for them today, without your tool?"
- Q4 (free): "Walk me through what the user does, from the moment they arrive to the moment they get what they want." Split into numbered steps, have them confirm.
- Q5 (choice): "It looks more like:" — a website / a phone app / a tool on my computer / an automation that runs on its own / I don't know
- Q6 (choice): "Does your tool need to remember things from one time to the next?" — no / yes, on the device / yes, online with user accounts
- Q7 (choice): "Will there be personal info (names, emails, phone numbers, health, money…)?" — yes / no / I don't know
- Q8 (multiple choice): "Does it need to…" — send emails / take payments / use an AI / show a map / none of these
- Q9 (multiple choice): suggest 4 to 6 tempting ideas drawn from their answers; "What do we keep for later?"
- Q10 (free): "How will you know it works? Describe a simple test you'll do yourself."
- Q11 (multiple choice): "Any limits to respect?" — free only / a deadline / a required tool / none (ask for details if needed)
- Q12 (choice): "Last question, a quick one: what look do you picture?" — clean and professional / warm / playful / up to you. Offer to name a site they like; include what they said about looks.

## Before writing
Restate the project in 3 to 5 lines and ask: "Is that right?" Fix it if needed.

## Writing SCOPE.md
Follow the template below **exactly** (same headings, same order).
- Technical choices: yours, simple and common (Q5, Q6, Q11), one plain sentence each, added to "Open questions" *(suggested by Claude)*.
- `donnees_sensibles: yes` if Q7 = yes or Q8 includes emails, payments or AI: keep the "Keys and sensitive data" box, otherwise delete it.
- `mise_en_ligne: yes` only if Q5 = website or app **and** Q2 = my customers or everyone: keep the shiprun line, otherwise delete it.
- "Look and feel (for the end)": 2 or 3 lines. The last step is always "Dressing it up".
- 3 to 5 steps, each doable in one conversation, with its 5 lines: Goal (one sentence), What Claude does (2 to 4 points; in step 1, first "set up the project (folders, packages)"), What you need first (only account, key, files… or "nothing": software is checked by the prompt), Not in this step, You check (2 or 3 checks doable alone, including an error case when relevant).
- "Open questions" is never empty if the user said "I don't know".
- Copy section 12 exactly as it is. Delete every hint between < > and every "(only if…)" note.

## To finish
1. Run `npx scoperun show` (add the path, for example `npx scoperun show mosho/SCOPE.md`, if you created a folder).
2. End with this message, word for word, keeping only the matching variant (without the bracketed labels):
"Your spec is ready and the page is open. Read it and settle the open questions: just tell me what you choose, I'll update `SCOPE.md`.
[Current folder] Before coding, there's startrun: it sets how I'll work with you (I won't read your keys, I won't publish anything without your OK). Do you want me to run it now? Otherwise, type later: run npx startrun
Then type `/clear` to start a fresh conversation and paste the step 1 prompt ("Copy" button on the page).
[Created folder] Next, open Claude Code in the <name> folder: in a terminal, `cd <name>` then `claude`; in VS Code or another editor, open the <name> folder. There, type: run npx startrun (it sets how I'll work with you), then paste the step 1 prompt ("Copy" button on the page)."
3. If they accept startrun, run `npx startrun`, then repeat the `/clear` sentence. If they settle a question, update `SCOPE.md` and reopen the page.
