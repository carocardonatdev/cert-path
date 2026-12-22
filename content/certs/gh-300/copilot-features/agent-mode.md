---
title: Agent mode
order: 6
summary: How agent mode works in iterative cycles, how it differs from suggestions, chat and Copilot Edits, the draft-review-validate workflow, control and limits.
module: Building applications with GitHub Copilot agent mode (Part 2, module 1)
module-url: https://learn.microsoft.com/en-us/training/modules/github-copilot-agent-mode/
---
## What the exam asks

- Use Agent Mode and Copilot Edits.
- Understand how agent mode manages, refactors and improves a codebase, and its limits.

## What agent mode is

Agent mode handles **multi-step** coding tasks. It uses **workspace context** and **available tools** to suggest or make changes. It can create applications from scratch, refactor across files, write and run tests, migrate legacy code, write documentation, integrate libraries and answer complex questions about a codebase.

What it can access and do depends on the **task**, the **IDE** and the **permissions**.

## How it works: iterative cycles

Unlike static code completion, agent mode works in **cycles**. For a task it:

1. **Determines** the relevant files and dependencies before editing.
2. **Suggests and applies** changes across files.
3. **Runs terminal commands** as needed (compile, install dependencies, run tests).
4. **Monitors and refines** its output, iterating to fix issues.

## The four ways to interact

| Mode | What it does |
|---|---|
| **Inline suggestions** | Real-time completions as you type |
| **Copilot Chat** | Questions in a panel, tailored to your project files and dependencies |
| **Copilot Edits** | Structured changes across **multiple files** toward a goal |
| **Agent mode** | Orchestrates the task, runs tools, **iterates on its own output** |

## Workflows from the module

- **Autonomous operation:** for a new REST endpoint it finds the files, changes the route and tests, and suggests a dependency install.
- **Multi-step task:** integrating a database: `npm install mongoose`, `database.js`, `.env`, `models/userModel.js`, `tests/userModel.test.js`.
- **Draft, review, validate:** for authentication it **drafts** middleware, routes, password hashing and a login form; you ask it to **review** the draft (its review can miss defects); you **validate** by checking security-sensitive code and running tests.
- **Project foundation:** for a microservice it can suggest folders (`src/`, `tests/`, `config/`), `package.json`, `Dockerfile`, `.gitignore`, test setup, a CI workflow, `.env.example` and logging. Treat it as a **starting point**.
- **Iterating with tool results:** when generated tests fail, it reads the output, proposes a fix and reruns the tests if it has permission.

## Control, cost and limits

- **You stay in control:** inspect changes, ask for revisions before accepting, run tests, undo.
- **Cost:** a task can make **several model calls**. AI credit use depends on the **model and tokens**; more capable models (good for trade-offs, impact across components, performance and security checks) use more credits.
- **Limits:** specialised domain logic, nuanced business rules and **missing context**. Poorly documented custom business logic leads to less accurate or incomplete results and more manual review.
- **Passing tests are evidence, not proof** of correctness.

## Watch out

- Agent mode runs **in your IDE** on your workspace; **Copilot in the cloud** works on GitHub and opens a pull request (next topic).
- "Agent mode guarantees production-ready code" is always wrong.
- Whether it can **run** a command depends on the tools and permissions available.

## Official docs

- [Chat and agents in VS Code](https://code.visualstudio.com/docs/chat/chat-overview)
- [Plans for GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans)

```quiz
? What makes agent mode different from inline code completion?
- It only works in Python
+ It works in iterative cycles: finds files, edits, runs commands and refines its output
- It never changes more than one file
> Agent mode orchestrates multi-step tasks and iterates; completions are single suggestions.

? Which feature applies structured changes across multiple files toward a goal, without the agent's autonomous iteration?
- Inline suggestions
+ Copilot Edits
- Copilot Spaces
> The module lists inline suggestions, Chat, Copilot Edits (multi-file changes) and Agent Mode (orchestrates and iterates).

? Agent mode drafted authentication code. What is the developer's validate step?
+ Review the changes, check security-sensitive code and run the relevant tests
- Merge it because the agent reviewed its own draft
- Ask for a summary and close the editor
> The agent's own review can miss defects; validation stays with the developer.

? When does agent mode struggle the most?
- With well-documented, common patterns
+ With poorly documented custom business logic
- With creating a .gitignore file
> Missing context and nuanced business rules reduce accuracy and need more manual review.

? Why can one agent task use many AI credits?
+ It can make several model calls, and use depends on the model and tokens
- Every keystroke costs one credit
- Agent mode is billed per file
> Agents iterate, so they can call the model many times; capable models cost more.
```
