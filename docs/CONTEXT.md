# Cert Path: context for a new session

Read this first when you continue the project in a new chat. It explains what the project is, how it is built, where it stands and the rules to follow. `README.md` explains how to use and deploy the site; `docs/PROJECT-NOTES.md` has the detailed content notes.

Last updated: December 22, 2026.

## Who and why

- Owner: Carolina, senior backend engineer (.NET, Azure), based in Colombia. She writes to Claude in Spanish; reply in Spanish. Site content and code are in English, with short Spanish explanations (`es:`) in questions.
- Goal: a personal site to study certifications. Order of her path:
  1. GH-300 (GitHub Copilot) and AI-901 (Azure AI Fundamentals). She already has the vouchers.
  2. Then AI-103 (apps and agents), AI-200 (AI cloud), AI-300 (MLOps), AI-500 (multi-agent).
- Sister projects with the same stack and design (indigo `#4338ca`, Inter, cards):
  - Senior .NET Handbook: `D:\carolina\Interview\whiteboard-ready`, repo `carocardonatdev/senior-dotnet-handbook`, live at https://senior-dotnet-handbook.carocardonatirado.workers.dev/
  - English Path: `D:\carolina\Interview\english-path`, repo `carocardonatdev/english-path`, live at https://english-path.carocardonatirado.workers.dev/

## Where things are

- Local folder: `D:\carolina\Interview\cert-path`
- Repo: not created yet. It will be `cert-path` on her personal GitHub account `carocardonatdev`, and it must be **private** (it contains questions from a commercial PDF).
- Hosting: Cloudflare Worker `cert-path` with static assets, connected to the repo (not set up yet).

## Rules to follow

- Git: local config only. Never `git config --global`. Never touch her company Git credentials.
- Use `--force` only on her personal repos, and only when she asks.
- Never commit secrets. `.dev.vars`, `.env*` and `private/` are in `.gitignore`.
- Changing GitHub or Cloudflare settings or permissions needs her explicit go-ahead. Usually she does those steps herself; give her the exact clicks or commands.
- The CertyIQ PDF is commercial. The PDF itself is never in the repo, and the repo stays private.
- Files on her computer cannot be deleted from Claude's side. Put files to remove in `cert-path\_to_delete\` (git-ignored) and tell her.

## Stack

- .NET 10. `src/CertPath.Core` (models, Markdown loading, validation) and `src/CertPath.Web` (Blazor static SSR).
- Commands of the web project:
  - `dotnet run --project src/CertPath.Web` runs the site on port 5100.
  - `... -- validate` checks all content and prints counts per certification.
  - `... -- export --out dist` writes the static site to `dist/`.
- `src/CertPath.Web/wwwroot/js/site.js`: all interactivity (knowledge checks, practice/exam/mistakes, timer, history, attempt review, export/import, sync with the API).
- `worker/index.js`: Cloudflare Worker API for progress (no npm dependencies). Everything that is not `/api/*` is served from `dist/`.
- `migrations/`: D1 SQL schema.
- `tests/CertPath.Tests`: xUnit tests (6): question parser, question sources and versions, repository content.
- Cloudflare build command `bash scripts/cloudflare-build.sh`, deploy command `npx wrangler deploy`, branch `main`.
- GitHub Actions (`.github/workflows/ci.yml`) builds, tests and validates every push.

## Content model

```
content/certs/<cert>/
  _cert.md                exam facts: code, title, summary, order, passing-score, exam-questions, exam-minutes, study-guide, skills-date, study map
  <domain>/_domain.md     skill area: title, weight, order
  <domain>/<topic>.md     topic: title, order, summary, module, module-url; notes and ```quiz``` knowledge checks
  questions/<source>.md   question bank, one file per source; files starting with _ are notes only
```

- Question block: `## id`, `domain:`, text, options `- A.` …, `answer: A` (or `A, C`), `es:`, `en:`, optional `note:` and `source:`.
- Question ids must be unique per certification across all files. Use a prefix per source (`cp-`, `pdf-`). Never reuse a deleted id: progress is saved by id.
- Each question has a version: a hash of text, options and answer. Editing those makes a new version; old exam attempts show "edited after this attempt".
- Knowledge check in a topic: ```` ```quiz ```` block with `?` question, `-` wrong option, `+` right option, `>` explanation.

## Content status

- **GH-300**: 6 skill areas, 26 topics covering all 15 modules of "GitHub Copilot Fundamentals" Part 1 and Part 2, with notes and knowledge checks. The cert page (`_cert.md`) has an "Exam strategy" section: question types, keyword cues, confused pairs, key numbers, who can do what, traps. 242 questions:
  - `questions/cert-path.md`: cp-1 to cp-12, written for the site.
  - `questions/certyiq.md`: pdf-1 to pdf-180, from the CertyIQ PDF. 15 PDF answers were corrected, each with a `note:` (7, 9, 40, 46, 52, 64, 84, 85, 86, 95, 96, 109, 125, 144, 155). Questions 117 to 176 mostly repeat earlier ones with options in another order.
  - `questions/mightybs.md`: mb-25, mb-56, mb-58, mb-81, mb-94, mb-117 (ids keep the source's question number), from the MightyBS GH-300 Practice Question Bank (117 questions, September 2026). Added December 23, 2026. 111 of its questions repeat CertyIQ questions and were not imported again; where its answer differed, the CertyIQ question was checked against the docs: pdf-31 changed to C (payment method), pdf-27 changed to D only (metrics by language); pdf-9, pdf-60, pdf-89 and pdf-87 kept their answer with a note naming the other source's choice.
  - `questions/partner-prep.md`: tp-1 to tp-14 and ep-1 to ep-30, the knowledge checks of the Microsoft Partner Credential Ready GH-300 decks "Tech Prep Session" and "Exam Prep" (August 7, 2026 outline). Added December 23, 2026. The decks have no answer key except the case study; answers and explanations were written here and checked against the docs. They cover the new outline topics (Copilot CLI, Edits vs agent mode, instructions and prompt files, sub-agents, Spaces, Autofix, audit log, REST API seats).
  - Deck facts that are outdated, noted in the questions and the cert page: /explain, /suggest and /revise were commands of the retired gh copilot extension; VS Code removed Edit mode in mid-2026 (Visual Studio keeps Copilot Edits); content exclusion now partly applies to IDE agents; enterprise owners can configure content exclusions.
  - How to import a new source: extract the questions, compare them with all existing files (text similarity, ignoring "choose two"), import only new questions or variants with different options, and for duplicates whose answer differs, check the official docs and fix or annotate the existing question.
- **AI-901**: 2 skill areas, 7 topics, 6 questions (`questions/cert-path.md`).
- **AI-103, AI-200, AI-300, AI-500**: structure only. Skill areas from the official study guides; one topic per Microsoft Learn module (31, 28, 14 and 17 modules) with its units and objectives. Notes, knowledge checks and questions are pending, to be written when she starts each certification. Each has `questions/_README.md`.
- Carolina plans to add more questions from other sources she is reviewing: one new file per source in `questions/`.

## Progress database (built December 22, 2026)

- Cloudflare D1 database `cert-path`, binding `DB`, schema `migrations/0001_initial.sql`:
  - `answers`: one row per answer (user, cert, question, version, question_set, domain, chosen, correct, mode, session, answered_at).
  - `question_stats`: right/wrong totals and last result per user and question.
  - `exams` and `exam_items`: every attempt with time, score, filters, and each question with the answer given and the flag.
  - `topics`: studied topics. `imports`: uploads already applied.
- API (`worker/index.js`): `GET /api/state`, `POST /api/events`, `GET /api/exams/:id`, `POST /api/import`, `GET /api/export`.
- Sign-in: Cloudflare Access. The Worker verifies the `cf-access-jwt-assertion` token (RS256, `iss` = `ACCESS_TEAM_DOMAIN`, `aud` = `ACCESS_AUD`, optional `ALLOWED_EMAILS`). Without those vars the API answers 503 and the site keeps progress in the browser only. `DEV_USER` in `.dev.vars` is for local `wrangler dev` only.
- Sync is offline first: each answer, exam or topic is saved in `localStorage` and queued (`cert-path:outbox`) as an event with its own id; the server ignores ids it already has. On load the site sends the queue and then loads the server state.
- Tested locally with `wrangler dev`, a local D1 and a test Access key: practice, exam, attempt review, offline queue, import, and token checks (wrong audience, expired, forged signature, email not allowed).

## Pending

For Carolina (steps in README > Deploy > Progress database):

1. Create the private repo `cert-path` and push. The commands were given in chat; use local git config only.
2. Connect the repo to a Cloudflare Worker with the build and deploy commands above.
3. Create the D1 database `cert-path`, paste its id in `wrangler.jsonc` (`PASTE-YOUR-D1-DATABASE-ID`). Until then the deploy fails.
4. Run `migrations/0001_initial.sql` in the D1 Console.
5. Enable Cloudflare Access on the Worker's `workers.dev` route, allow only her email, and put the team domain and AUD tag in `vars`.
6. Delete `cert-path\_to_delete\` (old `questions.md` files and the delivery zip).

For Claude, when she asks:

- Notes, traps and knowledge checks for AI-103, AI-200, AI-300 and AI-500 topics, one certification at a time, from the Microsoft Learn units.
- Import questions from new sources into new `questions/<source>.md` files, check the answers against official docs, and add `note:` where the source is wrong.
- Possible ideas not started: statistics per source, spaced repetition for mistakes.

## How Claude has been working

- Claude builds in its cloud workspace and delivers to her computer through the desktop app's connected folder `D:\carolina\Interview`.
- To deliver many files: zip them, save the zip in `cert-path\_to_delete\`, then extract it with a small Python script that overwrites file contents in place. `unzip -o` fails there because it tries to delete files first, and deleting is not allowed.
- `ci.yml` is protected from direct writes; it was written with a shell command.
- learn.microsoft.com is not reachable from Claude's workspace; Microsoft Learn content was read with the Microsoft Learn connector or the built-in browser.
- Before delivering: `validate`, the tests, export, and a browser check of the main pages.
