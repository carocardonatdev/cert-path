---
title: MCP and the GitHub MCP Server
order: 9
summary: What MCP is, the three client-server setups, why use the hosted GitHub MCP Server, setting it up in VS Code with OAuth, a PAT or Docker, and using it with agent mode.
module: Introduction to MCP Server (Part 2, module 3)
module-url: https://learn.microsoft.com/en-us/training/modules/mcp-server/
---
## What the exam asks

- Use MCP with Copilot; configure the GitHub MCP Server in VS Code and troubleshoot it.

## What MCP is

**Model Context Protocol** is "**like USB-C for AI tools**": one consistent, secure way for AI models to connect to tools and data. It gives you a growing library of tools, freedom to change AI provider without changing your workflows, and integration with your existing environment.

**Three ways an MCP client (an IDE, Claude, another tool) reaches servers:**

| Setup | How | When |
|---|---|---|
| Local server, local data | Client → local server → files or databases on your machine | Local development, data that stays private |
| Local server as a bridge | Client → local server → remote service's web APIs | Local caching, security checks or preprocessing in between |
| Remote server | Client → server on the internet → other services | Cloud compute, SaaS and online-only integrations |

## Why the GitHub MCP Server

Local MCP servers usually need **Docker, token management and manual config**, and do not work with web clients like GitHub.com. The **GitHub-hosted** server:

- Needs **no Docker or config files**.
- Has **one-click OAuth** sign-in.
- Works across **web, desktop and mobile**.
- Supports **enterprise identity providers** such as **Entra** and **Auth0**.
- **Scales automatically**.

It is **open source**. With it Copilot can analyse and summarise code, create and manage **issues and pull requests**, automate **triage**, edit files, create branches and **rank** PRs and issues. Its tools are grouped in **toolsets**.

## Set it up in VS Code

**OAuth (simplest):**

1. Command palette, **MCP: Add Server**.
2. Choose **HTTP (HTTP or Server-Sent Events)**.
3. Server URL: **`https://api.githubcopilot.com/mcp/`**.
4. Accept the default **Server ID** or type one.
5. Save to **Global** (all workspaces) or **Workspace** (this project).
6. **Allow** the OAuth prompt and sign in.

**Personal access token (more control):** create a PAT with **`repo`** and **`read:packages`** scopes, cancel OAuth, and add an `Authorization: Bearer ${input:github_token}` header plus an `inputs` entry of type `promptString` with `"password": true`. Restart the server and enter the PAT.

**Local server with Docker (optional):** image `ghcr.io/github/github-mcp-server` in `.vscode/mcp.json`.

- **OAuth with Docker** on github.com: publish a fixed callback port (for example `127.0.0.1:8085:8085`) and set `GITHUB_OAUTH_CALLBACK_PORT`. The token stays **in memory only**. Hosts other than github.com need **your own OAuth app**.
- **PAT with Docker:** pass `GITHUB_PERSONAL_ACCESS_TOKEN`. **A PAT takes precedence over OAuth**, so do not set it when you want OAuth.
- On **GitHub Enterprise Server** with PAT restrictions you only get the scopes your organization allows.

**Troubleshooting:** signed in to GitHub in VS Code? PAT scopes correct? Typos in the configuration? Docker running? Restart VS Code or the MCP server.

## MCP with agent mode

1. Open Copilot Chat: it runs in **agent mode** by default, so MCP tools are available. The **Agent mode** dropdown offers **Interactive**, **Plan** or **Autopilot**.
2. **Configure Tools** shows the available MCP tools.
3. Ask in natural language: create an issue, summarise a repository, get insights.

**Agentic capabilities:** work through multi-step workflows on its own, **choose which tools** to use, and adapt to feedback. **MCP makes it stronger:** external data, APIs and enterprise tools; context across platforms; **agentic loops** (seek information, analyse, decide the next step).

**Benefits:** extended context, less manual effort, integration across tools without custom connectors.

**Best practices:** be clear about **goals** and the expected output; give **context**; set **boundaries** (stop at planning, limit active tools); ask for **confirmation** (a plan summary) before big changes; use **prompt files or instructions** for consistent behaviour with specific servers.

## Watch out

- The hosted server URL is `https://api.githubcopilot.com/mcp/` and uses **HTTP**, not stdio.
- **Global** = all workspaces; **Workspace** = this project.
- If both a PAT and OAuth are set, the **PAT wins**.
- Copilot **in the cloud** supports MCP **tools only** and no OAuth remote servers (see that topic); the IDE supports more.

## Official docs

- [About Model Context Protocol (MCP)](https://docs.github.com/en/copilot/concepts/customizations/mcp)
- [Using the GitHub MCP Server](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/copilot-for-common-tasks/use-the-github-mcp-server)
- [GitHub MCP Server repository](https://github.com/github/github-mcp-server)

```quiz
? Which analogy does the module use for MCP?
+ A USB-C standard for AI tools
- A firewall for AI models
- A package manager for prompts
> MCP gives AI models one consistent, secure way to connect to tools and data.

? What URL do you enter to add the hosted GitHub MCP Server in VS Code?
- https://github.com/mcp
+ https://api.githubcopilot.com/mcp/
- http://localhost:8085
> Choose HTTP (HTTP or Server-Sent Events) and enter https://api.githubcopilot.com/mcp/.

? Which scopes does the module ask for when you use a PAT with the GitHub MCP Server?
+ repo and read:packages
- admin:org and delete_repo
- No scopes
> Create a PAT with repo and read:packages, then reference it through a password input.

? You run the server in Docker and set both GITHUB_PERSONAL_ACCESS_TOKEN and the OAuth callback port. Which is used?
+ The PAT, because it takes precedence over OAuth
- OAuth, because it is newer
- Neither, the server fails
> Do not set the PAT if you want OAuth.

? Which is a benefit of the hosted GitHub MCP Server over a local one?
- It requires Docker for better isolation
+ No Docker or config files, one-click OAuth, and it works on web, desktop and mobile
- It only works offline
> Local servers need Docker, tokens and manual config; the hosted one removes that friction.

? You want Copilot to plan an MCP-based task but not change anything yet. What is the best practice?
+ Set boundaries: say it should stop at planning, and limit which tools are active
- Enable every MCP tool so it has more options
- Use Autopilot mode
> Clear goals, context, boundaries and confirmation keep agentic workflows under control.
```
