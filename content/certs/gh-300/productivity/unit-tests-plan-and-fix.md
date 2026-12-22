---
title: Unit tests: plan, automate and fix
order: 4
summary: Ask, Plan and Agent compared, session modes, planning a test strategy, tools versus permissions, Copilot Automations, ghost text for more tests, Fix Test Failure, and security and performance checks.
module: Develop unit tests using GitHub Copilot tools, units 4–5 (Part 1, module 9)
module-url: https://learn.microsoft.com/en-us/training/modules/develop-unit-tests-using-github-copilot-tools/
---
## What the exam asks

- Generate unit and integration tests; write assertions for edge cases.
- Suggest security improvements and performance optimizations.

## Ask, Plan and Agent

| Agent | Best for | In unit testing |
|---|---|---|
| **Ask** | Read-only analysis and questions | Explore edge cases, compare frameworks, look at existing tests |
| **Plan** | Research and implementation plans | Design a multi-file test strategy to review first |
| **Agent** | Implementing changes and validating | Create test projects, generate and run tests, investigate failures |

Start planning with **`/plan`** plus the task.

**Session modes** (how the session works): **Interactive** (step by step with you), **Plan** (plan before changes), **Autopilot** (continues across steps without a new prompt each time, still within permissions and sandbox). The **Plan agent** and the **Plan session mode** are related but **different** things.

**Cost:** usage is measured in **AI credits**; long tasks with exploration, tool calls and test runs use more.

## Plan a test strategy

1. Gather the code, existing tests and **requirements**.
2. `/plan` with the **Copilot** session target and a clear description (xUnit, existing helpers, requirements, baseline run, success/failure/boundary cases, no application code changes).
3. Answer its **clarifying questions**.
4. Review the **Review Plan** card (**Open Full Plan**), edit or comment, resubmit.
5. Choose: **Implement Plan**, **Approve Plan Only**, **Implement with Autopilot** or **Reject**.

**Plan approval does not approve every tool action.**

## Automate with Agent

1. **Agent** in a new **Copilot** session; attach files or use `#`.
2. Choose **Interactive** or **Autopilot**.
3. **Tools:** **Open Customizations** (or **Chat: Open Customizations**), **Tools** tab, enable what fits. **Tool availability and tool approval are separate**: enabling a tool lets the agent choose it; permissions still decide whether you approve each action.
4. Prompt: reuse the framework, run a **baseline**, add tests, run them, report the command and counts, investigate failures before fixing.
5. Monitor tool calls; allow or decline.
6. Review, **Keep** or **Undo** (check **Source Control** for changes made by terminal commands).
7. Rerun the suite and compare with the baseline.

**When to use which:** **Ask** to understand; **Plan** first for many files, unclear requirements or new infrastructure; **Agent** directly when requirements are clear; **Plan then Agent** for a reviewable strategy followed by automation.

## Copilot Automations for recurring CI failures

An optional **Copilot Automation** starts a **cloud agent** session with the failure context. **GitHub Actions still runs the tests and enforces checks**: an automation finishing does **not** mean tests passed.

- In VS Code 1.144+: **Agents** window, **Automations**, with `chat.automations.enabled` and `chat.automations.cloud.enabled`, then **Run in the Cloud**.
- Cloud schedules and GitHub event triggers keep running when VS Code is closed.
- A failure integration can call the automation's **REST API trigger** (it is **not** a built-in workflow-failure trigger).
- Needs **write access**, a supported **paid** plan and policies that allow the cloud agent and Automations.
- Set a **per-run** and a **daily AI credit limit** (they don't stop a run in progress or cap Actions compute).
- Disable or delete it to stop it; closing VS Code does not.

## Extend and fix tests

**Ghost text for more tests:** in a test file with one or two complete tests, start a new method or a comment ("// Test that ProcessOrder throws when the order total is negative."), then **Tab** or **Esc**. Works best when the file already shows your conventions (Arrange-Act-Assert, parameterized tests). For new classes or many files, use **Agent**.

**Fix Test Failure (sparkle icon)** in Test Explorer: hover the failing test, review whether the cause is setup, expectation or a real bug (Copilot may change the test, the code or both), don't accept a change just because it passes, rerun.

**Chat view:** run `dotnet test`, copy the message, stack trace and output, attach the files, and ask: "Diagnose this test failure… Do not weaken assertions or change expected values just to make the test pass."

**Agent-driven runs:** tell it the command, how to compare with the baseline, and to wait for your approval before applying fixes. It does **not** automatically monitor every run or guarantee fixes.

| Tool | Use it for |
|---|---|
| Inline suggestions | More cases in an existing file, following its patterns |
| Fix Test Failure | Start from one failing test |
| Failure output in Chat | More context or several failures |
| Agent test runs | Run commands, inspect results, change several files |

## Security and performance

- Ask Copilot to review code for **SQL injection, XSS, missing input validation, hard-coded secrets**, and to suggest fixes. Combine with **code scanning** and **secret scanning**.
- For performance, ask for complexity analysis, better algorithms, caching or fewer database round trips, then **measure**.
- **Integration tests:** describe the components (API + database), setup and clean-up.

## Watch out

- **Plan agent** ≠ **Plan session mode**.
- **Enabling a tool** ≠ **approving its actions**.
- An Automation completing ≠ tests passing.
- Copilot suggestions do not replace security tools and reviews.

## Official docs

- [Planning with agents in VS Code](https://code.visualstudio.com/docs/agents/run/planning)
- [About GitHub Copilot Automations](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations)

```quiz
? Which built-in agent is best for designing a multi-file test strategy you can review before any change?
- Ask
+ Plan
- Agent
> Ask is read-only analysis; Plan creates a reviewable plan; Agent implements.

? You enabled the terminal tool for the agent. Does that mean every terminal command runs without approval?
+ No: tool availability and tool approval are separate; permissions still decide
- Yes, enabling a tool approves all its actions
- Only on weekends
> Enabling a tool lets the agent pick it; permission settings control approvals.

? A Copilot Automation investigating a CI failure completes. What does that tell you?
- The tests now pass
+ Only that the investigation ran; GitHub Actions still runs the tests and enforces checks
- The pull request was merged
> Keep Actions responsible for running tests and required checks.

? How do you quickly add one more test that follows the patterns already in a test file?
+ Start a new line with a descriptive comment or method name and accept the ghost text with Tab
- Create a new Copilot Space
- Run /plan for a single test
> Inline suggestions work best when the file already shows your conventions.

? Which options appear on the plan review card? Choose two.
+ Approve Plan Only
+ Implement with Autopilot
- Merge to main
- Delete repository
> The options are Implement Plan, Approve Plan Only, Implement with Autopilot (where available) and Reject.

? Which session mode lets Copilot continue across several steps without a new prompt each time?
- Interactive
+ Autopilot
- Ask
> Autopilot still respects the configured permissions and sandbox.
```
