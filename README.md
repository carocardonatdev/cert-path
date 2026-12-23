# Cert Path

A personal study site for Microsoft and GitHub certifications. Each certification has its official skill areas, short study notes with knowledge checks, and a question bank you can practise in three ways:

- **Practice**: answer one question at a time and see right away if you were right, with a short explanation in Spanish and a longer one in English.
- **Exam**: timed, with no feedback until the end. You get a score out of 1000, the pass mark, a breakdown by skill area and a review of your mistakes.
- **Review mistakes**: only the questions you got wrong the last time.

Your progress (every answer, every exam attempt and the topics you studied) is saved in a Cloudflare D1 database, so you see the same progress on any device where you sign in. The browser keeps a copy, so the site also works offline and sends what you did when you are back online. Without the database (for example, when you preview the site locally), progress stays in the browser and you can move it with export and import on the Progress page.

Every exam attempt is kept with its questions and your answers. Open **Review** next to an attempt in the exam history to see it again; the site warns you if a question was edited after that attempt.

Certifications included:

| Code | Name | Skill areas | Topics |
|------|------|-------------|--------|
| GH-300 | GitHub Copilot | 6 | 26 (one or more per Microsoft Learn module), 242 questions from 4 sources, exam strategy on the cert page |
| AI-901 | Microsoft Azure AI Fundamentals | 2 | 7 |
| AI-103 | Developing AI Apps and Agents on Azure | 5 | 31 (one per module; notes pending) |
| AI-200 | Developing AI Cloud Solutions on Azure | 4 | 28 (one per module; notes pending) |
| AI-300 | Operationalizing Machine Learning and Generative AI Solutions | 5 | 14 (one per module; notes pending) |
| AI-500 | Designing and Implementing Multi-Agent AI Solutions | 4 | 17 (one per module; notes pending) |

> To continue this project in a new chat with Claude, start from [`docs/CONTEXT.md`](docs/CONTEXT.md). Detailed content notes are in [`docs/PROJECT-NOTES.md`](docs/PROJECT-NOTES.md).

> Not affiliated with Microsoft or GitHub. The questions are practice questions, not real exam questions. Always check the official study guide.

## Run it locally

You need the .NET 10 SDK.

```bash
dotnet run --project src/CertPath.Web
```

Open http://localhost:5100. Other commands:

```bash
dotnet run --project src/CertPath.Web -- validate          # check all content
dotnet run --project src/CertPath.Web -- export --out dist # build the static site
dotnet test                                                 # run the tests
```

## Content

Everything is Markdown under `content/certs/<cert>/`:

```
content/certs/gh-300/
  _cert.md                     exam facts: code, title, passing score, defaults
  questions/                   the question bank, one file per source
    cert-path.md               questions written for this site
    certyiq.md                 questions from another source
    mightybs.md                another source (only questions not already in certyiq.md)
    partner-prep.md            knowledge checks from the Microsoft Partner prep decks
  responsible-ai/
    _domain.md                 skill area: title, weight, order
    responsible-ai-principles.md   a topic with notes and a knowledge check
```

### Topic front matter

```markdown
---
title: Copilot in the cloud
order: 7
summary: One line shown in the topic list.
module: Accelerate development with Copilot in the cloud (Part 2, module 2)   # optional
module-url: https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/   # optional
---
```

`module` and `module-url` show which Microsoft Learn module the topic covers, on the topic page and in the topic list.

### Question sources

Each file in `questions/` is one source. On the practice page you choose which sources to use. A file starts with optional front matter:

```markdown
---
title: CertyIQ PDF          # name shown on the practice page
description: Unofficial PDF, answers checked against the docs.
order: 2                    # position in the list
---
```

To add questions from a new source, create a new file such as `questions/my-new-source.md`. The file name is the source id: keep it once you have practised with it. Files whose name starts with `_` are not loaded (use them for notes).

Question ids must be unique across all the files of a certification; `validate` tells you which file already uses an id. Use a prefix per source, such as `cp-1` or `pdf-1`. Do not reuse the id of a deleted question: your answers are saved by id.

If you edit the text, options or answer of a question, the site sees it as a new version. Your earlier answers stay, and the review of an old exam attempt marks that question as edited.

### Add a question

Add a block to a file in `questions/`:

````markdown
## 13
domain: copilot-features
Which file gives Copilot repository-wide instructions?

- A. .github/copilot-instructions.md
- B. CODEOWNERS

answer: A
es: Explicación corta en español.
en: Longer explanation in English: why A is right and why the others are wrong.
note: Optional, for example "This changed in 2026".
source: Optional, where the question comes from.
````

- The id after `##` must be unique in the certification.
- `domain` is the skill area folder name. It is optional but needed for the breakdown by skill area.
- For several right answers, write `answer: A, C`.
- The question text and options can use Markdown, including code blocks.

### Add a knowledge check to a topic

````markdown
```quiz
? What does the public code filter compare suggestions with?
- Your private repositories
+ Public code on GitHub
- The audit log
```
````

Use `+` for the right option (or options).

### Add a certification

Create `content/certs/<code>/_cert.md`, one folder per skill area with `_domain.md`, the topics, and a `questions/` folder. The site picks it up automatically.

Run `validate` after every change: it reports the file and the question with any problem.

## Deploy

The site is a static export served by Cloudflare Workers:

- Build command: `bash scripts/cloudflare-build.sh`
- Deploy command: `npx wrangler deploy`
- Branch: `main`

GitHub Actions builds, tests and validates every push.

The Worker in `worker/index.js` answers `/api/*` (progress); every other path is a static file from `dist/`.

### Progress database (one time)

Do these steps once, in this order. Until step 2 is done, the deploy fails because `wrangler.jsonc` has no database id.

1. **Create the database.** In the Cloudflare dashboard: Storage & Databases > D1 SQL Database > Create, name `cert-path`. Or run `npx wrangler d1 create cert-path`.
2. **Connect it.** Copy the database id and paste it in `wrangler.jsonc` in place of `PASTE-YOUR-D1-DATABASE-ID`. Commit and push.
3. **Create the tables.** Open the database > Console, paste the content of `migrations/0001_initial.sql` and run it. Or run `npx wrangler d1 migrations apply cert-path --remote`.
4. **Protect the site with Cloudflare Access.** Workers & Pages > `cert-path` > Settings > Domains & Routes > `workers.dev` > Enable Cloudflare Access. Then in Zero Trust > Access > Applications, open the new application and set the policy to allow only your email.
5. **Tell the Worker about Access.** In the same application, copy the **Application Audience (AUD) tag**. Your team domain (`https://<team>.cloudflareaccess.com`) is shown in Zero Trust > Settings. Put both in `vars` in `wrangler.jsonc` (`ACCESS_TEAM_DOMAIN`, `ACCESS_AUD`). Optionally put your email in `ALLOWED_EMAILS`. These values are not secrets. Commit and push.
6. **Bring your browser progress.** Open the site, sign in, and go to Progress. The first time, progress saved in that browser is added to your account automatically if the account is empty; otherwise use **Add this browser's progress to my account**.

Check: the footer says "Progress saved to your account (your email)". **Download full backup** on the Progress page gives you every answer and attempt as JSON.

When a later change adds a file in `migrations/`, run it the same way as step 3.

### Run the API on your computer

```bash
dotnet run --project src/CertPath.Web -- export --out dist
copy .dev.vars.example .dev.vars          # then put your email in DEV_USER
npx wrangler d1 migrations apply cert-path --local
npx wrangler dev
```

`wrangler dev` uses a local copy of the database, not the real one. `DEV_USER` skips Access and only works locally; never set it in Cloudflare.
