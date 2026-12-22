---
title: Cert Path
description: Questions written for this site from the official docs.
order: 1
---
## cp-1
domain: ai-concepts
A bank finds that its loan approval model rejects more applicants from one neighbourhood for reasons unrelated to credit risk. Which responsible AI principle is most affected?

- A. Transparency
- B. Fairness
- C. Inclusiveness
- D. Reliability and safety

answer: B
es: Es un problema de equidad (fairness): el modelo trata distinto a un grupo.
en: Fairness means AI systems should treat all people fairly and avoid bias. Inclusiveness is about making systems usable by everyone; transparency is about understanding how the system works.
source: Cert Path

## cp-2
domain: ai-concepts
You want a model to produce the same, factual answer every time it extracts data from a contract. Which setting do you lower?

- A. Max tokens
- B. Temperature
- C. Number of deployments
- D. Context window

answer: B
es: Una temperatura baja da respuestas más consistentes.
en: Temperature controls randomness. A low value makes the model choose the most likely tokens, giving more focused and repeatable output.
source: Cert Path

## cp-3
domain: ai-concepts
Which technique identifies people, organizations and locations mentioned in a text?

- A. Sentiment analysis
- B. Key phrase extraction
- C. Entity recognition
- D. Speech synthesis

answer: C
es: El reconocimiento de entidades encuentra personas, organizaciones y lugares.
en: Named entity recognition detects and classifies entities such as people, organizations, places and dates. Key phrase extraction finds the main ideas; sentiment analysis finds opinion.
source: Cert Path

## cp-4
domain: foundry-solutions
In code that calls a model in Microsoft Foundry, what do you pass as the model?

- A. The name of your deployment
- B. Your Azure subscription ID
- C. The name of the resource group
- D. The region

answer: A
es: Se usa el nombre del despliegue (deployment).
en: You deploy a model in your project and then call it by its deployment name.
source: Cert Path

## cp-5
domain: foundry-solutions
Which three elements make up an agent in Microsoft Foundry? Choose three.

- A. A model deployment
- B. Instructions
- C. Tools
- D. A virtual machine

answer: A, B, C
es: Un agente combina modelo, instrucciones y herramientas.
en: A Foundry agent uses a deployed model, instructions that define its behaviour, and tools (such as file search, code interpreter or functions) that let it act.
source: Cert Path

## cp-6
domain: foundry-solutions
You need the vendor, date and total from thousands of scanned receipts, returned as structured fields. Which capability fits best?

- A. Text to speech
- B. Image generation
- C. Information extraction with Azure Content Understanding
- D. Sentiment analysis

answer: C
es: Extraer campos de documentos es extracción de información (Content Understanding).
en: Content Understanding uses an analyzer with a schema to return the fields you want from documents, images, audio or video as structured data.
source: Cert Path
