# scoperun

[![tests](https://github.com/Francoisnollet/scoperun/actions/workflows/ci.yml/badge.svg)](https://github.com/Francoisnollet/scoperun/actions/workflows/ci.yml) [![npm](https://img.shields.io/npm/v/scoperun)](https://www.npmjs.com/package/scoperun)

**Start with Claude Code in 12 questions, from what your app does to how it looks.**

Before you ask Claude to code, take the time to say what you expect from it.

scoperun runs a short interview inside Claude Code, writes your `SCOPE.md`, then shows it on a local page you can download as a PDF. Made for people who are new to Claude Code and have never written a spec.

[Version française](README.fr.md)

![The spec page](docs/screenshot.png)

## How to use it

In Claude Code, type:

```
run npx scoperun
```

That's it. Claude then:

1. asks you 12 simple questions, one at a time: what your app does first, how it looks last (click-to-answer when possible, "I don't know" is always fine);
2. restates your project and checks it with you;
3. writes `SCOPE.md` in your project folder (if Claude Code was opened somewhere else, Claude offers to create that folder first);
4. opens your spec on a local page, with **Download as PDF**, **Download SCOPE.md** and a **Copy** button for each build step;
5. offers to run startrun for you, then tells you how to start step 1.

Each build step has 5 lines: goal, what Claude does, what you need first, not in this step, and what you check. One reusable prompt works for every step: paste it, Claude does that step and nothing else, and offers to guide you if something is missing (software, account, key).

scoperun writes no code. You decide; Claude builds — afterwards, one step at a time.

## No Claude Code yet?

You can run the interview in claude.ai too: type "run npx scoperun". You'll get `SCOPE.md` and `scope.html` (your spec page, double-click to open). To build, you then need Claude Code on your computer:

- easiest: the Claude app for Windows or Mac, "Code" tab (paid plan);
- or in a terminal: Windows (PowerShell) `irm https://claude.ai/install.ps1 | iex`, Mac and Linux `curl -fsSL https://claude.ai/install.sh | bash`;
- also install [Node.js](https://nodejs.org) (LTS): scoperun, startrun and the other tools run with `npx`, which needs it.

Details: [Claude Code docs](https://code.claude.com/docs/en/overview).

## The allrun family

**scoperun** (say what you want) → **startrun** (set how Claude works with you, before coding) → build step by step → **shiprun** (check before going live).
**diagrun** is there if you feel you're burning through tokens.

Each one starts the same way, in Claude Code: `run npx scoperun`, `run npx startrun`, `run npx shiprun`, `run npx diagrun`.

- [startrun](https://github.com/Francoisnollet/startrun) · [shiprun](https://github.com/Francoisnollet/shiprun) · [diagrun](https://github.com/Francoisnollet/diagrun)

## Commands

| Command | What it does |
|---|---|
| `npx scoperun` | Prints the interview guide for Claude Code. In a regular terminal, tells you to run it from Claude Code instead. |
| `npx scoperun --lang fr\|en` | Guide language (default: your system language). |
| `npx scoperun show [file]` | Opens the spec page (default: `SCOPE.md`). |
| `npx scoperun export [file]` | Saves the page as `scope.html`, one file that opens without a server (used in claude.ai). |
| `npx scoperun --guide` | Prints the guide even in a terminal. |
| `npx scoperun --file` | Writes the guide to `.scoperun/guide.md` instead of printing it. |

## Privacy

On your computer, 100% local. The page is served on `127.0.0.1` only, checks the `Host` header (DNS-rebinding protection), reads only your spec file, makes no outgoing request, and stops on its own when you close the tab. In claude.ai, the interview runs on Claude's computer in the cloud, like any claude.ai conversation.

## Develop

No runtime dependency: `marked` is vendored in `src/vendor/`, the fonts in `src/page/fonts/` (OFL).

```
npm install       # dev tools only (TypeScript, vitest)
npm test          # build + tests
```

Try a local copy without publishing: in Claude Code, ask `run node "<path>/scoperun/bin/scoperun.js"`. The guide then tells Claude to use that same path for `show` and `--lang`.

Example specs live in `fixtures/specs/`.

Built with Claude Code. MIT license.
