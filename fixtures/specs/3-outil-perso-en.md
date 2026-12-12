---
projet: receipt-sorter
date: 2026-12-11
langue: en
scoperun: 0.1.0
mise_en_ligne: no
donnees_sensibles: yes
---

# Receipt Sorter

> A small tool on my computer that reads my receipt photos and sorts them into a spreadsheet.

## 1. Who it's for and why
Just me. Every month I spend an evening typing receipts into a spreadsheet for my accountant.

## 2. What the user does (journey)
1. I drop receipt photos into a folder.
2. I start the tool.
3. It reads each receipt and fills a spreadsheet (date, shop, amount, category).
4. I check the lines it wasn't sure about.

## 3. What the tool must do
- Read every photo in a chosen folder
- Extract date, shop, total amount
- Suggest a category
- Write everything into one spreadsheet file
- Flag the lines it is unsure about

## 4. Stored information and personal data
Receipts can show card endings and amounts. Everything stays on my computer, except the photos sent to the AI to be read.

> **Keys and sensitive data** — Run startrun before step 1, your project needs it. In Claude Code, type: run npx startrun

## 5. Outside services
- An AI that reads images (to understand the receipts).

## 6. Not in the first version
- Sending the file to my accountant automatically
- A phone version
- Bank import

## 7. How we'll know it works
I drop five real receipts in the folder, start the tool, and the spreadsheet has five correct lines.

## 8. Technical choices (explained simply)
- **Python** script (a common language for small tools on your computer).
- **Claude API** to read the receipts (the AI receives each photo and returns the details).
- **CSV file** as the spreadsheet (opens in Excel or Google Sheets).

## 9. Look and feel (for the end)
Up to Claude: it's a tool for me only. Clear messages in the terminal are enough.

## 10. Build steps

> Tip: type `/clear` between two steps, Claude starts again from your spec and uses less. If Claude uses a lot, type: run npx diagrun

### Step 1 — Read one receipt
- Goal: the tool reads one receipt photo and shows date, shop and amount.
- What Claude does:
  - set up the project (folder, Python packages)
  - send one photo to the Claude API and print the three values
  - keep the API key in a .env file
- What you need first: a Claude API key and one receipt photo.
- Not in this step: folders, spreadsheet, categories.
- You check:
  - I run it on one receipt and see the right three values;
  - with a photo that isn't a receipt, it says so instead of crashing.

### Step 2 — The whole folder
- Goal: every receipt in the folder ends up in one spreadsheet.
- What Claude does:
  - process every photo in the folder
  - write one CSV line per receipt
- What you need first: a folder with five real receipts.
- Not in this step: categories, "check me" flags.
- You check:
  - I open the CSV in Excel and see one line per receipt;
  - running it twice doesn't duplicate the lines.

### Step 3 — Categories and unsure lines
- Goal: each line has a category, and doubtful lines stand out.
- What Claude does:
  - suggest a category for each receipt
  - mark lines the AI is unsure about
- What you need first: your list of categories (or keep Claude's).
- Not in this step: sending the file to the accountant.
- You check:
  - every line has a category;
  - a blurry receipt is marked "check me".

### Step 4 — Dressing it up
- Goal: clear, friendly messages while it runs.
- What Claude does:
  - progress messages and a short summary at the end
- What you need first: nothing.
- Not in this step: new features.
- You check:
  - I run it on my folder and understand every message without help.

## 11. Open questions
- Python for the tool *(suggested by Claude)*
- Claude API to read receipts *(suggested by Claude)*
- Which categories? *(suggested by Claude: food, transport, office, other)*
- Monthly budget for the AI *(suggested by Claude: under 2 dollars)*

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
