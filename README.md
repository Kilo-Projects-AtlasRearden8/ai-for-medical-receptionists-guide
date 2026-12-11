# AI for Medical Receptionists

A beginner manual for medical office receptionists and front-desk staff: scheduling patients, drafting phone scripts, and writing memo templates with free AI. Plain English, step by step, never condescending.

Published by **Asdale Dynamics, LLC** (Indiana, formed October 2026), founded by Dylan Asdale, registered nurse turned AI author of *The Massive AI Manual* and dylanasdale.github.io.

## What this is

- Four beginner guides in `docs/`: getting started, phone scripts, memo templates, privacy & safety
- A static HTML site in `site/` you can open in any browser, no installation required
- Copy-and-paste prompt templates for free AI chatbots
- Printable phone script sheet, phone-log sheet, and memo planning worksheet
- One rule on every page: **never paste patient names or patient details into an AI chatbot**

Education only. Not medical advice. Not a substitute for HIPAA training or your clinic's policies.

## Usage

Open the manual in your browser:

```bash
# From this folder, open the home page
open site/index.html        # macOS
xdg-open site/index.html    # Linux
start site/index.html       # Windows
```

Or simply double-click `site/index.html` in your file explorer.

Read the guides:

```bash
# Markdown source files
cat docs/01-getting-started.md
cat docs/02-phone-scripts.md
cat docs/03-memo-templates.md
cat docs/04-privacy-and-safety.md
```

Run the automated checks:

```bash
npm test
```

Work through the site page by page: Home &rarr; Phone Scripts &rarr; Memo Templates &rarr; Privacy & Safety. Every page has copy-and-paste prompts you can paste into any free AI chatbot.

## Privacy rule

**Never paste patient names or patient details into an AI chatbot.** Use placeholders like `[Patient First Name]` and `[Appointment Date]` instead. Fill in real details only on paper or in your clinic's approved scheduling system. See `docs/04-privacy-and-safety.md` or `site/privacy-and-safety.html`.

## What is inside

| Folder | Contents |
|--------|----------|
| `docs/` | Four Markdown guides (~4,500 words total) |
| `site/` | Static HTML site: index.html, phone-scripts.html, memo-templates.html, privacy-and-safety.html, style.css |
| `test/` | Automated link-validation tests (`node --test`) |
| `LICENSE` | MIT License |
| `idea.md` | Step 0 idea record with verdict |
| `STATUS.md` | Build record and verification results |

## Credit

Published by Asdale Dynamics, LLC (Indiana, formed October 2026). Founded by Dylan Asdale, registered nurse turned AI author. Dylan's book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See LICENSE.
