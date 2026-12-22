---
title: Copilot in the cloud
order: 7
summary: Delegate tasks to the autonomous cloud agent, how it differs from agent mode, enabling and costs, assigning issues (UI, CLI, API), tracking, iterating and troubleshooting.
module: Accelerate development with Copilot in the cloud, units 1 and 3 (Part 2, module 2)
module-url: https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/
---
## What the exam asks

- Manage agent sessions and delegate tasks.
- Distinguish Copilot in the cloud from agent mode in the IDE.
- Enable it and understand its costs.

## What it is

Copilot in the cloud (formerly called the Copilot **coding agent** or **cloud agent**) is an **autonomous, asynchronous** teammate that works **inside GitHub**. Give it a clearly scoped task and it **creates a branch, explores the code, makes a plan and drafts code**, while you decide if and when to open a pull request.

**Good tasks:** bug fixes and regressions, incremental features, more tests, documentation, technical debt and backlog items, dependency upgrades and security fixes, prototypes.

**Availability:** all **paid** Copilot plans; all GitHub-hosted repositories **except** those owned by **managed user accounts** (EMU personal repositories) or where it is disabled.

## Two ways to delegate

1. **Assign an issue** to Copilot: on GitHub.com, GitHub Mobile, or through the API or CLI.
2. **Ask Copilot to make code changes:** from GitHub.com, GitHub Mobile, Copilot CLI, the Copilot app, your IDE, Slack or Microsoft Teams, another MCP-capable agent, or Raycast on macOS. You can pick up the same session elsewhere.

When it finishes it **requests your review**. Mention **@copilot** in a PR comment to make it iterate.

## Cloud agent vs IDE assistants vs agent mode

| | IDE assistant | Agent mode | Copilot in the cloud |
|---|---|---|---|
| Runs | Locally, in your editor | Locally, in your IDE session | **Cloud sandbox** (default) or **GitHub Actions** |
| Branches, commits, PR text | You do them | You do them | **Automated** |
| Visibility | Private session | Private session | Session logs and PR history: the **team** can see each step |
| You steer it | Live | Live | Through **PR review comments** |

**Where it runs:** a **cloud sandbox** is the default. Assigning an **issue** or mentioning **@copilot** in a PR runs the session on **GitHub Actions**. `copilot-setup-steps.yml` customizes **only** Actions sessions.

## Enabling and costs

- **Organization repositories:** organization or enterprise administrators control it.
- **Personal repositories:** your account settings.

It uses two resources:

- **Compute** from your plan's included **GitHub Actions** usage (cloud sandboxes and runners each have their own rate).
- **AI credits** for the models; cost depends on the **model and tokens**. Save capable models for multi-file edits, test generation and larger diffs.

## Assigning an issue

On GitHub.com: open the issue, and under **Assignees** select **Copilot**. Also from the issues list, **GitHub Projects**, **GitHub Mobile**, or `gh issue edit`.

Copilot gets the issue **title, description and existing comments at assignment time**. It does **not see later comments on the issue**: add new information as comments on **its pull request**.

**API:**

- **GraphQL:** check `suggestedActors` lists `copilot-swe-agent`, get the repository ID, then `createIssue` (new issue with Copilot's bot ID) or `replaceActorsForAssignable` (existing issue).
- **REST:** add `copilot-swe-agent[bot]` as an assignee.

## What you see while it works

1. An **👀 reaction** on the issue.
2. A **draft pull request** linked to the issue, on a new **`copilot/`** branch.
3. **"Copilot started work"** (or "started a Copilot session") in the PR timeline; status updates in the PR body and commits on the branch.
4. **Live session logs:** **View session** on the PR (all sessions are on the **Agents** page). **Stop session** stops it.
5. **"Copilot finished work"** and a review request to you.

**Iterate:** mention **@copilot** in a PR comment. Only comments from users with **write** permission are processed. It reacts with 👀 and resumes.

**Approvals:** PRs start as **drafts** and a human must review and merge them. Actions workflows on agent PRs **do not run automatically**: someone with write permission selects **Approve and run workflows**. The person who asked Copilot for the PR **cannot approve it**.

## Troubleshooting

| Problem | Fix |
|---|---|
| Copilot not in the Assignees list | Check the plan supports it and no organization or repository policy disables it |
| EMU personal repository | Not available; use an organization-owned repository |
| "Cannot create a pull request" from Chat | Make sure it is available; in the IDE mention **@github** in the prompt (not needed in Copilot on GitHub) |
| Assigned, nothing happened | Refresh; look for 👀, then the draft PR |
| PR created, no progress | Look for "Copilot started work"; open the session logs |
| Ignores a PR comment | You need **write** access and must mention **@copilot** on the agent's PR |
| Seems stuck | It may recover. **Actions sessions have a 59-minute maximum**; cloud sandbox sessions have no one-hour limit. Unassign and reassign, or repost the comment |
| Workflows not running | **Approve and run workflows** in the merge box |
| Pushes fail CI | Explain how to build, test and lint in `.github/copilot-instructions.md` |
| Firewall warnings | Internet is restricted by default; the warning lists the blocked address; adjust the firewall |
| Images ignored | Maximum image size is **3.00 MiB** |

## Watch out

- **Later comments on the issue are not seen**; comment on the PR instead.
- The requester **cannot** approve the agent's PR.
- 59 minutes applies to **GitHub Actions** sessions, not cloud sandbox sessions.
- Cloud agent = **pull request on GitHub**; agent mode = **edits in your IDE**.

## Official docs

- [About Copilot on GitHub (cloud agent)](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github)
- [Using the Copilot cloud agent via the API](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-via-the-api)

```quiz
? You assigned an issue to Copilot and then added a comment to the issue with new requirements. What happens?
- Copilot reads the comment and updates its work
+ Copilot does not see it; add the information as a comment on its pull request
- The session restarts automatically
> Copilot only gets the title, description and comments that exist at assignment time.

? What is the first sign that Copilot accepted an assigned issue?
+ An eyes (👀) reaction on the issue
- A merged pull request
- An email from GitHub support
> Then it opens a draft PR on a copilot/ branch and starts a session.

? Which user name do you add as an assignee with the REST API?
- github-copilot
+ copilot-swe-agent[bot]
- @copilot
> REST uses copilot-swe-agent[bot]; GraphQL checks suggestedActors for copilot-swe-agent.

? The agent's pull request shows no workflow runs. What do you do?
- Nothing, Copilot runs workflows itself
+ A user with write permission selects Approve and run workflows
- The requester approves the pull request
> Workflows on agent PRs need approval by default, and the requester cannot approve the PR.

? A session on GitHub Actions has been running for a long time. What is its maximum execution time?
- 10 minutes
+ 59 minutes
- 24 hours
> Actions sessions stop at 59 minutes; cloud sandbox sessions have no one-hour limit.

? Where can you NOT use Copilot in the cloud?
- An organization repository on a Business plan
+ A personal repository owned by an Enterprise Managed User
- A personal repository on Copilot Pro
> EMU personal repositories are not supported; use an organization-owned repository.
```
