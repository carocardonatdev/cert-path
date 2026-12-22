---
title: AI models, deployment and configuration
order: 2
summary: How generative models work, choosing a model, deployment options and parameters like temperature.
---
## What the exam asks

- Describe how generative AI models work.
- Identify an appropriate AI model based on its capabilities.
- Identify appropriate model deployment options and configuration parameters.

## Key ideas

**How a language model works:** text is split into **tokens**; each token becomes a vector (**embedding**) that captures meaning; a **transformer** model uses **attention** to weigh the context and predicts the most likely next token, again and again. It was **pre-trained** on large amounts of text and can be adapted further.

**Choosing a model (in the Foundry model catalog):**

| Need | Model type |
|---|---|
| Chat, summaries, reasoning | Large language model (LLM) |
| Simple tasks on a device or at low cost | Small language model (SLM) |
| Text and images in the same prompt | Multimodal model |
| Create images from text | Image-generation model |
| Search by meaning, RAG | Embedding model |
| Speech to text, text to speech | Speech models |

Compare models by quality (benchmarks), cost, speed (latency), context window size and whether they support the input you need.

**Configuration parameters:**

| Parameter | Effect |
|---|---|
| **Temperature** | Lower = more focused and repeatable; higher = more creative and varied |
| **Top P** | Limits choices to the most likely tokens; change temperature *or* top P, not both |
| **Max tokens** | Maximum length of the response |
| **Stop sequences** | Text that ends the response |
| **System message** | Instructions and persona that guide every answer |

**Deployment options:** you deploy a model before you use it. Options include pay-per-use deployments (standard, possibly global to route traffic across regions) and **provisioned throughput** for reserved, predictable capacity. Choose by cost, data residency and predictable performance.

## Watch out

- For factual, consistent answers (for example extracting data), use a **low temperature**.
- An **embedding** is a numeric representation of meaning, not a summary.
- **Grounding** or **RAG** (retrieval-augmented generation) reduces hallucinations by adding your own data to the prompt.

## Official docs

- [Introduction to generative AI and agents](https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/)
- [Introduction to retrieval-augmented generation concepts](https://learn.microsoft.com/en-us/training/modules/rag-fundamentals/)

```quiz
? You want the most consistent, repeatable answers from a model. What do you change?
+ Lower the temperature
- Raise the temperature
- Increase max tokens
> Low temperature makes the model choose the most likely tokens.

? What is an embedding?
- A summary of a document
+ A vector of numbers that represents the meaning of text
- A type of deployment
> Embeddings let you compare texts by meaning, for example in semantic search.

? You need a model that can answer questions about a photo. Which type do you choose?
+ A multimodal model
- An embedding model
- A speech model
```
