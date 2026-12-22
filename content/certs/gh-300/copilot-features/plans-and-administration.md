---
title: Plans, policies and administration
order: 12
summary: Which plan includes which management and customization features, how to choose a plan, organization policies, seats, audit logs and the REST API.
module: Management and customization considerations with GitHub Copilot, unit 2 (Part 1, module 7)
module-url: https://learn.microsoft.com/en-us/training/modules/github-copilot-management-and-customizations/
---
## What the exam asks

- Understand the plans and their management and customization features.
- Configure organization-wide policies; enable Copilot code review policies.
- Use audit log events and manage subscriptions with the REST API.

## Plans

**Individual plans:** Copilot **Free** (with usage limits), **Student**, **Pro**, **Pro+** and **Max**. **Organization plans:** **Business** and **Enterprise**.

### Management policy features

| Feature | Individual | Business | Enterprise |
|---|---|---|---|
| Public code filter | ✅ | ✅ | ✅ |
| User management | ❌ | ✅ | ✅ |
| Data excluded from training by default | Varies* | ✅ | ✅ |
| Enterprise-grade security | ❌ | ✅ | ✅ |
| IP indemnity | ❌ | ✅ | ✅ |
| Content exclusions | ❌ | ✅ | ✅ |
| SAML SSO authentication | ❌ | ✅ | ✅ |
| Requires GitHub Enterprise Cloud | ❌ | ❌ | ✅ |
| Usage metrics | ❌ | ✅ | ✅ |

\* Copilot Student, and teachers who get Copilot Pro free through GitHub Education, are excluded from training by default.

### Customization features

| Feature | Individual | Business | Enterprise |
|---|---|---|---|
| Repository and personal custom instructions | ✅ | ✅ | ✅ |
| **Organization** custom instructions | ❌ | ✅ | ✅ |
| Prompt files | ✅ | ✅ | ✅ |
| MCP | ✅ | ✅ | ✅ |
| Copilot Spaces | ✅ | ✅ | ✅ |

### Choosing a plan

- **Data privacy and security:** Business and Enterprise add content exclusion, organization-wide policies and IP indemnity. **Audit logs** are part of **Business, Enterprise, Pro+ and Max**.
- **Policy management** at organization level: Business and Enterprise.
- **Data collection and retention:** individuals on Free, Pro, Pro+ and Max **choose** whether GitHub uses their interaction data to train models. **GitHub does not use Business or Enterprise data to train models.**
- **IP indemnity:** Business and Enterprise.

Usage is measured in **AI credits** (Enterprise: 3,900 a month per user; Business: 1,900). Plans change: check the docs.

## Administration

**Who manages Copilot:** **organization owners** assign seats and set policies for Business; for Enterprise, **enterprise owners** can set policies that apply to organizations.

**Policies (examples):** allow or block chat in the IDE and on GitHub.com, Copilot CLI, Copilot in the cloud, code review, MCP servers and preview features; **suggestions matching public code**; which **models** are available; **content exclusions** (their own settings page).

**Seats:** assigned per user (directly or through teams); billing is per granted seat.

**Audit log:** records Copilot events such as **policy and setting changes**, **seat assignments** and **content exclusion changes**. It answers "who changed this, and when?". It does **not** record prompts or code.

**REST API:** Copilot user management endpoints list seats, add or remove users and teams, and get seat details; Copilot **metrics** endpoints report usage. Typical use: automate onboarding and offboarding.

## Watch out

- **Content exclusions, IP indemnity, SAML SSO and user management** are **Business/Enterprise** only.
- **Enterprise requires GitHub Enterprise Cloud.**
- Organization custom instructions need **Business or Enterprise**; repository and personal instructions work on every plan.
- Members with an organization seat **inherit** organization policies, such as the public code filter.

## Official docs

- [Plans for GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans)
- [Managing policies and features for Copilot in your organization](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-organization/manage-policies)
- [Reviewing audit logs for Copilot](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/review-audit-logs)
- [REST API for Copilot user management](https://docs.github.com/en/rest/copilot/copilot-user-management)

```quiz
? Which features are only in Copilot Business and Enterprise? Choose two.
+ Content exclusions
+ IP indemnity
- Prompt files
- Copilot Spaces
> Prompt files and Spaces are on every plan. Content exclusions, IP indemnity, SAML SSO and user management need Business or Enterprise.

? Which plan requires GitHub Enterprise Cloud?
- Copilot Business
+ Copilot Enterprise
- Copilot Pro+
> Only Copilot Enterprise requires GitHub Enterprise Cloud.

? Does GitHub use Copilot Business data to train AI models?
- Yes, always
+ No
- Only if the developer opts in
> GitHub does not use Business or Enterprise data for training. Individuals on Free, Pro, Pro+ and Max choose for themselves.

? Who can create organization custom instructions?
- Any user on Copilot Free
+ Organizations on Business or Enterprise
- Only Copilot Pro+ users
> Repository and personal instructions are on every plan; organization instructions need Business or Enterprise.

? An admin wants to know who changed the Copilot model policy last week. Where do they look?
+ The organization audit log
- The user's Copilot Chat history
- The repository README
> Audit logs record policy, setting and seat changes, not prompts or code.

? How can an organization automate adding Copilot seats for new hires?
+ With the REST API for Copilot user management
- By editing copilot-instructions.md
- Through a Copilot Space
> The user management endpoints add and remove users and teams and list seats.
```
