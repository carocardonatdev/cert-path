---
title: Validate and operate AI tools
order: 2
summary: Why every suggestion needs checking, and what responsible day-to-day use looks like (study guide objective).
---
## What the exam asks

- Explain the need to validate AI output.
- Identify how to operate GitHub Copilot responsibly.

## Key ideas

**Treat Copilot like a fast junior colleague.** Read the suggestion, understand it, test it and review it before you commit.

**How to validate:**

1. Read the code and check it does what you asked.
2. Run the tests, and ask Copilot to write tests for edge cases too.
3. Review it in a pull request like any other code.
4. Check security: input validation, secrets, dependencies.
5. Check licences if a code reference shows a match with public code.

**Operating responsibly:**

- Give clear prompts and only the context Copilot needs.
- Do not paste secrets, credentials or personal data into prompts.
- Use the organization's policies: public code filter, content exclusions, allowed features and models.
- Give feedback (thumbs up or down) to improve results.
- Keep learning: use Copilot to explain code, not only to write it.

## Watch out

- "Accept the suggestion if it compiles" is never the right answer.
- Copilot does **not** run your tests or guarantee correctness by itself in completions; agents can run commands, but you still review the result.

## Official docs

- [Best practices for using GitHub Copilot](https://docs.github.com/en/copilot/get-started/best-practices)
- [Responsible use of GitHub Copilot features](https://docs.github.com/en/copilot/responsible-use)

```quiz
? Copilot generated a function that compiles. What should you do before committing it?
- Commit it, compiling code is enough
+ Review it, test it and check it for security problems
- Ask Copilot if it is correct and trust the answer
> Validation is the developer's job: understanding, tests, review and security checks.

? Which practice is NOT responsible use of Copilot?
- Writing tests for generated code
+ Pasting a production database password into the chat to get a connection string
- Using the public code filter
> Never share secrets or personal data in prompts.
```
