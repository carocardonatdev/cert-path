---
title: Copilot on GitHub.com
order: 3
summary: Copilot in repositories, issues, pull requests and discussions, cloud sessions, PR summaries, code review and explaining GitHub Actions errors.
module: GitHub Copilot Across Environments, unit 4 (Part 1, module 6)
module-url: https://learn.microsoft.com/en-us/training/modules/github-copilot-across-environments/
---
## What the exam asks

- Use Copilot for pull request summaries, code review and coding assistance on GitHub.com.

## Where Copilot appears on GitHub.com

| Area | What it helps with |
|---|---|
| Repository pages | Explaining code, documentation and project structure |
| Issues and pull requests | Summaries, solutions, draft responses |
| Discussions | Responses and technical insights |
| Code review | Analysing changes and suggesting improvements |

## Cloud sessions

Start a session from the **Copilot page** or a repository's **Agents tab**. You can ask about code or start code changes. Sessions run in the **background** and can continue on GitHub Mobile, Copilot CLI, the Copilot app and VS Code.

## What you can do

**Repository exploration:** explain code, files or the whole repository; get a project overview; create or improve README and API docs.

**Pull requests:**

- **PR summary:** in the PR description field, select **Copilot actions** (the Copilot icon), then **Summary**.
- **Review suggestions** before the formal review.
- **Watch and fix** (in the merge box): Copilot fixes **failed workflows** and **merge conflicts** on the PR.
- Suggest documentation updates (README, changelog) from the changes.

**Issues:** break a problem into tasks, brainstorm solutions, write reproduction steps.

**Code review:** request **Copilot** as a reviewer. It posts an **overview comment** with its assessment (for example *Changes recommended*), the open findings and their **severity**, and the **review effort level** it used, plus comments on the relevant lines.

**Cost of code review:** it uses **AI credits** for the model and **GitHub Actions runners** for its agentic work (gathering context, running tools). Runner minutes come from your included Actions usage in **private** repositories and are **free in public** repositories.

## Explain GitHub Actions errors

Open the failed workflow run and select **Explain error** at the top of the page. In a pull request, open the menu next to the failed check in the merge box and select **Explain error**. Copilot Chat opens with the root cause (from the logs) and how to fix it.

## Watch out

- PR summary lives in the **description field** under **Copilot actions**, not in the Files tab.
- **Watch and fix** handles failed workflows and merge conflicts; **Explain error** explains a failed run.
- Copilot code review needs **Actions runners**, so it can use Actions minutes in private repositories.

## Official docs

- [Creating a pull request summary with GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/copilot-for-github-tasks/create-a-pr-summary)
- [Using GitHub Copilot code review](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/use-code-review)
- [Asking GitHub Copilot questions in GitHub](https://docs.github.com/en/copilot/how-tos/copilot-on-github/chat-with-copilot/chat-in-github)

```quiz
? Where do you generate a pull request summary with Copilot on GitHub.com?
+ In the PR description field, under Copilot actions, then Summary
- In the Files changed tab, under Review
- In the repository Settings
> The Copilot actions icon in the description field header has the Summary option.

? A workflow run failed. How do you get Copilot to explain it?
- Request Copilot as a reviewer
+ Select Explain error on the failed run (or next to the failed check in the merge box)
- Run /fix in the terminal
> Explain error opens Copilot Chat with the cause and how to fix it.

? What does Copilot code review use besides AI credits?
+ GitHub Actions runners
- Codespaces hours
- Git LFS storage
> Agentic review uses Actions runners: included minutes in private repositories, free in public ones.

? What does Watch and fix do?
- Watches the repository for new stars
+ Fixes failed workflows and merge conflicts on the pull request
- Adds Copilot as a required reviewer
> Select Watch and fix in the merge box and Copilot works on failing workflows and conflicts.
```
