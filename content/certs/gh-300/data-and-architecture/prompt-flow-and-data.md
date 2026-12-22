---
title: Prompt process flow and data handling
order: 1
summary: The inbound and outbound flow of a prompt (context, proxy, toxicity filter, LLM, post-processing), data retention and training by plan, chat prompt types and context windows.
module: Introduction to prompt engineering with GitHub Copilot, units 3–4 (Part 1, module 3)
module-url: https://learn.microsoft.com/en-us/training/modules/introduction-prompt-engineering-with-github-copilot/
---
## What the exam asks

- Explain data usage, flow and sharing.
- Describe input processing and prompt building.
- Explain proxy filtering and post-processing.

## Inbound flow

**1. Secure transmission and context gathering.** The prompt (a chat message or a comment in code) travels over **HTTPS**. At the same time Copilot collects:

- Code **before and after the cursor**.
- The **file name and type**.
- **Adjacent open tabs**.
- **Project structure** and file paths.
- **Languages and frameworks**.
- **Fill-in-the-Middle (FIM)**: pre-processing that uses both the preceding and the following code.

**2. Proxy filter.** The prompt goes to a **proxy in GitHub's Azure tenant** (or at another model provider). It **blocks attempts to hack the prompt** or make the system reveal how it generates suggestions.

**3. Toxicity filtering.** Before generation it filters **hate speech and inappropriate content** and **personal data** (names, addresses, ID numbers).

**4. Code generation with the LLM.**

## Outbound flow

**5. Post-processing and validation.** The **toxicity filter** removes harmful generated content, then the **proxy** applies final checks:

- **Code quality:** common bugs or vulnerabilities such as **XSS** or **SQL injection**.
- **Matching public code (optional):** blocks suggestions over **~150 characters** that closely resemble public code on GitHub.

If part of the response fails, it is **truncated or discarded**.

**6. Delivery and feedback loop.** Only responses that pass every filter reach you. Copilot learns from your **modifications and rejections**.

**7. Repeat** for each prompt.

## Data handling

| | Free, Pro, Pro+, Max | Business, Enterprise |
|---|---|---|
| Used to train AI models? | **Yes, unless you opt out** (**Allow GitHub to use my data for AI model training**) | **Never** |

**Retention** of completion prompts and suggestions, and of chat inputs and outputs, depends on your **plan, settings and surface** (editor, CLI, GitHub.com). Check the **GitHub Copilot Trust Center** for current periods.

**Chat specifics:** it **formats** responses (highlighted code, options to insert it), keeps a **conversation history** for follow-ups, and has its own retention.

## Prompt types in Copilot Chat

| Type | Example |
|---|---|
| Direct questions | "How do I implement quick sort in Python?" |
| Code-related requests | "Write a function to calculate factorial", "Fix this error" |
| Open-ended queries | "What are the best practices for clean code?" |
| Contextual prompts | "Here's part of my code, can you suggest improvements?" |

## Context windows

The **context window** is how much code and text the model can process at once. Each model has its own size. Break complex problems into **smaller, focused queries** and give **relevant snippets**.

## Watch out

- The proxy filter fights **prompt hacking**; the toxicity filter handles **offensive content and personal data**.
- Filters run **before and after** the model.
- The public code filter is **optional** and works on matches of about **150 characters**.
- The model sees the **prompt the client built**, not your whole repository.

## Official docs

- [GitHub Copilot Trust Center](https://github.com/trust-center)
- [Managing Copilot policies as an individual subscriber](https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies)

```quiz
? What does the proxy filter block in the inbound flow?
+ Attempts to hack the prompt or make the system reveal how it generates suggestions
- All code longer than 150 characters
- Comments written in Spanish
> The proxy sits in GitHub's Azure tenant (or at the model provider) and blocks prompt manipulation.

? Which technique lets Copilot use the code both before and after the cursor?
- Few-shot learning
+ Fill-in-the-Middle (FIM)
- LoRA
> FIM pre-processing considers both preceding and following code.

? Which checks happen in post-processing? Choose two.
+ Code quality checks for vulnerabilities such as XSS and SQL injection
+ The optional filter for suggestions matching public code
- Compiling the code on your machine
- Running your unit tests
> The toxicity filter and the proxy validate the response before delivery.

? On which plans does GitHub never use your data to train AI models?
- Copilot Free and Pro
+ Copilot Business and Enterprise
- Copilot Pro+ and Max
> Individual plans can opt out; Business and Enterprise data is never used for training.

? What should you do when a problem is too big for the model's context window?
+ Break it into smaller, focused queries and give relevant snippets
- Paste the whole repository into one message
- Switch off context
> Context windows are limited and differ by model.
```
