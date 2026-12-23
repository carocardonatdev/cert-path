# Project notes

Detailed notes on the content and the code. For a new session, start with `docs/CONTEXT.md`.

## What it is

Cert Path: a .NET 10 static site to study certifications (GH-300 and AI-901 so far). Same stack and design as Senior .NET Handbook and English Path (indigo `#4338ca`, Inter, cards).

- Local folder: `D:\carolina\Interview\cert-path`
- Repo: `cert-path` on the personal GitHub account (`carocardonatdev`)
- Hosting: Cloudflare Worker `cert-path`, connected to the repo

## How it works

- `src/CertPath.Core`: models (`Cert`, `Domain`, `Topic`, `Question`), `ContentLoader`, `QuestionParser`, quiz widget validation, Markdown rendering (Markdig, raw HTML off).
- `src/CertPath.Web`: Blazor static SSR. Commands: `validate`, `export --out dist`, run (port 5100).
  - Pages: home, cert page, topic page, practice (`/certs/<cert>/practice/`), progress.
  - `/certs/<cert>/questions.json` is the data the practice page loads.
- `wwwroot/js/site.js`: everything interactive (knowledge checks, practice/exam/mistakes engine, timer, history, attempt review, export/import, sync). `localStorage` keys: `cert-path:v1` (local copy of the progress), `cert-path:outbox` (events not yet sent), `cert-path:import-id` (browser progress already uploaded).
- Progress database (added December 22, 2026): Cloudflare D1 `cert-path`, binding `DB`, schema in `migrations/0001_initial.sql`. Tables: `answers` (one row per answer, with question version, source, mode and session), `question_stats` (totals per question), `exams` and `exam_items` (each attempt with its questions, answers and flags), `topics`, `imports`.
- `worker/index.js`: the API, no npm dependencies. Routes: `GET /api/state`, `POST /api/events`, `GET /api/exams/:id`, `POST /api/import`, `GET /api/export`. Checks the Cloudflare Access token (`cf-access-jwt-assertion`, RS256, `iss` = `ACCESS_TEAM_DOMAIN`, `aud` = `ACCESS_AUD`); the user is the token email. Without those vars it answers 503 and the site stays browser-only. `DEV_USER` in `.dev.vars` is for local `wrangler dev` only.
- Sync: offline first. Each answer, finished exam or studied topic is saved locally and queued as an event with its own id; the server ignores ids it already has, so nothing counts twice. Exam answers travel inside the exam event. On load the site sends the queue, then replaces the local copy with the server state.
- Setup steps for D1 and Access are in the README, under Deploy. Status: code done and tested locally with `wrangler dev` and a test Access key; the Cloudflare steps are pending (Carolina).
- Question sources: each file in `content/certs/<cert>/questions/` is a source (`QuestionSet`, slug = file name). Ids are unique per certification across files. Each question has a version (hash of text, options and answer) saved with every answer.
- Exam score: correct / total × 1000, compared with `passing-score` in `_cert.md`. A multiple-answer question counts as right only when all the right options and no others are chosen.

## Content status

- GH-300: 6 skill areas (study guide, skills measured as of August 7, 2026) and 26 topics. Every module of the two learning paths (GitHub Copilot Fundamentals part 1: 9 modules; part 2: 6 modules) was read unit by unit in December 2026 and has at least one topic; each topic has `module` and `module-url` front matter. The study map table is in `content/certs/gh-300/_cert.md`. Two topics are study-guide only: validate-and-operate and context-and-custom-instructions. 12 sample questions written by Claude (`questions/cert-path.md`).
- Topic layout per module: M1 responsible-ai-principles; M2 getting-started; M3 prompt-engineering-foundations, prompt-flow-and-data, llms-and-limitations; M4 copilot-spaces; M5 advanced-chat-features; M6 ide-completions-and-chat, copilot-on-github-com, copilot-cli-and-app; M7 plans-and-administration, contractual-protections-and-public-code, content-exclusions, troubleshooting; M8 developer-use-cases, sdlc-and-measuring-impact; M9 unit-tests-generate, unit-tests-plan-and-fix; P2-M1 agent-mode; P2-M2 copilot-in-the-cloud, cloud-agent-security-and-setup; P2-M3 mcp-server; P2-M4 code-review; P2-M5/6 copilot-with-javascript-and-python.
- AI-901: 2 skill areas and 7 topics (skills measured as of April 15, 2026). 6 sample questions.
- GH-300 question bank: 192 questions. cp-1 to cp-12 written for the site (`questions/cert-path.md`); pdf-1 to pdf-180 (`questions/certyiq.md`) imported on December 22, 2026 from the unofficial CertyIQ GH-300 PDF (exact question and option text, every one tagged with a domain, with `es` and `en` explanations written for the site). The PDF itself is not in the repository.
- 15 PDF answers were corrected because they contradict the official docs or other questions in the same PDF: 7, 9, 40, 46, 52, 64, 84, 85, 86, 95, 96, 109, 125, 144, 155. Each has a `note:` and its `source:` says what the PDF marked. Questions about retired or renamed features (knowledge bases, the gh copilot CLI extension, Copilot Individual, IP indemnity and the public code filter) have a `note:` too.
- December 23, 2026: MightyBS GH-300 Practice Question Bank (117 questions, with its own answers and explanations) compared with the bank. 111 were duplicates of CertyIQ questions; 6 new ones were added in `questions/mightybs.md` with explanations written for the site. Its answers confirmed most CertyIQ corrections; pdf-31 and pdf-27 were changed after checking the docs, and pdf-9, pdf-60, pdf-89 and pdf-87 got notes naming the other choice.
- December 23, 2026: the two Microsoft Partner GH-300 decks (Tech Prep Session and Exam Prep) were reviewed. Their 44 knowledge checks are in `questions/partner-prep.md`, and their tips (keyword cues, confused pairs, key numbers, roles, traps) are summarized in the "Exam strategy" section of `content/certs/gh-300/_cert.md`, corrected where the current docs differ.
- The PDF repeats many questions with the options in another order (117 to 176 mostly repeat earlier ones); the notes say "Repeat of question N".

## Next certifications (structure only)

Carolina's path after GH-300 and AI-901: AI-103 (apps and agents, 4-day course), AI-200 (AI cloud, 5 days), AI-300 (MLOps, 4 days), AI-500 (multi-agent, expert, 4 days).

- Added December 22, 2026. Skill areas come from each official study guide; modules come from the learning paths of each instructor-led course (AI-103T00, AI-200T00, AI-300T00, AI-500T00), read from the Microsoft Learn catalog.
- 90 modules in total (AI-103: 4 paths, 31 modules; AI-200: 9 paths, 28; AI-300: 2 paths, 14; AI-500: 4 paths, 17). Each module has a topic with `module` and `module-url`, its units and the objectives of its skill area. Each `_cert.md` has the study map.
- Pending for each one: notes, traps and knowledge checks per topic (same format as GH-300), and practice questions in `questions/` (one file per source; see `questions/_README.md`).
- The generator used to build these files is not in the repository; edit the Markdown files directly from now on.

## Things to remember

- The GH-300 study guide lists "GitHub Copilot features (25–30%)" twice; the site uses the six areas that have objectives.
- Doc links were checked in December 2026. GitHub docs use canonical `/en/...` paths.
- Tests in `tests/CertPath.Tests` (xUnit): question parser, question sources and versions, repository content.
- More questions from other sources: Carolina plans to add them; one new file per source in `questions/`.
- Git: local config only (never `--global`); do not touch company credentials.
