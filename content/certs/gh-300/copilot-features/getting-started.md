---
title: Introduction to GitHub Copilot
order: 1
summary: What Copilot is, where it runs, the ways to interact with it, and how to set it up and troubleshoot it in VS Code.
module: Introduction to GitHub Copilot (Part 1, module 2)
module-url: https://learn.microsoft.com/en-us/training/modules/introduction-to-github-copilot/
---
## What the exam asks

- Enable Copilot in the IDE and trigger it through inline suggestions, chat, inline chat and agents.
- Know where Copilot is available and which plan gives what.

## Your AI pair programmer

GitHub Copilot is an **AI pair programmer** that works with all popular languages. GitHub and Microsoft research reports:

- **46%** of new code written by AI
- **55%** faster overall developer productivity
- **74%** of developers feel more focused on satisfying work

Copilot supports **several models** (OpenAI, Anthropic, Google and others). Some are fast and cheap, others are better at reasoning or accept images. Which models you get depends on your **plan**, the **surface** you use and your **organization's policies**.

## Where Copilot runs

| Surface | Examples |
|---|---|
| IDEs | VS Code, Visual Studio, JetBrains, Eclipse, Xcode, Vim/Neovim |
| GitHub.com | Chat, code changes, PR summaries, code review |
| Terminal | GitHub Copilot CLI |
| Desktop | The GitHub Copilot app (several agent sessions in parallel) |
| Mobile | GitHub Mobile (voice, images, files) |
| Chat apps | Slack and Microsoft Teams: mention `@GitHub` to create an issue, request a change or investigate a bug |

On paid plans you can start a **cloud session** on one surface and continue it on another. Feature support varies by surface: check the **feature matrix**.

**Main features:** chat, pull request summaries, code review, Copilot CLI, Copilot Spaces and Copilot in the cloud. Each one has its own topic in this area.

## Plans in one line each

| Plan | For | Key point |
|---|---|---|
| Free | Individuals | 2,000 completions a month and a monthly allowance of AI credits; the model is chosen for you (auto model selection) |
| Pro | Individuals | Higher limits and a choice of models |
| Pro+ | Individuals | More AI credits than Pro and access to premium models |
| Max | Individuals | The highest individual AI credit allowance and priority access to premium models |
| Business | Organizations | Central management and policies, public code filter and code referencing, IP indemnity, security vulnerability filtering |
| Enterprise | Large organizations | Everything in Business plus more AI credits per user (3,900 vs 1,900 a month) and priority access to new models and features |

Verified **students** get Copilot Student for free; verified **teachers** and maintainers of popular **open source** projects get Copilot Pro for free. Plans change: see the plans topic and the docs.

## Ways to interact with Copilot

| Way | How | Shortcut (Windows/Linux; Mac) |
|---|---|---|
| **Inline suggestions** | Grey "ghost text" as you type | Accept: `Tab`. Next word only: `Ctrl+→` / `Cmd+→`. Reject: keep typing or `Esc` |
| **Multiple suggestions** | Hover the suggestion and use the toolbar | Next: `Alt+]` / `Option+]`. Previous: `Alt+[` / `Option+[` |
| **Command palette** | Type **Chat** or **Copilot** to see commands | `Ctrl+Shift+P` / `Cmd+Shift+P` |
| **Chat view** | Ask in natural language | `Ctrl+Alt+I` / `Ctrl+Cmd+I` |
| **Inline chat** | Ask about or change code where the cursor is; then **Keep** or **Undo** | `Ctrl+I` / `Cmd+I` |
| **Comments to code** | Write a comment describing what you want, press Enter | |
| **Explain** | Select code, right-click, **Explain** | |
| **Review** | Select code, right-click, **Review**; comments appear inline and in the Comments panel | |
| **Test generation** | Select a function and ask for tests ("Write unit tests for this function using pytest") | |

**Slash commands in the VS Code Chat view** (type `/` to see what your session offers):

- `/plan`: research a task and propose a plan before changing anything
- `/compact`: summarise earlier conversation to free space in the context window
- `/clear`: archive the chat and start a new one
- `/fork`: copy the conversation to try another approach

Installed **skills** also appear in the `/` list. Other surfaces have their own commands, for example `/review` and `/skills` in the Copilot app.

Copilot learns from context: well-structured, commented code gives better suggestions.

## Set up in VS Code

1. Copilot is **built into VS Code**: no extension to install. Visual Studio 2022 **17.10** and later includes it too. JetBrains, Eclipse, Xcode and Neovim need the Copilot extension or plugin. GitHub.com needs nothing.
2. In the **Status Bar**, hover the Copilot icon and select **Use AI Features**, then sign in. If your organization gives you Copilot, use that account. For GitHub Enterprise Cloud with data residency, choose **Continue with GHE.com**.
3. If the account has no subscription, eligible accounts are signed up for **Copilot Free**.

Your personal Copilot settings are on GitHub.com: profile photo, **Settings**, **Copilot** under *Code, planning, and automation*.

**Turn inline suggestions on or off:** select the Copilot icon in the Status Bar, then under **Inline Suggestions** select or clear **Ghost text suggestions** (also per language) and **Next edit suggestions**. The setting `github.copilot.enable` controls it per language.

## Troubleshoot in VS Code

| Problem | Where to look |
|---|---|
| Connection problems | Logs: command palette, **Developer: Open Log File** or **Developer: Open Extension Logs Folder** |
| Errors that are not in the logs | Electron logs: **Help > Toggle Developer Tools** |
| Network, firewall or proxy problems | Command palette, **Developer: Chat Diagnostics** (opens an editor with the details to inspect or share with support) |

## Watch out

- **Ghost text** is the inline suggestion; **next edit suggestions** predict related edits elsewhere in the file. They are two separate switches.
- `Ctrl+→` accepts **one word**; `Tab` accepts **the whole** suggestion.
- In VS Code you do **not** install an extension any more; in JetBrains you do.
- Copilot review in the editor can miss issues: it does not replace tests or a teammate's review.

## Official docs

- [Quickstart for GitHub Copilot](https://docs.github.com/en/copilot/get-started/quickstart-for-using-github-copilot-on-github-com)
- [Plans for GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans)
- [Troubleshooting common issues with GitHub Copilot](https://docs.github.com/en/copilot/how-tos/troubleshoot-copilot/troubleshoot-common-issues)

```quiz
? You only want to accept the next word of an inline suggestion in VS Code on Windows. What do you press?
- Tab
+ Ctrl+Right arrow
- Alt+]
> Tab accepts the whole suggestion, Ctrl+Right arrow accepts one word, Alt+] shows the next suggestion.

? Which command helps you investigate a proxy or firewall problem with Copilot in VS Code?
- /fix
+ Developer: Chat Diagnostics
- Help > About
> Chat Diagnostics opens an editor with connection details you can inspect or share with support.

? Which slash command summarises earlier conversation to free space in the context window?
- /clear
+ /compact
- /fork
> /compact summarises; /clear starts a new chat; /fork copies the conversation to try another approach.

? Which environment needs a Copilot extension or plugin to be installed?
- VS Code
- GitHub.com
+ JetBrains IDEs
> Copilot is built into VS Code and Visual Studio 2022 17.10+, and GitHub.com needs nothing. JetBrains, Eclipse, Xcode and Neovim need the plugin.

? Where can you mention @GitHub to create an issue or request a code change?
+ Slack and Microsoft Teams
- Only in Visual Studio
- In a commit message
> Copilot is available in chat apps: mention @GitHub in Slack or Teams.
```
