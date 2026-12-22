---
title: Computer vision and image generation
order: 3
summary: Images as input to multimodal models, generating images, and small vision apps.
---
## What the exam asks

- Interpret visual input in prompts by using a deployed multimodal model.
- Create new visual outputs by using generative models.
- Build a lightweight application that includes vision capabilities.

## Key ideas

**Images as input:** a multimodal model can receive an image (as a URL or as encoded data) together with text in the same message: *"Describe this photo"*, *"How many people are wearing helmets?"*, *"Read the text on this sign."*

**Image generation:** a text-to-image model creates new images from a prompt. You can usually set the size, quality and number of images. Write detailed prompts (subject, style, lighting, composition). Generated images are subject to **content filters**.

**Small vision app pattern:** load the image → build the message with text and image → call the deployment → show the answer. For OCR or object detection with structured results, use the prebuilt vision features in Foundry Tools.

## Watch out

- Generating an image ≠ analyzing an image: different models.
- Responsible AI applies: avoid generating images of real people without consent, and disclose that images are AI-generated (transparency).

## Official docs

- [Introduction to computer vision concepts](https://learn.microsoft.com/en-us/training/modules/introduction-computer-vision/)
- [Microsoft Foundry documentation](https://learn.microsoft.com/en-us/azure/foundry/)

```quiz
? You send a photo and the question "What is in this image?" in one request. What do you need?
+ A deployed multimodal model
- A text-to-speech voice
- A provisioned throughput deployment only

? Which model creates a new picture from a text description?
- An OCR model
+ An image-generation model
- An object detection model
```
