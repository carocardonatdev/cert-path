---
title: Copilot Spaces
order: 10
summary: What a Space is and when to use it instead of Chat, creating one, sources and instructions, sharing roles and permissions, governance, and do's and don'ts.
module: Introduction to Copilot Spaces (Part 1, module 4)
module-url: https://learn.microsoft.com/en-us/training/modules/introduction-copilot-spaces/
---
## What the exam asks

- Explain what Spaces are and when to use them instead of general Copilot Chat.
- Create, configure and improve a Space with targeted context and instructions.
- Get grounded answers within model context limits.

## What a Space is

A **curated set of context** that Copilot uses to answer: repositories, files, issues, pull requests and your own **free-text instructions**. Select **Start chat** next to the Space, or attach the Space to a Copilot Chat conversation.

It works with **any Copilot plan, including Free**.

**Spaces vs general Chat:** Spaces trade **breadth for depth**. Narrow context gives **consistent, reproducible, grounded** answers; broad chat finds more but is less precise.

**Use a Space for** a tightly scoped topic: one service, a runbook or playbook, a known dataset, onboarding.

## Create one

1. On GitHub.com open Copilot, select **Spaces** in the sidebar, then **Create space**.
2. Enter the **Space name**.
3. Choose the **Owner**: you or an **organization** (organization Spaces can be shared with GitHub's permission model).
4. **Create space**. Optionally add a **description**: it does **not** change Copilot's answers, it only helps people understand the Space.

## Two kinds of context

**Instructions:** what Copilot should focus on, its areas of expertise, the tasks to help with and what to avoid. Goals ("Summarize the onboarding process"), style ("Write in a formal tone") and canonical examples ("Sample output should look like…"). Keep them brief and actionable; edit them any time.

**Sources** (**Add sources**):

- **Repositories, files and folders** from GitHub.
- **Links** to GitHub files, issues and pull requests.
- **Uploads** from your machine: images, text, rich documents, spreadsheets.
- **Text content**: transcripts, notes.

Linked files follow the **default (main) branch**, so the Space stays up to date. **Order matters**: lead with the most important sources.

## Sharing and security

- Choose a **role** for each person or team: **Viewer**, **Editor** or **Admin**.
- Share by **link**; use organization browsing or catalogs where available.
- **A Space grants no new access.** It only shows content each viewer is already allowed to see. Private repository content appears only for users with permission.
- For branch-specific or historical content, link only the right files, add a short example in text, or attach a text file with that exact content.

## Governance checklist

- **One job per Space** and a clear name ("ServiceName—Onboarding Helper").
- A 1–2 sentence description: scope, audience, expected output; tags for search.
- A short **"How to use this Space"** note at the top of the instructions and **1–3 canonical examples** of good output.
- An **owner** and a **review cadence** (monthly or per release): validate links, test 2–3 prompts, update examples, prune noisy sources, confirm visibility.
- Check access with a **non-owner**.
- When it grows beyond one job, **split** it.

## Do's and don'ts

| Do | Don't |
|---|---|
| Keep questions scoped to the attached sources | **@-mention people**: mentions do not notify anyone |
| One task or domain per Space; reuse its terms | Expect it to find content you did not add |
| Ask for runnable, verifiable output and references to sources | Let it sprawl past **model context limits** (on size warnings, reduce sources or split) |
| When answers drift: tighten instructions, add 1–3 examples, prune sources | **Paste sensitive data** into free-text notes (link files in repositories instead) |
| Link version-controlled files and put the most important first | |

## Watch out

- The **description does not affect answers**; instructions and sources do.
- Spaces **inherit** GitHub permissions; they never widen access.
- Linked files reflect the **default branch**, not a specific commit.
- Copilot does **not** look outside the sources in the Space.

## Official docs

- [About GitHub Copilot Spaces](https://docs.github.com/en/copilot/concepts/prompting-and-context/spaces)
- [Creating GitHub Copilot Spaces](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/copilot-spaces/create-copilot-spaces)

```quiz
? When is a Space a better choice than general Copilot Chat?
+ When you want consistent, grounded answers on a tightly scoped topic, such as one service's runbook
- When you want the broadest possible discovery across all of GitHub
- When you want Copilot to ignore your repositories
> Spaces trade breadth for depth: narrow, curated context gives predictable answers.

? A Space links to a private repository. A teammate without access to that repository asks a question. What happens?
- The Space gives them temporary access
+ They do not see that repository's content reflected in answers
- The question fails for everyone
> Spaces follow GitHub permissions and never grant new access.

? Which change affects Copilot's answers in a Space?
- Editing the description
+ Editing the instructions or the sources
- Renaming the Space
> The description only helps people understand the Space.

? Which roles can you give when you share a Space?
+ Viewer, Editor or Admin
- Read, Triage or Maintain
- Owner only
> You choose a role for each person or team you share it with.

? Answers in your Space get worse and you see size warnings. What should you do?
- Add more sources so it has more information
+ Reduce sources or split it into smaller Spaces
- @-mention the owner in the Space
> Model context limits apply; keep Spaces small and focused. @-mentions do not notify anyone.

? Which plans can use Copilot Spaces?
- Only Copilot Enterprise
+ Any Copilot plan, including Copilot Free
- Only organization plans
> The module's prerequisites list any Copilot plan, including Free.
```
