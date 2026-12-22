---
title: Prompt engineering foundations
order: 1
summary: The 4 Ss, best practices, zero-shot, one-shot and few-shot prompting, chain prompting and chat history, and role prompting.
module: Introduction to prompt engineering with GitHub Copilot, unit 2 (Part 1, module 3)
module-url: https://learn.microsoft.com/en-us/training/modules/introduction-prompt-engineering-with-github-copilot/
---
## What the exam asks

- Describe prompt structure and principles.
- Use zero-shot and few-shot prompting.
- Apply best practices; describe how chat history is used.

## What prompt engineering is

Crafting **clear instructions** so an AI like Copilot generates code that is **syntactically, functionally and contextually correct** for your project.

## The 4 Ss

| Principle | Meaning |
|---|---|
| **Single** | One well-defined task or question per prompt |
| **Specific** | Explicit, detailed instructions |
| **Short** | Concise and to the point, without overloading Copilot |
| **Surround** | **Descriptive file names** and **related files open** for rich context |

## Best practices built on the 4 Ss

- **Clarity** (Single + Specific): "Write a Python function to filter and return even numbers from a given list." In inline chat, review it and select **Keep** or **Undo**.
- **Context with details** (Surround): comments at the top of the file describing what you want, in short steps (Short). Copilot also uses **parallel open tabs**.
- **Examples:** they show patterns, so the first suggestion is closer and needs fewer revisions. Great for boilerplate, test templates and repetitive code.
- **Assert and iterate:** if the first output is not right, **don't start from scratch**: erase the suggestion, **enrich the comment** with details and examples, and prompt again.

## How Copilot learns from your prompts

| Technique | Examples given | Good for |
|---|---|---|
| **Zero-shot** | None: relies on its training | Common patterns (a Celsius-to-Fahrenheit function from a comment) |
| **One-shot** | **One** example | Consistent implementations that follow your conventions |
| **Few-shot** | **Several** examples | Sophisticated code with several scenarios and edge cases (a greeting that depends on the time of day) |

## Chain prompting and chat history

Complex features often take several turns: create a function, add error handling, add tests, add docs, optimise. Each turn builds on the history, which **grows longer**. **Longer conversations consume more AI credits.**

To manage it:

- **Summarise context:** "Based on our previous discussion about user authentication, now add rate limiting…"
- **Reset** with focused context for a new feature.
- Use **concise references** to earlier work instead of repeating code.

## Role prompting

Tell Copilot to **act as an expert** to get more targeted results first time:

| Role | Example | Typical result |
|---|---|---|
| Security expert | "Act as a cybersecurity expert. Create a password validation function that… follows **OWASP** guidelines." | Input sanitisation, protection against attacks, standard validation |
| Performance expert | "Act as a performance optimization expert. Refactor this sorting algorithm for large datasets." | Better algorithms, memory efficiency, scalability |
| Testing specialist | "Act as a testing specialist. Create comprehensive unit tests for this payment module, including edge cases." | Coverage, edge cases, mocks, error conditions |

## Watch out

- **Surround** is about context (file names, open files), not about wrapping the prompt in quotes.
- **One-shot = one example**; **few-shot = several**; **zero-shot = none**.
- When the answer is poor, iterate on the **same** prompt with more detail rather than writing the code yourself.
- Long chat histories cost credits and can mislead: summarise or start fresh.

## Official docs

- [Prompt engineering for GitHub Copilot Chat](https://docs.github.com/en/copilot/concepts/prompting-and-context/prompt-engineering)
- [Best practices for using GitHub Copilot](https://docs.github.com/en/copilot/get-started/best-practices)

```quiz
? Which are part of the 4 Ss of prompt engineering? Choose two.
+ Single
- Speed
+ Surround
- Secure
> The 4 Ss are Single, Specific, Short and Surround.

? What does the Surround principle recommend?
+ Use descriptive file names and keep related files open
- Put the prompt between quotation marks
- Surround the code with try/catch blocks
> Surround gives Copilot rich context from names and open files.

? You give Copilot one example of a conversion function and ask for a similar one. What technique is this?
- Zero-shot
+ One-shot
- Few-shot
> One example is one-shot; several examples are few-shot.

? The first suggestion is not what you wanted. What does the module recommend?
- Write the code yourself
+ Erase the suggestion, enrich your comment with details and examples, and prompt again
- Switch off Copilot
> Assert and iterate: each round builds Copilot's understanding.

? A chat about one feature has become very long. Why might you summarise or start fresh?
+ Long histories consume more AI credits and can make responses less efficient
- Copilot Chat is limited to three turns
- History is never used by Copilot
> Summarise context, reset with focused context, and use concise references.

? Which prompt is an example of role prompting?
+ "Act as a testing specialist. Create comprehensive unit tests for this payment module."
- "Write tests."
- "#payment.js /explain"
> Role prompting asks Copilot to take an expert's perspective.
```
