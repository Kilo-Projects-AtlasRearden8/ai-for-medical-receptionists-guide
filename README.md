# AI for Medical Receptionists

A beginner manual for medical office receptionists and front-desk staff: scheduling patients, drafting phone scripts, and writing memo templates with free AI. Plain English, step by step, never condescending.

Published by **Asdale Dynamics, LLC** (Indiana, formed October 2026), founded by Dylan Asdale, registered nurse turned AI author of *The Massive AI Manual* and dylanasdale.github.io.

## Who this is for

Medical office receptionists and front-desk staff at small private practices — for example, a three-provider family clinic or a two-dentist dental office. You answer the phone, schedule appointments, check patients in and out, and keep the office running. You do not need an IT department, and you do not need to have used AI before.

## What this is

- Four beginner guides in `docs/`: getting started, phone scripts, memo templates, privacy & safety (~4,500 words total)
- A static HTML site in `site/` you can open in any browser — no installation, no account, no server
- Copy-and-paste prompt templates for any free AI chatbot
- Printable phone script sheet, blank phone-log sheet, and memo planning worksheet
- One rule on every page: **never paste patient names or patient details into an AI chatbot**

Education only. Not medical advice. Not a substitute for HIPAA training or your clinic's policies.

## Usage

Open the manual in your browser:

```bash
# From this folder
open site/index.html        # macOS
xdg-open site/index.html    # Linux
start site/index.html       # Windows
```

Or simply double-click `site/index.html` in your file explorer.

Read the Markdown guides directly:

```bash
cat docs/01-getting-started.md
cat docs/02-phone-scripts.md
cat docs/03-memo-templates.md
cat docs/04-privacy-and-safety.md
```

Run the automated checks:

```bash
npm test
```

Work through the site page by page: Home → Phone Scripts → Memo Templates → Privacy & Safety. Every page has copy-and-paste prompts you can paste into any free AI chatbot.

## The privacy rule (read first)

**Never paste patient names or patient details into an AI chatbot.**

That means no patient names, dates of birth, phone numbers, addresses, insurance numbers, appointment dates or times, medication names tied to a patient, test results, diagnoses, or symptoms. If you would not write it on a postcard and leave it in the break room, do not paste it into an AI tool.

Draft templates with placeholders instead — `[Patient First Name]`, `[Appointment Date]`, `[Clinic Phone Number]` — and fill in real details only on paper or in your clinic's approved scheduling system.

## What is inside

| Folder | Contents |
|--------|----------|
| `docs/` | Four Markdown guides (~4,500 words total) |
| `site/` | Static HTML site: home, phone scripts, memo templates, privacy & safety, plus a printable stylesheet |
| `test/` | Automated link-validation tests (`node --test`) |
| `LICENSE` | MIT License |
| `idea.md` | Step 0 idea record with verdict |
| `STATUS.md` | Build record and verification results |

## Credit

Published by Asdale Dynamics, LLC (Indiana, formed October 2026). Founded by Dylan Asdale, registered nurse turned AI author. Dylan's book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See LICENSE.
