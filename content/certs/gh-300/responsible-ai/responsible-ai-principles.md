---
title: Responsible AI principles
order: 1
summary: The risks of AI, what responsible AI means, and Microsoft and GitHub's six principles.
module: Responsible AI with GitHub Copilot (Part 1, module 1)
module-url: https://learn.microsoft.com/en-us/training/modules/responsible-ai-with-github-copilot/
---
## What the exam asks

- Describe the risks and limitations of generative AI tools.
- Describe ethical and responsible AI usage.
- Identify potential harms and mitigation strategies of AI usage.

## AI risks

AI brings speed and new ideas, but it also has risks you must manage:

- **Hard to interpret.** It can be difficult to explain why an AI system made a decision, which hurts transparency and accountability.
- **Harmful results.** AI can produce biased decisions or privacy violations without anyone intending it.

The module's answer to these risks has three parts: **governance frameworks**, **transparency** in how AI is used, and **human oversight**.

**Responsible AI** is a way of developing, assessing and deploying AI systems that is safe, trustworthy and ethical. It keeps people and their goals at the centre of design decisions.

## The six principles

Memorise the names and the one-line meaning of each one. Questions usually describe a situation and ask which principle applies.

| Principle | One line | What it looks like in practice |
|---|---|---|
| **Fairness** | AI should treat all people fairly | Similar people get similar results. Review training data, test with balanced samples, use adversarial debiasing, monitor results by user group, allow overrides of unfair scores |
| **Reliability and safety** | AI should perform reliably and safely | Works as designed, responds safely to unexpected conditions, resists manipulation. Safety = minimising physical, emotional and financial harm |
| **Privacy and security** | AI should be secure and respect privacy | Ask for consent, collect only the data needed, anonymise (pseudonymisation, aggregation), encrypt in transit and at rest, protect keys (HSMs, secure vaults, envelope encryption), limit access, audit |
| **Inclusiveness** | AI should empower everyone and engage people | Works for diverse users, is accessible (screen readers, captions, voice), available worldwide and with limited connectivity, built with input from diverse communities |
| **Transparency** | AI should be understandable | Explain how the system works, justify design choices, be honest about capabilities and limits, enable logging, reporting and auditing |
| **Accountability** | People should be accountable for AI systems | The people who build and deploy AI are responsible for how it behaves. They monitor it and reduce risks |

**Tips to tell them apart:**

- **Fairness** vs **inclusiveness**: fairness is about *equal treatment* (no bias in results); inclusiveness is about *access and participation* (everyone can use it and benefit).
- **Transparency** vs **accountability**: transparency is *understanding* how it works; accountability is *who answers* for it.
- **Privacy and security** is the one about data: consent, minimum data, encryption, keys.

## Applied to GitHub Copilot

| Risk | Example with Copilot | Mitigation |
|---|---|---|
| Inaccuracy | Code that looks right but has a logic bug | Read it, test it, review it |
| Security | SQL built by string concatenation, hard-coded secrets | Code review, code scanning, secret scanning |
| Bias | Sample data or names that reflect only one group | Review generated content |
| Outdated knowledge | A deprecated library or API version | Check the docs and versions |
| Intellectual property | A suggestion that matches public code | Public code filter and code references |
| Over-reliance | Accepting suggestions without understanding them | Ask Copilot to explain; keep learning |

## Watch out

- **The developer is always accountable** for the code they accept, not GitHub or the model.
- "Copilot output is secure because it was trained on public code" is a typical **wrong** option.
- When a question describes a harm and asks for the *best* mitigation, prefer the answer that keeps a **human in the loop** and adds **validation**.
- Do not mix up the six principles with similar-sounding words like *efficiency*, *velocity* or *automation*: those are not principles.

## Official docs

- [Responsible use of GitHub Copilot features](https://docs.github.com/en/copilot/responsible-use)
- [Microsoft responsible AI principles](https://www.microsoft.com/en-us/ai/principles-and-approach)

```quiz
? A hiring tool gives different scores to candidates with the same qualifications from different groups. Which principle is broken?
+ Fairness
- Inclusiveness
- Transparency
> Fairness means people in similar situations get similar results. Inclusiveness is about access and participation.

? An AI system logs its decisions so they can be audited, and its team documents its limits. Which principle does this show?
- Accountability
+ Transparency
- Reliability and safety
> Transparency: the system is understandable, honest about its limits and auditable.

? Which practices support the privacy and security principle? Choose two.
+ Collect only the data the AI needs
- Collect extra data in case it is useful later
+ Encrypt sensitive data in transit and at rest
- Share keys widely so the team is not blocked
> Data minimisation, consent, anonymisation, encryption and controlled key access all support privacy and security.

? What three things does the module recommend to reduce AI risk?
+ Governance frameworks, transparency and human oversight
- Faster models, more data and fewer reviews
- Content exclusions, Copilot Pro and agent mode
> Governance, transparency and human oversight let organizations get the benefits of AI while limiting harm.

? Who is accountable for code a developer accepts from Copilot?
- GitHub, because the model produced it
+ The developer and their team
- Nobody, AI output has no owner
> Accountability stays with people. The developer and the team own the code they accept and ship.
```
