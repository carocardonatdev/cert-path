---
title: Copilot in the SDLC and measuring impact
order: 2
summary: How Copilot helps in each SDLC phase, its limitations, the usage metrics REST API, the four-stage measurement framework and the developer survey.
module: Developer use cases for AI with GitHub Copilot, units 4–5 (Part 1, module 8)
module-url: https://learn.microsoft.com/en-us/training/modules/developer-use-cases-for-ai-with-github-copilot/
---
## What the exam asks

- Describe how Copilot supports the software development lifecycle.
- Identify its limitations.
- Measure productivity gains.

## Copilot across the SDLC

| Phase | How Copilot helps |
|---|---|
| **Requirement analysis** | It does **not gather requirements**, but helps turn them into code: rapid prototypes, user stories into functions and classes, API structure |
| **Design and development** | Where it **shines**: boilerplate, design patterns, optimisation, cross-language translation |
| **Testing and QA** | Unit tests, test data, **edge cases**, **assertions**; also test suite architecture, CI test pipelines, quality gates, performance tests |
| **Deployment** | Not directly involved: configuration files, deployment scripts, deployment docs |
| **Maintenance and support** | Bug fix suggestions, refactoring, keeping docs in sync, explaining **legacy code** |

**Orchestration:** a **draft agent** (Copilot) writes code, tests and docs; a **review agent** checks quality, security, performance and architecture before human review. Premium reasoning supports architectural trade-offs, cross-system impact, complex refactoring and integration patterns. A full flow goes analysis → implementation → QA → documentation → deployment.

## Limitations

| Area | Limitation |
|---|---|
| Quality and correctness | Bugs, insecure code, **misreading the broader context** |
| Languages and frameworks | Effectiveness varies; **niche or new technologies** get weaker suggestions |
| Training data | **Bias** and outdated practices; ongoing **copyright** debate |
| Complex problems | Weak at **high-level design** and architecture; **cannot replace human creativity** |

## Measuring productivity

Two tools: the **REST API for Copilot usage metrics** and the **GitHub Copilot Developer Survey**.

### Usage metrics API

Metrics for enterprises, teams and organizations: completions, chat interactions and engagement by editor and language. The endpoints return **download links** to report files, plus the report dates.

| Report | Endpoint |
|---|---|
| Enterprise, latest 28 days | `GET /enterprises/{enterprise}/copilot/metrics/reports/enterprise-28-day/latest` |
| Enterprise, one day | `GET /enterprises/{enterprise}/copilot/metrics/reports/enterprise-1-day?day=YYYY-MM-DD` |
| Users in an enterprise | `.../reports/users-28-day/latest` and `.../reports/users-1-day?day=...` |
| Team membership for a day | `.../reports/user-teams-1-day?day=...` |
| Organization, latest 28 days | `GET /orgs/{org}/copilot/metrics/reports/organization-28-day/latest` |

**Team metrics:** join **each day's users report** with the **user-teams report for the same day**, then aggregate. Do **not** join the 28-day users report with one day's membership, because membership changes.

### Measurement framework

1. **Evaluation:** **leading indicators** such as developer **satisfaction** and **task completion rates**; track IDE daily active users, **completion acceptance rate** and lines changed with AI.
2. **Adoption:** productivity and enablement indicators; find where **training** is needed.
3. **Optimization:** link to organizational goals: **time to market**, **code quality**.
4. **Sustained efficiency:** keep monitoring and adjusting.

### Developer survey

| | Short-form | Long-form |
|---|---|---|
| Cadence | Up to **every two weeks** | **No more than once every four weeks**, especially at the end of evaluation and adoption |
| Focus | Satisfaction, challenges, time saved or wasted | Deeper impact on usage, benefits and team dynamics |
| Example | "How would you feel if you could no longer use GitHub Copilot?" | "When using GitHub Copilot, my team merges code to production faster." |

**Analysis:** **anonymize** responses (privacy), put them in BI tools or spreadsheets, track trends, and act on the challenges.

## Watch out

- Copilot helps most in **design and development**; it does **not** gather requirements or deploy.
- Evaluation stage = **leading indicators** (satisfaction, task completion).
- Long-form survey: at most every **four** weeks; short-form: as often as every **two**.
- The metrics endpoints return **download links**, not inline numbers.

## Official docs

- [REST API endpoints for Copilot usage metrics](https://docs.github.com/en/rest/copilot/copilot-usage-metrics)
- [GitHub Copilot usage metrics](https://docs.github.com/en/copilot/concepts/billing-and-usage/copilot-usage-metrics/copilot-metrics)

```quiz
? In which SDLC phase does Copilot help the most?
- Requirement gathering
+ Design and development
- Deployment
> The module says Copilot truly shines in design and development; it does not gather requirements and is not directly involved in deployment.

? During the evaluation stage of adoption, which indicators should you focus on?
+ Leading indicators such as developer satisfaction and task completion rates
- Only revenue
- The number of repositories
> Later stages look at adoption, organizational goals and sustained efficiency.

? How often should the long-form developer survey run?
- Every day
- Every two weeks
+ No more than once every four weeks
> The short-form survey can run every two weeks; the long-form one at most every four weeks.

? How do you compute team-level usage metrics?
+ Join each day's users report with the user-teams report for the same day, then aggregate
- Join the 28-day users report with today's team membership
- Ask each developer
> Team membership changes, so use matching days.

? Which is a known limitation of Copilot?
+ It may not grasp complex architectural decisions and cannot replace human creativity
- It only supports one programming language
- It always writes secure code
> It excels at code-level tasks, less at high-level design.

? What must you do with developer survey responses?
+ Anonymize them so they cannot be traced to individual developers
- Publish them with names
- Delete them without reading
> Privacy first, then track trends in BI tools or spreadsheets.
```
