---
title: Information extraction with Content Understanding
order: 4
summary: Extract fields from documents, forms, images, audio and video with Azure Content Understanding.
---
## What the exam asks

- Extract information from documents and forms by using Azure Content Understanding in Foundry Tools.
- Extract information from images, audio and video by using Content Understanding.
- Build a lightweight application with information extraction capabilities.

## Key ideas

**Azure Content Understanding** turns unstructured content into **structured data** that your app can use. It works with several kinds of input:

| Input | Example of extracted information |
|---|---|
| Documents and forms | Invoice number, date, total, line items |
| Images | Description, objects, text, custom fields |
| Audio | Transcript, speakers, summary, topics |
| Video | Scenes, key frames, transcript, summary |

**How it works:** you use or create an **analyzer** with a **schema**: the list of fields you want (name, type, description). Content Understanding processes the file and returns those fields as JSON, often with confidence values and where in the content each value was found.

**App pattern:** upload or point to the file → call the analyzer → read the JSON result → save it or use it (for example create an expense record).

**Related:** Azure Document Intelligence is the specialized service for documents and forms with prebuilt models (invoices, receipts, IDs) and custom models.

## Watch out

- "Extract fields from many invoices into a database" → information extraction, not summarization.
- The **schema** is what you define to say which fields you want back.

## Official docs

- [Introduction to AI-powered information extraction concepts](https://learn.microsoft.com/en-us/training/modules/introduction-information-extraction/)
- [Azure Content Understanding documentation](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/)

```quiz
? You need the total, date and vendor from thousands of receipts as JSON. Which capability fits best?
+ Information extraction with Content Understanding
- Speech synthesis
- Sentiment analysis

? In Content Understanding, what do you define to say which fields you want returned?
- A system message
+ A schema in the analyzer
- A content exclusion rule

? Which input types can Content Understanding process? Choose two.
+ Audio
+ Video
- Only plain text
- Only PDF files
```
