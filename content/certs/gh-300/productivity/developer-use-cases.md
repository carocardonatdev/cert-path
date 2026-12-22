---
title: Developer use cases
order: 1
summary: Learning new languages, less context switching, documentation, automating boilerplate and sample data, PR workflows, multi-agent patterns, and how Copilot fits developer preferences.
module: Developer use cases for AI with GitHub Copilot, units 2–3 (Part 1, module 8)
module-url: https://learn.microsoft.com/en-us/training/modules/developer-use-cases-for-ai-with-github-copilot/
---
## What the exam asks

- Use Copilot for code generation, refactoring and documentation.
- Accelerate learning and reduce context switching.
- Generate sample data and modernize legacy code.

## Productivity use cases

| Use case | How Copilot helps |
|---|---|
| **Learn a new language or framework** | Context-aware snippets that show how unfamiliar functions work, broad language support, inline API and parameter hints. Example: generate Go code, select it and ask "Explain how this code works" |
| **Minimize context switching** | In-editor help instead of searching online, quick references for method calls and parameters, completion of repetitive patterns |
| **Documentation** | Inline comments, function descriptions (parameters and return values), README structure, consistent documentation style |
| **Automate the boring stuff** | Boilerplate (REST API, class structure), **realistic sample data**, unit tests, code **translation** and refactoring |
| **Advanced boilerplate** | Database schema and ORM, API endpoint scaffolding with validation, configuration per environment (dev, staging, prod), test infrastructure (mocks, fixtures) |
| **Story-driven development** | Turn a user story into models, APIs and frontend, business rules, integration patterns, with error handling and validation built in |
| **PR workflows** | Complete, review-ready changes with docs and tests; pre-submission checks; drafted review comments; alternative implementations; merge conflict help |
| **Collaboration** | Consistent style across the team, juniors learn team patterns, continue someone else's work in their style |
| **Personalized completion** | Learns your patterns: if you switch to your preferred function style, it follows it |

**Cost note:** generating a project with Chat or Copilot in the cloud, and long refactor conversations, consume **AI credits**.

## Orchestrated AI workflows

**Multi-agent pattern:**

- **Draft agent:** generates the implementation.
- **Review agent:** checks quality, security and standards.
- **Documentation agent:** updates docs.
- **Test agent:** writes the test suite.

**Advanced reasoning** (premium) modes help with larger codebases, architecture suggestions, complex refactoring and multi-file coordination. Agent mode and the cloud agent can make **several model calls** per task.

## Aligning with developer preferences

| Preference | What Copilot offers |
|---|---|
| Code generation | **Multiple suggestions** when the intent is ambiguous; **language-specific idioms** |
| Tests and docs | Test cases including **edge cases** you might miss; documentation **stubs**; expanding brief comments |
| Refactoring | Pattern recognition; **modern syntax** (for example newer ECMAScript features); consistency with your style |
| Debugging | Plain-language **error explanations**, **log statements**, extra test cases to isolate hard bugs. It is **not a full debugger** |
| Data science | Statistical functions, visualisations (**Matplotlib, Seaborn, Plotly**), preprocessing (missing values, encoding, scaling), model evaluation |
| Streamlined workflows | IDE-native, context-aware, **minimal configuration** ("it just works") |
| Autonomous tasks | End-to-end features, sensible defaults, **progressive enhancement** (start from generated code and refine) |
| Quality-first automation | Security, error handling and performance built in; project conventions; tests and docs included |

## Watch out

- Copilot **helps** with debugging but is **not a debugger**.
- Sample data must **never** be real personal data.
- Modernizing legacy code still needs **tests** to prove behaviour did not change.
- Generated code is a starting point: review it.

## Official docs

- [GitHub Copilot Chat cookbook](https://docs.github.com/en/copilot/tutorials/copilot-cookbook)
- [Best practices for using GitHub Copilot](https://docs.github.com/en/copilot/get-started/best-practices)

```quiz
? You need realistic test data for a new feature. What is the appropriate approach?
- Copy real customer records from production
+ Ask Copilot to generate sample data in the format you need
- Disable Copilot while creating test data
> Generating sample data is a listed productivity use case; real personal data must not be used.

? Which statement about Copilot and debugging is correct?
+ It explains errors, suggests log statements and test cases, but it is not a full debugger
- It replaces the debugger in your IDE
- It cannot help with errors at all
> The module calls it debugging assistance, not a debugger.

? In a multi-agent pattern, which agent checks the draft for quality, security and standards?
- Draft agent
+ Review agent
- Documentation agent
> Draft, review, documentation and test agents each focus on one part of the work.

? Which libraries does the module mention for data visualisation suggestions? Choose two.
+ Matplotlib
+ Seaborn
- jQuery
- Log4j
> Matplotlib, Seaborn and Plotly.

? What does "progressive enhancement" mean in the module?
+ Start with generated code and refine it, instead of starting from scratch
- Ship code without review
- Turn off suggestions progressively
> It matches developers' preference for iterative development.
```
