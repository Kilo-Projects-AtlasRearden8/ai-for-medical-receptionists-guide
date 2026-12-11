# STATUS

## What was built

A beginner manual for medical office receptionists and front-desk staff: scheduling patients, drafting phone scripts, and writing memo templates with free AI. Published by Asdale Dynamics, LLC (Indiana, formed October 2026), founded by Dylan Asdale, registered nurse turned AI author of *The Massive AI Manual* and dylanasdale.github.io.

Files:

- `idea.md` — Step 0 idea record: Problem, Who, Today, Alternatives, Why this wins, VERDICT: BUILD
- `docs/01-getting-started.md` — Getting started with free AI, first copy-and-paste prompt, saving templates
- `docs/02-phone-scripts.md` — Four phone script prompts (reminder, new patient welcome, prescription refill, urgent message), printable phone script sheet, blank phone-log sheet
- `docs/03-memo-templates.md` — Four memo prompts (schedule change, phone etiquette, closure/holiday, new staff welcome), printable memo planning worksheet
- `docs/04-privacy-and-safety.md` — Privacy rule (never paste patient names/details), what to do on accidental paste, emergency rule, education-only disclaimer
- `site/index.html`, `site/phone-scripts.html`, `site/memo-templates.html`, `site/privacy-and-safety.html`, `site/quick-reference.html` — static HTML site with working local links and cross-linked navigation
- `site/style.css` — simple printable-friendly stylesheet
- `README.md` — Usage section with copy-paste commands, credit to Asdale Dynamics, LLC
- `LICENSE` — MIT License, copyright line exactly "Copyright (c) 2026 Asdale Dynamics, LLC"
- `package.json` — test script: `node --test`
- `test/site-links.test.js` — automated offline tests: every internal link resolves, navigation connects all pages, CSS linked, Asdale credit present, docs state privacy rule
- `STATUS.md` — this file

## How to run it

Open the manual in any browser (no install, no server):

```bash
open site/index.html        # macOS
xdg-open site/index.html    # Linux
start site/index.html       # Windows
```

Or simply double-click `site/index.html` in your file explorer.

Read the Markdown guides directly in `docs/`, or print the worksheets and quick-reference card from the site pages.

Run the automated checks:

```bash
npm test
```

Every page includes copy-and-paste prompts for a free AI chatbot. The privacy rule applies on every page: never paste patient names or patient details into an AI chatbot.

## Verification results

- `npm test` (`node --test`): 9 tests, 9 pass, 0 fail. No network required; no dependencies beyond Node.js.
- Docs word count: 4,582 words across 4 docs (requirement: 3+ docs, 3000+ words).
- All local links in the HTML site resolve to existing files (verified by the test suite).
- Every page cross-links to every other page (verified by the test suite).
- README.md has a Usage section with copy-paste commands.
- No TODO/FIXME/stub/placeholder content; all "placeholder" mentions are intentional template-variable guidance.
- No secrets, API keys, or personal data in any file.
- No `.github/workflows` files. Nothing pushed; no remote repo created.
- LICENSE copyright line verified exactly: "Copyright (c) 2026 Asdale Dynamics, LLC".
- README credits Asdale Dynamics, LLC.
- Git initialized and committed as existing identity (Dylan Asdale), no co-author trailers.

## Known gaps

- The HTML site is a rendering of the Markdown docs; full step-by-step text lives in `docs/`.
- Word count targets are met but the manual is intentionally small in scope (one role: medical receptionist, one setting: small private practice).
- No automated spellcheck or HTML validation is included; proofreading before printing is recommended per the manual's own advice.
