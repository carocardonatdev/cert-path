---
title: Text and speech solutions
order: 2
summary: Text analysis apps, spoken prompts with multimodal models, and Azure Speech in Foundry Tools.
---
## What the exam asks

- Build a lightweight application that includes text analysis.
- Respond to spoken prompts by using a deployed multimodal model.
- Build a lightweight application by using Azure Speech in Foundry Tools.

## Key ideas

**Two ways to analyze text:**

1. **Azure Language in Foundry Tools:** ready-made features such as sentiment analysis, entity recognition, key phrase extraction, language detection, PII detection and summarization. You call an endpoint and get structured results (for example a sentiment label and confidence scores).
2. **A generative model with a prompt:** *"Classify the sentiment of this review as positive, negative or neutral and return JSON."* More flexible, but you must design and validate the prompt.

**Spoken prompts with a multimodal model:** some models accept **audio as input**, so a user can ask a question by voice and the model answers directly, without a separate speech-to-text step.

**Azure Speech in Foundry Tools:**

- **Speech to text:** real-time or batch transcription.
- **Text to speech:** natural neural voices; control style, speed and pronunciation with **SSML**.
- **Speech translation:** recognise speech in one language and translate it.

A small app usually: creates a speech configuration with the endpoint or region and authentication → creates a recognizer or synthesizer → handles the result.

## Watch out

- Use the **prebuilt Language feature** when you need consistent, structured results like sentiment scores; use a **generative model** for open, flexible tasks.
- **PII detection** finds personal data (names, phone numbers) so you can redact it.

## Official docs

- [Introduction to natural language processing concepts](https://learn.microsoft.com/en-us/training/modules/introduction-language/)
- [Introduction to AI speech concepts](https://learn.microsoft.com/en-us/training/modules/introduction-ai-speech/)
- [Azure Speech documentation](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/)

```quiz
? You want to read a product description aloud with a natural voice and control the speed. What do you use?
+ Text to speech with SSML in Azure Speech
- Speech to text
- Entity recognition

? Which feature finds phone numbers and names in text so you can hide them?
+ PII detection
- Key phrase extraction
- Language detection

? A user asks a question by voice and a deployed model answers directly from the audio. What kind of model is this?
+ A multimodal model that accepts audio input
- An embedding model
- An image-generation model
```
