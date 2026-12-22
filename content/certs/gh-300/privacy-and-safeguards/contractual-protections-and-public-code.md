---
title: Contractual protections and matching public code
order: 1
summary: IP indemnity, the Data Protection Agreement, the Trust Center, and how to allow or block suggestions that match public code at organization and personal level.
module: Management and customization considerations with GitHub Copilot, unit 3 (Part 1, module 7)
module-url: https://learn.microsoft.com/en-us/training/modules/github-copilot-management-and-customizations/
---
## What the exam asks

- Describe the contractual protections in Copilot.
- Enable or disable the filter for suggestions matching public code.
- Describe ownership of outputs.

## Contractual protections

| Protection | What it is |
|---|---|
| **IP indemnity** | In **Business and Enterprise**: legal protection against intellectual property claims about Copilot suggestions. Terms depend on your agreement. **Since April 3, 2026, blocking public code matches is no longer required** for coverage under the Microsoft Customer Copyright Commitment |
| **Data Protection Agreement (DPA)** | Describes how GitHub protects your data and complies with privacy regulations |
| **GitHub Copilot Trust Center** | How Copilot works: security, privacy, compliance and IP safeguards |

**Ownership:** GitHub does not claim ownership of suggestions. You are responsible for the code you use, including checking licences when a suggestion matches public code.

## Suggestions matching public code

The filter reduces code overlap with public code and the risk of importing non-secure or non-compliant code.

- **Block:** Copilot checks suggestions, with about **150 characters** of surrounding code, against public code on GitHub; matches are **not shown**.
- **Allow:** matches are shown with a **code reference**: the **licence** of the matching code (or **NOASSERTION**) and the **URL** of the file. In the IDE you can see references in the Copilot log output.

Matches are rare (GitHub reports **under 1%** of suggestions). Code referencing for inline suggestions checks **accepted** suggestions.

### Who controls it

| Scope | Who manages it | What happens |
|---|---|---|
| **Organization** (Business/Enterprise) | Admins | An **optional** policy that blocks or allows matches for all members |
| **Personal account** on an individual plan (Free, Student, Pro, Pro+, Max) | The user | **Allow** or **Block** in personal settings |
| **Seat assigned by an organization** | Organization or enterprise admins | You **inherit** the policy and **cannot override** it |

**Organization admins:** profile picture, **Organizations**, **Settings** next to the organization, **Copilot > Policies**, **Duplicate Detection Filter**, **Suggestions matching public code**: **Allowed** or **Blocked**.

**Individuals:** profile picture, **Settings**, **Copilot** (under *Code, planning, and automation*), **Features**, the **Privacy** section, **Suggestions matching public code**: **Allow** or **Block**. It takes effect immediately.

## Watch out

- The organization setting lives under **Duplicate Detection Filter** in **Copilot > Policies**.
- The personal setting lives under **Copilot > Features > Privacy**.
- With an organization seat you **cannot** change it yourself.
- **Copilot in the cloud does not enforce** this policy (see that topic).
- IP indemnity is for **Business and Enterprise**, not individual plans.

## Official docs

- [Finding public code that matches GitHub Copilot suggestions](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/copilot-for-common-tasks/find-matching-code)
- [GitHub Copilot Trust Center](https://github.com/trust-center)

```quiz
? Where does an organization admin block suggestions matching public code?
+ Organization Settings, Copilot, Policies, Duplicate Detection Filter
- Repository Settings, Branches
- Each user's personal settings
> Admins set Suggestions matching public code to Allowed or Blocked under the Duplicate Detection Filter.

? You have a Copilot Business seat and want to allow public code matches, but your organization blocks them. What can you do?
- Change it in your personal Copilot settings
+ Nothing yourself: you inherit the organization policy
- Install a different extension
> Users with an organization seat cannot override the organization or enterprise policy.

? With the setting on Allow, what does a code reference show?
+ The licence of the matching code (or NOASSERTION) and the URL of the file
- The name of the developer who wrote the original
- Nothing, matches are hidden
> Allow shows matches with a code reference; Block hides them.

? Which plans include IP indemnity?
- Copilot Free and Pro
+ Copilot Business and Enterprise
- Only Copilot Max
> IP indemnity is part of Business and Enterprise; terms depend on the agreement.

? Which document describes how GitHub protects your data and complies with privacy regulations?
+ The Data Protection Agreement (DPA)
- The README
- The Copilot instructions file
> The DPA covers data protection; the Trust Center explains security, privacy, compliance and IP safeguards.
```
