---
title: LLMs, the suggestion lifecycle and limitations
order: 2
summary: What LLMs are, their role in Copilot, fine-tuning and LoRA, the lifecycle of a suggestion, and why LLMs can be wrong.
module: Introduction to prompt engineering with GitHub Copilot, unit 5 (Part 1, module 3)
module-url: https://learn.microsoft.com/en-us/training/modules/introduction-prompt-engineering-with-github-copilot/
---
## What the exam asks

- Visualize the code suggestion lifecycle.
- Describe the limitations of LLMs and Copilot.

## What LLMs are

AI models trained to understand, generate and manipulate human language.

- **Volume of training data:** huge amounts of text from many sources.
- **Contextual understanding:** coherent, relevant text in context.
- **Machine learning:** neural networks with **millions or billions of parameters**.
- **Versatility:** they can be tailored to many tasks, domains and languages.

**In Copilot:** the LLM uses the **current file** plus **other open files and tabs** to give context-aware suggestions.

## Fine-tuning and LoRA

**Fine-tuning:** train a **pretrained** model (the **source model**) on a smaller, task-specific **target dataset**.

**LoRA (Low-Rank Adaptation):** instead of retraining the whole network (slow and expensive), it **adds small trainable parts to each layer** and **keeps the original model unchanged**. It saves time and resources and **beats adapters and prefix-tuning**.

## Lifecycle of an inline suggestion

1. You type (or write a comment).
2. The client **gathers context** and builds the prompt.
3. The **proxy** and **toxicity** filters check the prompt.
4. The **model** generates.
5. **Post-processing** checks quality, toxicity and (optionally) public code.
6. The suggestion appears as **ghost text**.
7. You **accept**, accept part, see alternatives or ignore it. If accepted and it matches public code, a **code reference** can be logged.

## Limitations of LLMs and Copilot

| Limitation | Meaning |
|---|---|
| No real understanding or execution | They predict text; they do not run your code |
| Limited context window | They only see part of your project |
| Training cut-off | May not know recent libraries or versions |
| Hallucinations | Invented functions, packages or facts |
| Non-determinism | The same prompt can give different answers |
| Language and domain bias | Better for popular languages and common patterns |
| Security and quality | Can reproduce insecure or poor patterns |

## Watch out

- LoRA **does not change** the original model's weights; it adds small trainable layers.
- "Copilot gives the same answer every time" is false.
- If Copilot ignored a file, think **context**: was it open? Excluded? Did the context window run out?

## Official docs

- [Responsible use of GitHub Copilot features](https://docs.github.com/en/copilot/responsible-use)
- [Supported AI models in GitHub Copilot](https://docs.github.com/en/copilot/reference/ai-models/supported-models)

```quiz
? How does LoRA fine-tuning adapt a model?
+ It adds small trainable parts to each layer and keeps the original model unchanged
- It retrains every parameter from scratch
- It removes layers from the model
> LoRA is cheaper than full fine-tuning and beats adapters and prefix-tuning.

? In fine-tuning, what is the smaller, task-specific dataset called?
- The source model
+ The target dataset
- The context window
> The pretrained model is the source model; the task data is the target dataset.

? Copilot suggests a method that does not exist in the library you use. What is this?
+ A hallucination
- Content exclusion
- Fill-in-the-Middle
> LLMs predict likely text and can invent plausible but wrong APIs.

? Which context does the LLM in Copilot use for completions?
+ The current file plus other open files and tabs
- Only the line you are typing
- Every repository on GitHub
> Keep relevant files open and close unrelated ones.
```
