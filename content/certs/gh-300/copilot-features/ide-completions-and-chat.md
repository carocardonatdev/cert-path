---
title: Code completion and Copilot Chat in the IDE
order: 2
summary: Supported languages, suggestions and how Copilot adapts to your style, comments, scoped chat, slash commands, model choice and feedback.
module: GitHub Copilot Across Environments, units 2–3 (Part 1, module 6)
module-url: https://learn.microsoft.com/en-us/training/modules/github-copilot-across-environments/
---
## What the exam asks

- Trigger Copilot through inline suggestions and chat.
- Understand the options, commands and feedback of Copilot Chat.

## Code completion

**Strongest languages:** Python, JavaScript, Java, TypeScript, Ruby, Go, C# and C++. Copilot helps with many others too.

**Auto suggestions:** sometimes the rest of the line, sometimes a whole block. Accept all, part or nothing.

**Multiple suggestions:** hover the grey suggestion to see the control panel and move between alternatives (`Alt+]` / `Alt+[`, on Mac `Option+]` / `Option+[`).

**Copilot adapts to your code:**

| It picks up | Example |
|---|---|
| Method implementation | Type a method name, get the body in your style |
| Naming conventions | Your style for variables, functions and classes |
| Formatting | Indentation, bracket placement |
| Comment style | Inline, block or docstrings |
| Design patterns | Patterns your project already uses |

## Comments drive suggestions

Copilot reads comments with **natural language processing** (what the comment means) and **contextual analysis** (how it relates to the code around it).

**Comment types it uses:** inline comments, block comments, docstrings, TODO comments and API documentation comments.

**What comments influence:** the function implementation, code completion, **variable names** (a comment about favourite books leads to `favorite_books`) and **algorithm choice** (comments that describe bubble sort steps lead to a bubble sort).

## Copilot Chat

Open it with the Chat icon or `Ctrl+Alt+I` (Mac `Ctrl+Cmd+I`).

**Good for:** complex code generation (regular expressions, SQL, data structures), **debugging** (select the code, `Ctrl+I`, "I'm getting a NullReferenceException here", then **Keep** or **Undo**) and **explanations** of unfamiliar code.

### Make answers better

**Scope references**

- **Files:** type `#` and the file name (for example `#controller.js`) or use **Add Context**. Attached files appear as chips; the open file can be added automatically.
- **Environment:** attach **terminal output** and ask "How do I fix this error?"

**Slash commands** state your intent:

| Command | Does |
|---|---|
| `/explain` | Explains the selected code (or `#file`) |
| `/fix` | Proposes fixes for problems in the selection |
| `/tests` | Creates unit tests, for example `/tests using Mocha` (it may ask a clarifying question first) |

Type `/` to see what your session offers. If no command fits, just describe the task.

**Model selection and AI credits:** credit use depends on the **model** and the **tokens**. Use a general model for routine coding, explanations and simple debugging; use a **deep reasoning** model for multi-threaded bugs, complex algorithms, architecture and security analysis.

**Scaffold a project:** Chat in VS Code runs in **agent mode by default**. Describe the project ("Create a new project with HTML pages and JavaScript for advanced calculations"); the agent creates the files; you keep or undo them.

**Feedback:** in **Local** chat sessions (for example inline chat) you get thumbs up and thumbs down under the answer. In the default **Copilot** chat session a response might show only **Copy**.

## Watch out

- `#` adds **context** (files, terminal output); `/` states the **command**; `@` is used for participants and mentions on some surfaces.
- More context is not always better: point Copilot at the **relevant** file.
- A reasoning model costs more AI credits: choose it for hard problems, not for syntax questions.

## Official docs

- [Asking GitHub Copilot questions in your IDE](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/chat-in-ide)
- [GitHub Copilot Chat cheat sheet](https://docs.github.com/en/copilot/reference/chat-cheat-sheet)
- [Supported AI models in GitHub Copilot](https://docs.github.com/en/copilot/reference/ai-models/supported-models)

```quiz
? You want Copilot Chat to focus its answer on controller.js. What do you type?
- /controller.js
+ #controller.js
- @controller.js
> # references a file or other context; / is for commands.

? Which slash command creates unit tests for the selected code?
- /fix
- /explain
+ /tests
> /tests generates tests, for example "/tests using Mocha".

? A project describes favourite books in a comment, and Copilot suggests the name favorite_books. What shows this?
+ Comments influence variable naming
- Copilot ignores comments
- Content exclusion
> Copilot uses comments to understand intent, which affects implementations, names and even the algorithm it picks.

? You need help with a race condition in multi-threaded code. Which kind of model fits best?
- The fastest general-purpose model
+ A model suited to deep reasoning
- Any model, they all cost the same
> Deep reasoning models suit complex debugging; they also use more AI credits.

? Which are among the languages where Copilot has its strongest support? Choose two.
+ C#
+ Go
- COBOL
- Fortran
> The module lists Python, JavaScript, Java, TypeScript, Ruby, Go, C# and C++.
```
