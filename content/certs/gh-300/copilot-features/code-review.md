---
title: Code review and pull requests
order: 11
summary: Copilot code review features, requesting a review on GitHub.com, effort levels, reviews in the IDE, path-specific instructions, automatic reviews, approvals and AI credit costs.
module: Leveling up code reviews and pull requests with GitHub Copilot (Part 2, module 4)
module-url: https://learn.microsoft.com/en-us/training/modules/code-reviews-pull-requests-github-copilot/
---
## What the exam asks

- Use Copilot for code review and pull request summaries.
- Use review standards through instructions files; enable code review policies.

## What Copilot adds to reviews

- **PR summaries:** a draft description with a summary and the affected files (description field, **Copilot actions > Summary**).
- **Security fixes:** for example, user input passed to `eval()` in JavaScript, with an inline patch ("replace it with `JSON.parse()`"); `exec()` in Python replaced by `subprocess.run()`.
- **Line-by-line explanations** of unfamiliar code.
- **Drafted comments** based on best practices or team guidelines.
- **Suggestions in "Files changed":** highlight lines and ask for an improvement ("Suggest a cleaner Ruby refactor for this repeated code"), then paste it into your comment.
- **Multiple languages:** improvements that follow each language's conventions.
- **Formatting:** flags badly formatted tables in a PR description and proposes a clean one that follows your style guide.
- **Reviews in the IDE** before you open a PR, and a first review of your **own** PRs before asking teammates.

**Custom review rules** go in **`.github/copilot-instructions.md`** (readability, security, style).

## Request a review on GitHub.com

1. Open the pull request.
2. Under **Reviewers**, next to **Copilot**, select **Request**. The entry shows the **review effort level** (**Balanced** is the default; higher levels go deeper and use more AI credits).
3. Reviews usually finish in **under 30 seconds**.
4. Read the **overview comment**: its assessment (for example **Changes recommended**), the open findings with **severity**, and the effort level. Line comments let you **Commit suggestions**, **Add to batch** or **Ask** Copilot about them.
5. You can also ask Copilot to fix a **human** reviewer's comment ("Suggest a fix for this review comment: Replace `exec()` with a safer function").

By default a Copilot review is a **comment review**, **not an approval**, and does **not count toward required approvals**. Its comments behave like a teammate's: react, resolve, reply.

**Copilot approvals** are **off by default**. Admins can enable them at **enterprise, organization or repository** level; then Copilot's approval **counts** toward required approvals, and repository admins choose **which file paths** it can approve. Every review has an **approval assessment** in the overview comment. Humans keep architecture, trade-offs and final judgment.

## Reviews in the IDE

In **VS Code, Visual Studio, Xcode and JetBrains**, ask Copilot to review changes **before committing**. It applies your repository's custom instructions. IDE reviews use **AI credits**.

## Path-specific instructions

1. Create **`.github/instructions/`**.
2. Add files ending in **`.instructions.md`** (for example `security.instructions.md`).
3. Front matter with **`applyTo`** and a glob: `applyTo: "app/models/**/*.rb"`, `applyTo: "**/*.ts,**/*.tsx"`, or `applyTo: "**"` for everything.
4. Write the guidance in Markdown below.

They guide **Copilot code review** and **Copilot in the cloud** for matching files.

## Automatic reviews

| Scope | Who | Where |
|---|---|---|
| **Your account** | You (Pro, Pro+, Max, or a Business or Enterprise license; **not managed user accounts**) | Profile picture, **Copilot settings**, **Code review**, **Review automations**: **Automatic Copilot code review** |
| **A repository** | Repository admins | **Settings > Rulesets**, new **branch ruleset**, **Automatically request Copilot code review** |
| **An organization** | Organization owners | Organization **Settings > Repository > Rulesets**, with repository name patterns (for example `*service`) |

Options: **Review new pushes**, **Review draft pull requests**, and the **review effort** level. Optionally enable **Require conversation resolution before merging** so authors read Copilot's feedback.

Pair Copilot with **status checks**: Copilot for style and readability, **code scanning** for vulnerabilities, **tests** for functionality.

## Costs and impact

- **AI credits** per review (depend on model and tokens; bigger PRs use more).
- **GitHub Actions runners** for agentic work on PRs: included compute in **private** repositories; **free on standard GitHub-hosted runners in public** repositories; **self-hosted runners do not draw** on included compute.
- **Code completions and next edit suggestions do not consume AI credits.**

**Measure impact:** **PR lead time** (open to merge), **quality indicators** (fewer post-merge issues), **developer experience** feedback.

**Manage credits:** set a **budget with alerts at 75%, 90% and 100%**; use **Balanced** for large changes and **Lite** for simple edits; keep PRs **small**; extra usage is billed if your organization allows it, or move to a plan with more credits.

## Watch out

- A Copilot review is **advisory** unless admins turn on Copilot approvals.
- Repository-wide rules: `.github/copilot-instructions.md`. Per path: `.github/instructions/*.instructions.md` with `applyTo`.
- Automatic reviews for a **repository or organization** use **rulesets**; for **yourself**, use your Copilot settings.
- **Lite** effort for small edits, **Balanced** (default) for large changes.

## Official docs

- [About GitHub Copilot code review](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review)
- [Configuring automatic code review by GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/configure-code-review)
- [Adding repository custom instructions](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions)

```quiz
? By default, does a Copilot review count toward a repository's required approvals?
- Yes, always
+ No, it is a comment review unless admins enable Copilot approvals
- Only in public repositories
> Copilot approvals are off by default and can be enabled at enterprise, organization or repository level.

? You want security rules to apply only to Ruby models during Copilot code review. What do you create?
+ .github/instructions/security.instructions.md with applyTo: "app/models/**/*.rb"
- A CODEOWNERS entry for app/models
- A prompt file in .github/prompts
> Path-specific instructions use applyTo with a glob.

? A repository admin wants every PR to the default branch reviewed by Copilot. What should they use?
- Their personal Copilot settings
+ A branch ruleset with Automatically request Copilot code review
- A GitHub Actions workflow that comments @copilot
> Rulesets automate reviews for a repository (or many, at organization level).

? Which review effort level should a team use for simple documentation edits to save AI credits?
+ Lite
- Balanced
- The highest available
> Balanced is the default for large changes; Lite saves credits on simple edits.

? Which Copilot features do NOT consume AI credits?
- Copilot code review in the IDE
+ Code completions and next edit suggestions
- Copilot code review on pull requests
> Reviews use AI credits; completions and next edit suggestions do not.

? What budget alerts does the module recommend?
+ 75%, 90% and 100%
- 50% only
- 10%, 20% and 30%
> Plan ahead with a budget and alerts at 75%, 90% and 100%.
```
