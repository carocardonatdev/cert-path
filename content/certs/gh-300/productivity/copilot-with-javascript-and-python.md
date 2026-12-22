---
title: Copilot with JavaScript and Python
order: 5
summary: The two hands-on modules in one page: how Copilot recognises prompts, vague versus specific prompts, start simple then elaborate, cycling suggestions and checking the result.
module: Using GitHub Copilot with JavaScript and with Python (Part 2, modules 5–6)
module-url: https://learn.microsoft.com/en-us/training/modules/introduction-copilot-python/
---
## What the exam asks

These two modules are mostly **exercises** (a JavaScript portfolio and a Python web API in a codespace). The ideas they test are prompting and accepting suggestions.

## How Copilot recognises a prompt

- A **prompt** is input to Copilot: a Chat request, a **comment** describing the code you want, or code you start typing.
- Type a **comment** in a code file (`.py`, `.js`) and wait for the suggestion.
- In **Markdown** files, suggestions need `markdown` set to `true` in the **`github.copilot.enable`** setting.
- The suggestion appears as **grey text**: **Tab** accepts, **Esc** dismisses; `Alt+]` / `Alt+[` (`Option+]` / `Option+[`) cycle through alternatives.

## Vague versus specific prompts

| Vague | Specific |
|---|---|
| `# Create an API endpoint` | `# Create an API endpoint using the FastAPI framework that accepts a JSON payload in a POST request` |
| `// Update the footer.` | `// In App.jsx, hide only the portfolio's email icon by changing siteProps.email. Leave the footer component and the other icons unchanged.` |

A specific prompt names the **file**, the **observable result** and **what must stay the same**. In the module, the right suggestion sets `siteProps.email` to an empty string; one that removes every footer link does not fit.

## Best practices from the modules

- **Start simple, then elaborate:** "create an HTML form with a text field and button", then "Add an event listener to the button to send a POST request to /generate and display the response in a div with id result".
- **Inline suggestions** while you are writing; **Chat** to ask about existing code or discuss a change.
- **Refine in Chat** with **Ask**: "What makes the email icon appear?", then "Show the one-line change that hides it". A focused follow-up beats unrelated detail.
- **Compare alternatives** in the suggestion toolbar.
- **Check the result:** a clear prompt does not guarantee correct code; if more changed than intended, reject it or narrow the request.
- **Open files are context** for inline completions. For Chat, **drag** the file into the input or use **Add Context > Files**, and confirm it appears as an attachment.
- If results are poor, **reword** the prompt or start writing code for Copilot to complete.

## Watch out

- Markdown suggestions are **off by default** until enabled in `github.copilot.enable`.
- Open files help **inline** suggestions; for **Chat**, attach the file explicitly.

## Official docs

- [Using GitHub Copilot with JavaScript (module)](https://learn.microsoft.com/en-us/training/modules/introduction-copilot-javascript/)
- [Configuring GitHub Copilot in your environment](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/set-up-copilot/configure-in-ide)

```quiz
? Which prompt gives Copilot the clearest goal?
- # Create an API endpoint
+ # Create an API endpoint using the FastAPI framework that accepts a JSON payload in a POST request
- # API
> Specific prompts name the framework, the method and the payload.

? You want Copilot suggestions while writing Markdown. What do you change?
+ Set markdown to true in the github.copilot.enable setting
- Rename the file to .py
- Install a Markdown extension for Copilot
> Markdown suggestions are controlled by github.copilot.enable.

? Copilot's suggestion changed more than you asked for. What should you do?
+ Reject it or narrow the request
- Accept it, it is probably better
- Turn off Copilot
> Always compare the result with the behaviour you requested.

? How do you make sure Copilot Chat uses App.jsx?
+ Drag it into the chat input or use Add Context > Files, and check it appears as an attachment
- Just keep it open somewhere
- Mention it in the commit message
> Open files help inline completions; Chat needs the file attached.
```
