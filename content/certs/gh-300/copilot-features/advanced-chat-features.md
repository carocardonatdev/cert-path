---
title: Advanced Copilot features
order: 5
summary: Ghost text, Chat view and inline chat, /plan and its review controls, Ask versus Agent, and giving Copilot the right context.
module: Using advanced GitHub Copilot features (Part 1, module 5)
module-url: https://learn.microsoft.com/en-us/training/modules/advanced-github-copilot/
---
## What the exam asks

- Understand the limits, options, feedback and commands of Copilot Chat.
- Use slash commands to plan changes, then review and implement them.
- Ask questions grounded in your project and use an agent to implement reviewed changes.

## The basics

**Ghost text** is the grey suggestion. It needs **no prompt**: Copilot uses the code you are editing and related content from **other open files** as context. You can also prompt through a **comment**, the **Chat view** or **inline chat**.

- **Chat view:** **Chat** in the title bar, then **Open Chat**. Ask about your code or any software question.
- **Inline chat:** select code and press `Ctrl+I` (`Cmd+I`), or **Chat > Open Inline Chat**. Suggestions appear next to the code, without switching panes.
- If the file belongs to an **active chat editing session**, the shortcut may open **Ask in Chat** for that session instead.

## Slash commands and /plan

In a new chat, choose **Copilot** as the session target and type `/`. Commands depend on the **session type**, **editor version** and **installed customizations**. A Chat view command is **not necessarily** available in inline chat: for a focused inline edit, use natural language.

`/plan` researches a task and proposes an implementation plan:

```text
/plan Add GET /countries/{country} to return the city names in weather.json. Preserve the existing endpoints and identify the tests needed to verify the change.
```

**Reviewing the plan:**

1. On the **Review Plan** card, select **Open Full Plan** (some sessions show **Open Plan** or **Plan summary**) to see the files, changes and tests.
2. To correct it, add feedback and select **Submit Feedback**; review the revised plan.
3. Select **Approve Plan Only** to keep the plan **without** changing code, or **Implement Plan** to let the agent make the changes.

**Plan approval and tool permissions are separate decisions.** Check the session's permissions before **Implement Plan**. A plan does not implement anything or prove that tests pass.

## Ask or Agent

| Choose | When |
|---|---|
| **Ask** | To understand code **without changing** it |
| **Agent** | To **implement** a change and work through its verification |

Example: use **Ask** to learn how a route reads its data, then switch to **Agent** to add a route and its tests. Either way, review the result.

## Applied techniques

- **Focused fix with inline chat:** for a bug in a few lines, select them and give a short, specific request ("Fix the selected code so it reads the file contents and prints them"). Check that the fix addresses the **actual** bug (in the module, `file.read` was missing `()`).
- **Plan larger changes** with `/plan`; use natural language for fixes, explanations, tests and docs.
- **Attach context explicitly:** Copilot can search your project, but **not every file is included in every request**. Use **Add Context > Files** (for example `main.py`, `weather.json`, `test_main.py`) and check the attachments appear. For a Dockerfile, attach `requirements.txt` and `main.py`; refine with constraints ("use a virtual environment for Python").
- **Include the real terminal output**, not "the error I'm seeing". Attach it or paste the command and the full error, plus the related source and test files. **Remove secrets** (tokens, passwords) first.
- If results are poor, **reword the prompt** or start writing code for Copilot to complete.

## Watch out

- Opening a file does **not** guarantee all its content is sent. Check the supplied context.
- **Approve Plan Only** does not change code; **Implement Plan** does.
- A generated Dockerfile or plan is a **proposal**, not proof that it works.

## Official docs

- [Asking GitHub Copilot questions in your IDE](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/chat-in-ide)
- [Best practices for using GitHub Copilot](https://docs.github.com/en/copilot/get-started/best-practices)

```quiz
? You want to keep Copilot's plan but make the change yourself. Which option do you choose?
+ Approve Plan Only
- Implement Plan
- Submit Feedback
> Approve Plan Only keeps the plan without starting implementation.

? You want to understand how a route reads its data without changing any file. Which agent do you pick?
+ Ask
- Agent
- Plan with Implement
> Ask explains code without editing; Agent implements changes.

? Ghost text suggestions use which context without a prompt?
+ The code you are editing and related content from other open files
- Every file in every repository you own
- Only the comments in the file
> Close unrelated files and keep relevant ones open to improve suggestions.

? A test fails. What is the best way to ask Copilot for help?
- "Fix the error I'm seeing"
+ Paste the test command and its full output, attach the related files, and remove any secrets
- Send a screenshot of the editor title bar
> Give the real output and relevant code, and never share tokens or passwords.

? Which statement about /plan is true?
- An approved plan proves the tests pass
+ Plan approval and tool permissions are separate decisions
- /plan is available in every inline chat
> Review permissions before Implement Plan. Commands depend on the session type, editor version and customizations.
```
