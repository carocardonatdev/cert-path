---
title: Copilot CLI and the GitHub Copilot app
order: 4
summary: Install and use Copilot CLI, slash commands, permissions, local and cloud sandboxes; the desktop app, its session modes and how it compares with other surfaces.
module: GitHub Copilot Across Environments, units 5–6 (Part 1, module 6)
module-url: https://learn.microsoft.com/en-us/training/modules/github-copilot-across-environments/
---
## What the exam asks

- Define GitHub Copilot CLI and how it benefits developers; install it.
- Describe key features and commands; use it interactively and in sessions.
- Generate scripts and manage files with it.

## GitHub Copilot CLI

An AI agent in your **terminal**. It explains commands, suggests shell commands from natural language and works with your files and GitHub. It uses **GitHub authentication** and runs **separately from GitHub CLI** (`gh`), although it reuses your credentials.

**Install:**

```bash
brew install --cask copilot-cli                 # macOS and Linux
curl -fsSL https://gh.io/copilot-install | bash # install script
npm install -g @github/copilot                  # npm (Node.js 22+)
winget install GitHub.Copilot                   # Windows
```

**Run:**

- `copilot`: **interactive** mode.
- `copilot -p "explain brew install git"`: **one-shot** prompt.
- `@` adds a file as context.

**Folder trust on first launch:** Copilot may read, change or run files there. Choose **Yes** (this session), **Yes, and remember this folder** (future sessions too) or **No (Esc)** (end the session).

**Approvals:** before running a command it asks. Choose **Yes**, or **No, and tell Copilot what to do differently (Esc)**. It can remember an approval for the location or session. You can then type a follow-up to revise the command ("include only files modified in the last 7 days").

**Slash commands:**

| Command | Does |
|---|---|
| `/help` | Commands and options |
| `/feedback` | Survey, bug report or feature request |
| `/exit` | Leave interactive mode |
| `/model <model>` | Choose the model |
| `/theme` | Colour mode (`default`, `github`, `dim`, `high-contrast`, `colorblind`) |
| `/skills` | Manage skills |
| `/mcp` | Manage MCP servers |
| `/list-dirs` | Directories allowed for file operations |
| `/reset-allowed-tools` | Reset the allowed tools list |
| `/sandbox enable` | Turn on local sandboxing |

**Configuration** outside slash commands: permission prompts, **flags** and local config files. It covers **trusted directories**, **tool permissions** (`--allow-tool`, `--deny-tool`), **path permissions** and **URL permissions**.

### Sandboxes

| | Local sandbox | Cloud sandbox |
|---|---|---|
| Start | `/sandbox enable` | `copilot --cloud` |
| Runs on | Your machine, with limited file, network and OS access | A GitHub-hosted isolated Linux environment (Azure Container Apps Sandboxes) |
| Resources | Local | Cloud |
| Device independence | No | Yes: resume from another device |
| Parallel work | Limited by your hardware | Scales easily |

**Cloud session states:** **Active**, **Stopped** (a snapshot of files, environment variables and work is saved) and **Deleted** (everything removed).

Cloud sandboxes need no API keys or infrastructure. There is no separate policy: the **Copilot in the cloud** policy controls them for organization seats, and it is **enabled by default**.

**Use a sandbox for** unfamiliar repositories, testing agent commands, autonomous workflows, destructive operations, working across devices and heavy compute.

**Tips:** interactive mode to explore, `-p` for quick answers, natural language works, always review commands, combine with `gh` for repositories and issues.

## The GitHub Copilot app

A **desktop app** for macOS, Windows and Linux that manages work **end to end**: from an issue to code, review, pull request and merge, without switching between terminal, IDE and browser.

- **Agent sessions:** each works on a branch. **Cloud sessions** run in a cloud sandbox; **local sessions** are isolated with **Git worktrees**. Several can run **in parallel**.
- **Built on the Copilot CLI runtime:** your CLI tools, skills and configuration carry over.
- **Agent Merge:** addresses review comments and fixes failing checks to move the PR to completion.
- **Repeatable workflows:** turn prompts into reusable workflows and **schedule** recurring tasks.
- **`/chronicle`:** session history across the app and CLI; `/chronicle standup` writes a summary of recent work.
- **Voice dictation:** set a shortcut, grant microphone access and download the **local** transcription model.

**Session modes:**

| Mode | The agent | Best for |
|---|---|---|
| Interactive | Proposes changes step by step and waits for your approval | Collaborative and exploratory work |
| Plan | Writes a plan first; you adjust it before it starts | Complex tasks that need review |
| Autopilot | Implements, runs tests and iterates on its own | Well-defined, routine work |

**Which surface for what:**

| Surface | Best for |
|---|---|
| Copilot app | Orchestrating issue → code → PR → merge |
| Copilot in VS Code | Editing and debugging close to the code |
| Copilot CLI | Terminal workflows, automation, scripting |
| Copilot on GitHub.com | Collaboration, planning, issues and async work |

## Watch out

- The current CLI is the **`copilot`** command. Older material mentions the `gh copilot suggest` / `gh copilot explain` extension.
- **`-p`** is the one-shot flag; **`--cloud`** starts a cloud sandbox; **`/sandbox enable`** is local.
- A **stopped** cloud session keeps its state; a **deleted** one does not.
- The app **complements** the IDE, CLI and GitHub.com; it does not replace them.
- Content exclusion does **not** apply to Copilot CLI (see the content exclusions topic).

## Official docs

- [About GitHub Copilot CLI](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-cli)
- [Installing GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli)

```quiz
? How do you ask Copilot CLI a single question without starting interactive mode?
- copilot --cloud "question"
+ copilot -p "question"
- gh copilot interactive
> -p runs a one-shot prompt. --cloud starts a cloud sandbox session.

? Which slash command shows the directories Copilot CLI may use for file operations?
- /help
+ /list-dirs
- /reset-allowed-tools
> /list-dirs lists allowed directories; /reset-allowed-tools resets tool approvals.

? What happens when a cloud sandbox session is stopped?
+ A snapshot of files, environment variables and work is saved for later
- Everything is deleted
- It keeps running and billing
> Stopped preserves state; Deleted removes it permanently.

? Which Copilot app session mode writes a plan you can adjust before any change is made?
- Interactive
+ Plan
- Autopilot
> Plan mode shows an implementation plan first; Autopilot works with minimal intervention.

? How does the Copilot app isolate local agent sessions running in parallel?
- Separate GitHub accounts
+ Git worktrees
- Docker containers on GitHub.com
> Local sessions use Git worktrees; cloud sessions use a cloud sandbox.

? Which policy controls whether an organization member can start Copilot CLI cloud sandboxes?
- A separate cloud sandbox policy
+ The Copilot in the cloud policy
- The public code filter
> Cloud sandboxes have no policy of their own; Copilot in the cloud (enabled by default) controls them.
```
