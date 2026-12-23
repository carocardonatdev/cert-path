---
code: GH-300
title: GitHub Copilot
summary: Use GitHub Copilot responsibly and productively, from the IDE and CLI to organization policies and privacy.
order: 1
icon: github
passing-score: 700
exam-questions: 60
exam-minutes: 100
skills-date: August 7, 2026
study-guide: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-300
---
## Key facts

- **Passing score:** 700 out of 1000 (scaled).
- **Skills measured:** updated on August 7, 2026. The official study guide lists "GitHub Copilot features (25–30%)" twice; the content here follows the six skill areas that have objectives.
- **Preview features** can appear if they are commonly used, but most questions cover generally available features.
- The number of questions and minutes in **Practice exam** are only defaults for practice: change them in the setup.

## Official training

- [GitHub Copilot Fundamentals, part 1](https://learn.microsoft.com/en-us/training/paths/copilot/)
- [GitHub Copilot Fundamentals, part 2](https://learn.microsoft.com/en-us/training/paths/gh-copilot-2/)
- [Exam sandbox](https://GHCertDemo.starttest.com): try the exam interface before the real exam.
- [GitHub Copilot documentation](https://docs.github.com/en/copilot)

## Study map: Microsoft Learn modules

Every module of the two official learning paths has a topic here. Study in this order (it follows the learning paths); each topic says which module it comes from.

**GitHub Copilot Fundamentals, part 1**

| # | Module | Topics |
|---|---|---|
| 1 | Responsible AI with GitHub Copilot | [Responsible AI principles](certs/gh-300/responsible-ai/responsible-ai-principles/) |
| 2 | Introduction to GitHub Copilot | [Introduction to GitHub Copilot](certs/gh-300/copilot-features/getting-started/) |
| 3 | Introduction to prompt engineering | [Prompt engineering foundations](certs/gh-300/prompt-engineering/prompt-engineering-foundations/), [Prompt process flow and data](certs/gh-300/data-and-architecture/prompt-flow-and-data/), [LLMs and limitations](certs/gh-300/data-and-architecture/llms-and-limitations/) |
| 4 | Introduction to Copilot Spaces | [Copilot Spaces](certs/gh-300/copilot-features/copilot-spaces/) |
| 5 | Using advanced GitHub Copilot features | [Advanced Copilot features](certs/gh-300/copilot-features/advanced-chat-features/) |
| 6 | Copilot across environments | [Completion and Chat in the IDE](certs/gh-300/copilot-features/ide-completions-and-chat/), [Copilot on GitHub.com](certs/gh-300/copilot-features/copilot-on-github-com/), [Copilot CLI and the Copilot app](certs/gh-300/copilot-features/copilot-cli-and-app/) |
| 7 | Management and customization | [Plans and administration](certs/gh-300/copilot-features/plans-and-administration/), [Contractual protections and public code](certs/gh-300/privacy-and-safeguards/contractual-protections-and-public-code/), [Content exclusions](certs/gh-300/privacy-and-safeguards/content-exclusions/), [Troubleshooting](certs/gh-300/privacy-and-safeguards/troubleshooting/) |
| 8 | Developer use cases for AI | [Developer use cases](certs/gh-300/productivity/developer-use-cases/), [SDLC and measuring impact](certs/gh-300/productivity/sdlc-and-measuring-impact/) |
| 9 | Develop unit tests | [Set up and generate tests](certs/gh-300/productivity/unit-tests-generate/), [Plan, automate and fix tests](certs/gh-300/productivity/unit-tests-plan-and-fix/) |

**GitHub Copilot Fundamentals, part 2**

| # | Module | Topics |
|---|---|---|
| 1 | Building applications with agent mode | [Agent mode](certs/gh-300/copilot-features/agent-mode/) |
| 2 | Copilot in the cloud | [Copilot in the cloud](certs/gh-300/copilot-features/copilot-in-the-cloud/), [Security, setup and responsible use](certs/gh-300/copilot-features/cloud-agent-security-and-setup/) |
| 3 | Introduction to MCP Server | [MCP and the GitHub MCP Server](certs/gh-300/copilot-features/mcp-server/) |
| 4 | Code reviews and pull requests | [Code review and pull requests](certs/gh-300/copilot-features/code-review/) |
| 5–6 | Copilot with JavaScript and with Python | [Copilot with JavaScript and Python](certs/gh-300/productivity/copilot-with-javascript-and-python/) |

**Study guide only** (no single module): [Validate and operate AI tools](certs/gh-300/responsible-ai/validate-and-operate/) and [Context crafting and custom instructions](certs/gh-300/prompt-engineering/context-and-custom-instructions/).

## Exam strategy

From the Microsoft Partner GH-300 prep sessions, checked against the current docs.

**Question types.** Single answer (rule out two options, then compare the last two with the requirement), "choose two or three" (judge each option on its own), drag and drop or ordering (say the process out loud), hot area (find the setting that controls the behaviour), Yes/No series (you usually cannot go back, so decide each one fully) and case studies (read the requirements first and map each question to one).

**Time.** About 1.5 to 2 minutes per question. Flag anything that takes more than 90 seconds and come back to it, keep about 10 minutes at the end, and never leave a question blank: wrong answers cost nothing.

### Read the requirement: keyword cues

| If the question says… | Think of… |
|---|---|
| Copilot must not read these files | Content exclusion (repository or organization) |
| Suggestions must not match public code | Policy "Suggestions matching public code" = Block |
| Who changed a Copilot setting | Audit log, filter `action:copilot` |
| Assign seats automatically | Copilot REST API (`selected_users`, `selected_teams`) |
| Every chat follows our conventions | `.github/copilot-instructions.md` |
| A reusable prompt for the team | `.github/prompts/*.prompt.md` |
| You choose the files to change | Copilot Edits (working set) |
| Implement, run the tests and fix on its own | Agent mode, or the coding agent on GitHub.com |
| Ask about the whole project | `@workspace` or `#codebase` |
| Help with a terminal command | `@terminal` |
| Keep the main agent's context small | Delegate to a sub-agent |
| Fix a code scanning alert | Copilot Autofix |

### Pairs that are easy to mix up

| Pair | Difference |
|---|---|
| Inline, Chat, Edits, agent mode | Completes as you type · explains and answers · edits the files you choose · plans, edits, runs commands and iterates |
| Content exclusion vs public code filter | What Copilot may read (input) · what Copilot may suggest (output) |
| Instructions file vs prompt file | Applied to every request · run when you call it |
| Open tabs, `#file`, `@workspace` | Automatic context · one file you name · the whole project |
| Zero-, one-, few-shot | No example · one example · several examples |
| Proxy filter, toxicity filter, post-processing | Stops prompt manipulation · removes harmful content and personal data · checks quality, security and public code matches |
| Personal setting, org policy, enterprise policy | Your choice · overrides members · overrides organizations |
| `/sandbox enable` vs `copilot --cloud` (CLI) | Restricted, on your machine · isolated GitHub-hosted sandbox you can resume elsewhere |

### Numbers and facts

- Public code check: the suggestion plus about **150 characters** of surrounding code.
- Prompts in the editor are discarded after the suggestion; Copilot Chat outside the editor keeps prompts and suggestions **28 days**.
- A content exclusion change can take up to **30 minutes** to reach an open IDE; reload to apply it now.
- Content exclusion, policies, the audit log and IP indemnity are **Business and Enterprise** features. Business and Enterprise data is never used for model training.
- IP indemnity: the exam expects "Suggestions matching public code" set to **Block** (see the note in the contractual protections topic).
- Audit log events are kept **180 days**; they record admin changes and agent activity, never prompts or suggestions.
- **Six** responsible AI principles and the **4 Ss** of prompting: Single, Specific, Short, Surround.

### Who can do what

The prep deck says enterprise owners cannot set exclusions directly; GitHub's current content exclusion page lists enterprise owners among those who can configure them.


| Role | Can | Cannot |
|---|---|---|
| Developer | Editor settings per language, personal public code setting (Free, Pro, Pro+), approve agent and CLI actions | Change settings inherited from the organization, set content exclusions |
| Repository admin | Content exclusions for their repository | Organization policies or seats |
| Organization owner | Organization content exclusions, Copilot policies, seats (UI or REST API), audit log, public code policy | Override an enterprise policy |
| Enterprise owner | Enterprise Copilot policies, enable Copilot for organizations, enterprise content exclusions | Be overridden by an organization |

### Common traps

- A per-developer setting when the scenario needs it **enforced** for everyone: choose the policy.
- The right feature on the wrong surface: agent mode when you must choose the files, or Chat when the task must run the tests.
- A real feature that solves another problem: content exclusion offered to stop public code matches, or the reverse.
- Not a Copilot control: `.gitignore`, a code comment or a prompt instruction presented as a security control.
- "Ask Copilot if it is correct" is never validation; documentation, tests, scanning and review are.
- Over-permission: `--allow-all-tools`, merging agent pull requests without review, admin rights for everyone. Scope approvals with `--allow-tool`.
- The coding agent never merges its own work: it opens a draft pull request that a person reviews.
- Admin features (policies, exclusions, audit log) offered for individual plans.

### What changed in the August 7, 2026 outline

New or expanded: triggering Copilot from the CLI and agent mode, a full Copilot CLI objective (install, commands, sessions, scripts and files), agent mode vs Edits, MCP, agent sessions and sub-agents, Spaces, Spark, pull request summaries, instructions and prompt files, and troubleshooting content exclusions. The "Microsoft Partner exam prep" question set covers these.

> Notes on the prep decks: they still list `/explain`, `/suggest` and `/revise` as Copilot CLI commands; those belonged to the retired `gh copilot` extension. VS Code removed the built-in Edit mode in mid-2026 (Visual Studio still has Copilot Edits). The decks say content exclusion does not apply in agent mode; GitHub's docs now say IDE agents respect it when they read files through Copilot tools, but it is not a security boundary.

## How to study with this site

1. Follow the study map: read one topic a day (with its Microsoft Learn module if you like) and do its knowledge check.
2. Practice the questions of that skill area in **Practice** mode.
3. Once a week, take a **Practice exam** with the full set and review every mistake.
4. Before the exam, use **Review mistakes** until the list is empty.
