---
title: Common AI workloads
order: 3
summary: Generative and agentic AI, text analysis, speech, computer vision and information extraction.
---
## What the exam asks

- Identify scenarios for common AI workloads: generative and agentic AI, text analysis, speech, computer vision, information extraction.
- Describe text analysis techniques: keyword extraction, entity detection, sentiment analysis, summarization.
- Identify capabilities of speech recognition and speech synthesis.
- Identify capabilities of computer vision and image-generation models.
- Identify techniques to extract information from text, images, audio and video.

## Key ideas

**Match the scenario to the workload:**

| Scenario | Workload |
|---|---|
| Write an email, answer questions, generate code | Generative AI |
| An assistant that plans steps and uses tools to complete a task | Agentic AI (agents) |
| Is this review positive or negative? | Text analysis: sentiment |
| Find people, places, dates, organizations in text | Text analysis: entity detection (NER) |
| Main topics of a document | Text analysis: key phrase / keyword extraction |
| Short version of a long text | Summarization |
| Convert a call recording to text | Speech recognition (speech to text) |
| Read text aloud with a natural voice | Speech synthesis (text to speech) |
| What is in this image? Where are the objects? | Computer vision: image classification, object detection |
| Read printed or handwritten text in an image | OCR (optical character recognition) |
| Create an image from a description | Image generation |
| Get the total and date from invoices | Information extraction (documents and forms) |

**Agents** combine a model, **instructions**, and **tools** (search, code, APIs). They decide which steps to take to reach a goal.

**Speech recognition** can transcribe in real time or in batches; **speech synthesis** voices can be adjusted for speed, pitch and style (for example with SSML).

## Watch out

- **Classification** says what the image is; **object detection** also says *where* each object is (bounding boxes); **segmentation** marks the exact pixels.
- **Entity detection** finds things like names and places; **key phrase extraction** finds the main ideas.
- **Translation** of speech combines recognition and translation.

## Official docs

- [Introduction to AI concepts](https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/)
- [Introduction to natural language processing concepts](https://learn.microsoft.com/en-us/training/modules/introduction-language/)
- [Introduction to AI speech concepts](https://learn.microsoft.com/en-us/training/modules/introduction-ai-speech/)
- [Introduction to computer vision concepts](https://learn.microsoft.com/en-us/training/modules/introduction-computer-vision/)
- [Introduction to AI-powered information extraction concepts](https://learn.microsoft.com/en-us/training/modules/introduction-information-extraction/)

```quiz
? A company wants to know if customer reviews are positive or negative. Which technique?
+ Sentiment analysis
- Entity detection
- Speech synthesis

? You need to find every person and city mentioned in news articles. Which technique?
- Summarization
+ Entity detection (named entity recognition)
- Key phrase extraction

? Which task returns bounding boxes around each car in a photo?
- Image classification
+ Object detection
- OCR
> Object detection identifies objects and their location in the image.

? An assistant can search your documents, call an API and decide the next step on its own. What is this?
+ An AI agent
- A text-to-speech voice
- An embedding
```
