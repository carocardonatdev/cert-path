---
title: Context crafting and custom instructions
order: 2
summary: How Copilot chooses context, GitHub's prompting tips, and the files that give Copilot standing instructions: copilot-instructions.md, path-specific instructions, prompt files and AGENTS.md.
---
## What the exam asks

- Understand how context is determined and how to craft it.
- Use reusable prompt files and instructions files.

This topic comes from the GH-300 study guide. Several modules touch it (prompt engineering, code review, Copilot in the cloud).

## How Copilot determines context

- The code **before and after the cursor**, the file name and language.
- **Open files and tabs** in the editor.
- Your **selection**, files and symbols you attach with **`#`** (or **Add Context**), and terminal output.
- The **chat history** of the current conversation.
- **Custom instruction files**, added automatically.

## GitHub's prompting tips

1. Start **general**, then get **specific**.
2. Give **examples** (inputs, outputs, unit tests).
3. **Break complex tasks** into simpler ones.
4. **Avoid ambiguity**: name the function or file instead of "this".
5. **Indicate relevant code**: open related files, close unrelated ones, attach context.
6. **Experiment and iterate.**
7. Keep **chat history relevant**: start a new conversation for a new task.
8. Follow **good coding practices**: descriptive names, comments and consistent style also help Copilot.

## Files that give Copilot standing instructions

| File | Scope | When it is used |
|---|---|---|
| `.github/copilot-instructions.md` | The whole repository | **Automatically**, in Chat, code review and Copilot in the cloud |
| `.github/instructions/*.instructions.md` with `applyTo` | Files matching a glob | Automatically for matching files (code review, cloud agent, chat in supported IDEs) |
| `.github/prompts/*.prompt.md` | A **reusable prompt** | **Only when you choose to run it** (Chat in VS Code and JetBrains) |
| `AGENTS.md` | Instructions for AI agents | Supported agents |
| Personal and organization instructions | You, or your organization (Business/Enterprise) | On supported surfaces of GitHub.com |

Use instructions to explain **how to build, test and lint**, coding standards and review rules. Keep them **short and accurate**, because they are added to every request.

## Watch out

- **Instructions** are always on; **prompt files** run only when you pick them.
- "More context is always better" is false: unrelated files can confuse Copilot.
- Comments in code are prompts too.

## Official docs

- [Custom instructions for GitHub Copilot](https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions)
- [Adding repository custom instructions](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions)
- [Prompt engineering for GitHub Copilot Chat](https://docs.github.com/en/copilot/concepts/prompting-and-context/prompt-engineering)

```quiz
? Which file gives repository-wide instructions that Copilot Chat and code review use automatically?
+ .github/copilot-instructions.md
- .github/prompts/default.prompt.md
- .vscode/settings.json
> Prompt files are reusable prompts that you run on purpose; they are not always on.

? What is the difference between a prompt file and an instructions file?
+ Instructions are added automatically; a prompt file runs only when you choose it
- Prompt files are for organizations only
- There is no difference
> Use instructions for standing rules and prompt files for repeatable tasks.

? Copilot keeps answering about an old topic in a long chat. What is the best fix?
- Add more unrelated files
+ Start a new conversation for the new task
- Make the prompt shorter by removing the file name
> Old, unrelated turns in the history can mislead the model.

? Which tip comes from GitHub's prompt engineering guidance?
+ Break complex tasks into simpler tasks
- Always use the word "please"
- Never give examples
> Start general then specific, give examples, break tasks down, avoid ambiguity, indicate relevant code, iterate.
```
