---
title: Content exclusions
order: 2
summary: Configure exclusions for a repository or organization, what they change, where they work, and when they are not fully effective.
module: Management and customization considerations with GitHub Copilot, unit 4 (Part 1, module 7)
module-url: https://learn.microsoft.com/en-us/training/modules/github-copilot-management-and-customizations/
---
## What the exam asks

- Configure content exclusions for repositories and organizations.
- Analyse their impact on suggestions.
- Identify when they might not be fully effective.

## What it is

Content exclusion tells supported Copilot features to **ignore specified files**. For agents it is a **guardrail that can miss indirect file access, not a filesystem security boundary**.

It is a **Copilot Business and Enterprise** feature. **Repository administrators** and **organization owners** configure it (enterprise owners too, for the enterprise).

## Configure it

**Repository:** repository **Settings**, **Copilot** (under *Code, planning, and automation*), **Content exclusion**, then the box **Paths to exclude in this repository**.

**Organization:** profile picture, **Organizations**, **Settings**, **Copilot > Content exclusion**, then the repositories and paths.

```yaml
# Repository level
- "/scripts/**"
- "secrets.json"
- "*.cfg"

# Organization level: repository name, then paths. "*" means any repository.
octo-repo:
  - "/src/some-dir/kernel.rs"
"*":
  - "**/.env"
```

## What it changes

When a file is excluded:

- **Code completion is not available** in that file.
- Its content **does not inform suggestions in other files**.
- Its content **does not inform Copilot's responses** (Chat).
- It is not reviewed by Copilot code review.

**Trade-off:** more secure and compliant, but **less context**. Excluding a critical configuration file can stop Copilot from suggesting code that depends on it. Choose exclusions carefully.

Exclusions set in an organization or repository within an enterprise apply to all members licensed through Copilot Business or Enterprise.

## When it is not fully effective

| Limitation | Detail |
|---|---|
| **Tool support** | **Visual Studio, VS Code and JetBrains**: inline suggestions, chat and agents. **Xcode and Eclipse**: **inline suggestions only**. Not for **symbolic links** or repositories on **remote filesystems**. **Third-party MCP servers** might not respect it |
| **Indirect file access** | Agents check file paths they can identify in commands and scripts, but can **miss indirect access**. Protect sensitive files with OS permissions or other access controls |
| **Semantic information** | Copilot may still use **type information or hover definitions** that the IDE provides in a non-excluded file |
| **Policy scope** | A **repository's** exclusions apply to **any Copilot user working in that repository**. An **organization's** exclusions apply only to users who get a seat **through that organization**. Anyone else with access to the files still gets suggestions using them |

GitHub's docs also list surfaces without support (for example **Copilot CLI**); check the current support table.

## Watch out

- Repository exclusions: **repository admins**. Organization exclusions: **organization owners**.
- Excluded = no completion in the file, no use in other files, no use in Chat.
- It is **not a security boundary**.
- Xcode and Eclipse: inline suggestions **only**.

## Official docs

- [Content exclusion for GitHub Copilot](https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/content-exclusion)
- [Excluding content from GitHub Copilot](https://docs.github.com/en/copilot/how-tos/configure-content-exclusion/exclude-content-from-copilot)

```quiz
? A file is excluded from Copilot. Which effects does this have? Choose two.
+ Code completion is not available in that file
+ Its content does not inform Copilot Chat responses
- Git stops tracking the file
- The file is encrypted on GitHub
> Excluded content gives no completions, does not inform suggestions in other files and is not used in Chat.

? In which IDEs does content exclusion apply only to inline suggestions?
- VS Code and Visual Studio
+ Xcode and Eclipse
- JetBrains IDEs
> Visual Studio, VS Code and JetBrains cover inline suggestions, chat and agents.

? An organization excluded a file. A contributor with a Copilot seat from a different organization opens the same repository. What happens?
+ The organization's exclusion does not apply to them
- They cannot open the repository
- Their Copilot is disabled everywhere
> Organization exclusions only apply to users with a seat from that organization. Repository exclusions apply to anyone working in the repository.

? Why is content exclusion not a security boundary for agents?
+ Agents can miss indirect access to files, so sensitive files also need OS permissions or other access controls
- Agents ignore all settings
- It only works on weekends
> It is a guardrail; use real access controls for sensitive data.

? Copilot still shows the type of a symbol defined in an excluded file. Why?
- The exclusion failed
+ The IDE can provide semantic information, such as types and hover definitions, in a non-excluded file
- Content exclusion only hides comments
> Semantic information from the IDE is a known limitation.
```
