---
title: Generative AI apps and agents in Foundry
order: 1
summary: System and user prompts, deploying a model, a chat client with the SDK, and a single-agent solution.
---
## What the exam asks

- Create effective system and user prompts.
- Deploy a model and interact with it in the Foundry portal.
- Create a lightweight chat client with the Foundry SDK.
- Create and test a single-agent solution in the Foundry portal.
- Create a lightweight client application for an agent.

## Key ideas

**Microsoft Foundry** is Azure's platform to build AI apps and agents: a **project** holds your model deployments, agents, data and tools. You work in the Foundry portal or with SDKs.

**Prompts:**

- **System message:** sets the role, tone, rules and limits. *"You are a support assistant for Contoso. Answer only about our products. If you don't know, say so."*
- **User message:** the actual question.
- Good prompts are specific, give context and examples, and say the output format.

**Typical flow to deploy and test a model:** create a project → choose a model from the catalog → deploy it → try it in the **playground** (change the system message and parameters) → use the endpoint and key, or Microsoft Entra ID, from your app.

**Chat client with the SDK (idea in Python):**

```python
# Connect to the project, get an OpenAI-compatible client, send messages
response = client.chat.completions.create(
    model="my-deployment",          # the deployment name
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What is Microsoft Foundry?"},
    ],
)
print(response.choices[0].message.content)
```

Keep the conversation by sending the previous messages again in the list.

**Agents in Foundry:** an agent = a model deployment + **instructions** + **tools** (for example file search over your documents, code interpreter, web grounding or your own functions). You create and test it in the portal, then call it from a small client app that creates a conversation (thread), sends messages and reads the agent's replies.

## Watch out

- In code you use the **deployment name**, not the model family name.
- The **system** role guides behaviour; the **assistant** role holds the model's previous answers.
- Prefer **Microsoft Entra ID** over keys for authentication in real apps.

## Official docs

- [Introduction to generative AI and agents](https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/)
- [Get started with AI apps and agents (learning path)](https://learn.microsoft.com/en-us/training/paths/get-started-ai-apps-agents/)
- [Microsoft Foundry documentation](https://learn.microsoft.com/en-us/azure/foundry/)

```quiz
? Where do you tell a model "Answer only about Contoso products and be polite"?
+ In the system message
- In the max tokens parameter
- In the user message of every question
> The system message defines rules and behaviour for the whole conversation.

? Your code calls a model in Foundry. What value goes in the model parameter?
- The model family, for example "gpt"
+ The name of your deployment
- The Azure subscription ID

? What three parts make up a Foundry agent?
+ A model, instructions and tools
- A database, a key and a region
- A prompt file, a GitHub repo and a policy
```
