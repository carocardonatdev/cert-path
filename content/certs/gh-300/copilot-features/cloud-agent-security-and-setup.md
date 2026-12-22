---
title: Copilot in the cloud: security, setup and responsible use
order: 8
summary: Built-in protections, risks and mitigations, limits, copilot-setup-steps.yml, MCP for the agent, validating its pull requests and using it responsibly.
module: Accelerate development with Copilot in the cloud, units 2, 4 and 5 (Part 2, module 2)
module-url: https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/
---
## What the exam asks

- Describe the security model, risks, mitigations and limits of the agent.
- Customize its environment and extend it with MCP.
- Validate its output and use it responsibly.

## Built-in protections

| Protection | What it means |
|---|---|
| Governance | Organization and enterprise settings control it; all your security policies still apply |
| Restricted environment | Cloud sandbox or Actions, with a **firewall** that limits internet access (admins configure it) |
| One branch | Pushes only to **one branch**: the PR's branch when you mention @copilot on an existing PR, otherwise a new **`copilot/`** branch. Branch protections and required checks still apply |
| Permission-aware | Acts only for users with **write** permission and ignores other comments. Without write access, your Copilot use there is read-only |
| Workflow approval | By default, Actions on its draft PRs need approval from a user with write permission |
| Attribution | Commits list **you as co-author** when you assign it work. A shared Copilot automation belongs to the repository and its actions are attributed to Copilot |
| Required approvals | The requester **cannot approve** the PR |

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| The agent pushes code | Only write users trigger it; single branch; its credentials allow **simple push only**; workflows need **Approve and run workflows** by default |
| Access to sensitive information | Internet access **firewall-restricted by default** |
| Prompt injection | **Hidden characters** (such as HTML comments) are **filtered** before input reaches the agent |

Admins can let workflows run without approval, but then **unreviewed code could get write access or Actions secrets**: review workflow permissions first.

The agent has **no access to organization or repository Actions secrets and variables** at runtime. It only gets the **Agents** secrets and variables you create for it.

## Known limits

- On **Actions**, it changes only the repository you specify; a **cloud sandbox** session can work across several repositories in one organization.
- Context is the assigned repository by default (MCP can widen it).
- **One branch and one pull request per task.**
- Copilot can sign commits but may not meet other commit-metadata rules.
- On Actions: **Ubuntu x64 or Windows 64-bit** runners, GitHub-hosted or self-hosted. **No macOS runners.**
- Not for EMU personal repositories; only GitHub-hosted repositories.
- The **"Suggestions matching public code" policy is not enforced** by the agent; references may not be provided.
- Without a model picker, it uses **Auto**.
- English is the primary supported language.

## Customize the environment (Actions sessions)

Create **`.github/workflows/copilot-setup-steps.yml`** on the **default branch** with a single job named **`copilot-setup-steps`** that installs dependencies and tools.

- Allowed keys: `steps`, `permissions`, `runs-on`, `services`, `snapshot`, `timeout-minutes` (**≤ 59**).
- `actions/checkout` fetch-depth is overridden to allow safe rollback.
- The workflow runs on its own (so you can test it) and then automatically before the agent starts.
- **Larger runners:** set `runs-on` to the label (for example `ubuntu-4-core`).
- **Git LFS:** `lfs: true` on `actions/checkout`.
- **Firewall:** customize or disable per policy.

## Extend with MCP

MCP is an open standard to connect LLMs to tools and data.

- The agent supports MCP **tools only** (not resources or prompts). **Remote MCP servers that need OAuth are not supported.**
- **Default servers:** **GitHub MCP Server** (issues, PRs, GitHub data with a **read-only token scoped to the current repository**) and **Playwright MCP Server** (web pages inside its environment, localhost).
- Admins configure servers with **JSON in the repository settings**. The agent uses configured MCP tools **without asking each time**, so allow only what it needs; prefer read tools.

## Validate its pull requests

You stay accountable for quality and security:

- Run **CI** (tests, linters, scanning) on every agent PR (after **Approve and run workflows**).
- Inspect high-impact or sensitive areas by hand.
- Ask it for tests ("Add Jest unit tests for all functions in `src/utils/` following repo style").
- Use **rulesets** so agent PRs must pass tests, scanning and linting before merge.
- **Label** agent PRs (`agent-refactor`, `agent-tests`) to monitor and revert.
- Update `.github/copilot-instructions.md` when you see repeated mistakes.

## Responsible use

**How it works:** your task (issue, PR comment or chat message; text, code or images) plus context becomes a **prompt**; the **LLM** analyses it and uses tools; it **generates** a response; it **updates the PR description**, noting resources it could not access. Feedback through @copilot goes back to the model. GitHub uses **red teaming** to test its safety.

**Get better results with a well-scoped task:**

- A clear description of the problem.
- **Acceptance criteria** (for example, should there be unit tests?).
- Hints about which files to change.

Add **custom instructions** so it knows how to build, test and validate. Configure the environment, the firewall and MCP. Use it as a tool, not a replacement. Keep **secure coding** practices (no hard-coded secrets, prevent injection), testing, IP scanning and vulnerability checks. Give feedback with **thumbs down**.

**Limitations:** limited quality for some languages and structures, **biases**, security risks, **inaccurate code**, **public code** matches even when Block is set, and legal and regulatory obligations.

## Watch out

- `copilot-setup-steps.yml` has **no effect** on cloud sandbox sessions.
- The job name must be exactly **`copilot-setup-steps`**.
- The agent **does not** see normal Actions secrets.
- The public code filter is **not** enforced by the cloud agent.

## Official docs

- [Customizing the development environment for Copilot cloud agent](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/customize-the-agent-environment)
- [Customizing or disabling the firewall for Copilot cloud agent](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-the-firewall)
- [Responsible use of Copilot agents](https://docs.github.com/en/copilot/responsible-use/agents)

```quiz
? What must the job in copilot-setup-steps.yml be called?
- setup
+ copilot-setup-steps
- agent-environment
> The workflow lives in .github/workflows on the default branch and must have a single job named copilot-setup-steps.

? How does the agent reduce the risk of prompt injection hidden in an issue?
- It refuses issues with code blocks
+ It filters hidden characters, such as HTML comments, before passing input to the agent
- It only reads the issue title
> Hidden content that GitHub does not render is filtered out.

? Which MCP capability does Copilot in the cloud support?
+ Tools only
- Tools, resources and prompts
- Only remote servers with OAuth
> Only MCP tools are supported, and remote servers that require OAuth are not.

? Which runners can the agent use on GitHub Actions? Choose two.
+ Ubuntu x64
+ Windows 64-bit
- macOS
- Any ARM runner
> Ubuntu x64 and Windows 64-bit, GitHub-hosted or self-hosted. macOS is not supported.

? What makes a task well scoped for the agent?
+ A clear problem description, acceptance criteria and hints about which files to change
- One word in the issue title
- Assigning the issue to several people
> Clear scope plus custom instructions give the best results.

? Which secrets can the agent use at runtime?
- All organization Actions secrets
+ Only the Agents secrets and variables you create for it
- Repository Actions secrets
> It has no access to organization or repository Actions secrets and variables.
```
