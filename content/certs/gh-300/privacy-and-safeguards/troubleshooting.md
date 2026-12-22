---
title: Troubleshoot common problems
order: 3
summary: Missing suggestions, content exclusions that do not seem to work, poor suggestions, and where to find logs and diagnostics.
module: Management and customization considerations with GitHub Copilot, unit 5 (Part 1, module 7)
module-url: https://learn.microsoft.com/en-us/training/modules/github-copilot-management-and-customizations/
---
## What the exam asks

- Resolve problems with suggestions and with content exclusions.

## Code suggestions are missing

- **Internet connection:** Copilot needs an active connection.
- **Update:** Copilot is built into VS Code, so update **VS Code**; in other IDEs update the **Copilot extension**. Old versions may not talk to the servers.
- **IDE compatibility:** some IDEs need specific configuration or updates.
- **Content exclusions:** the file may be excluded.
- Also check: signed in with the right account? Active plan or seat? Inline suggestions enabled for this language? A policy that disables the feature?

## Content exclusions are not working as expected

- **Delay:** changes can take **up to 30 minutes** to reach IDEs that already loaded the settings. **Reload the content exclusion settings** in the IDE to apply them now.
- **Scope:** organization exclusions apply to users with a seat **from that organization**; repository exclusions to **anyone working in that repository**.
- **Status bar icon:** when an exclusion applies to the file, the Copilot icon has a **diagonal line through it**. Hover it to see whether an organization or the repository disabled Copilot for the file.
- **Tool limits:** **Xcode and Eclipse** support exclusion for **inline suggestions only**.

## Code suggestions are unsatisfactory

- **Clear context:** descriptive comments and meaningful names; open related files and close unrelated ones.
- **Copilot commands** in your IDE (for example slash commands).
- **Prompt length:** a longer, more detailed prompt can help; experiment.

## Logs and diagnostics in VS Code

| Need | Where |
|---|---|
| Connection problems | **Developer: Open Log File** or **Developer: Open Extension Logs Folder** |
| Errors not in the logs | **Help > Toggle Developer Tools** (Electron logs) |
| Network, firewall or proxy | **Developer: Chat Diagnostics** |
| Corporate network | Proxy and certificate settings; allow GitHub's Copilot domains in the firewall |

## Watch out

- "Wait up to **30 minutes** or reload the settings" is the answer for exclusions that do not apply yet.
- The **crossed-out Copilot icon** means an exclusion applies to the file.
- Missing suggestions in **one file only** often means a content exclusion; missing **everywhere** points to sign-in, plan, network or version.

## Official docs

- [Troubleshooting common issues with GitHub Copilot](https://docs.github.com/en/copilot/how-tos/troubleshoot-copilot/troubleshoot-common-issues)
- [Troubleshooting network errors for GitHub Copilot](https://docs.github.com/en/copilot/how-tos/troubleshoot-copilot/troubleshoot-network-errors)

```quiz
? An admin added a content exclusion, but a developer still gets suggestions in that file in VS Code. What is the most likely reason?
+ The change can take up to 30 minutes to reach an IDE; reloading the content exclusion settings applies it now
- Content exclusion does not work in VS Code
- The developer must reinstall Windows
> Changes are delayed in IDEs that already loaded the settings.

? How can a developer tell that a content exclusion applies to the open file?
+ The Copilot icon in the status bar has a diagonal line through it
- The file name turns red
- The editor closes the file
> Hover the icon to see whether the organization or the repository disabled Copilot for the file.

? Copilot gives no suggestions in any file in VS Code. Which check comes first?
- Rename the files
+ Check the internet connection and update VS Code
- Delete the repository
> Copilot needs a connection, and old versions may not communicate with the servers.

? Which techniques improve unsatisfactory suggestions? Choose two.
+ Write descriptive comments and meaningful names
+ Try a longer, more detailed prompt
- Close every file, including the one you are editing
- Turn off Copilot Chat
> Clear context and prompt length both help.
```
