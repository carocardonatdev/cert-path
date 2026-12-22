---
title: Unit tests: set up and generate
order: 3
summary: VS Code and C# Dev Kit test support, xUnit, NUnit and MSTest projects, Chat view controls, Ask before Agent, prompts that propose then create tests, context, Keep and Undo, and test instructions.
module: Develop unit tests using GitHub Copilot tools, units 2–3 (Part 1, module 9)
module-url: https://learn.microsoft.com/en-us/training/modules/develop-unit-tests-using-github-copilot-tools/
---
## What the exam asks

- Generate unit tests; identify edge cases and write assertions.

## The environment (VS Code + C#)

You need the **.NET 8 SDK or later**, the **C# Dev Kit** extension and a **test framework package**.

**C# Dev Kit gives you:** **Test Explorer** (beaker icon), green **Run/Debug** buttons next to tests, results in the editor and Test Explorer with clickable stack traces, commands such as `Test: Run All Tests`, `Test: Debug Failed Tests`, `Test: Show Output`, and **Testing** settings (for example auto-run on save).

**Supported frameworks:** **xUnit, NUnit and MSTest**. Create a project with **.NET: New Project...** in the command palette:

| Template | Packages added |
|---|---|
| xUnit Test Project | `Microsoft.NET.Test.Sdk`, `xUnit`, `xunit.runner.visualstudio`, `coverlet.collector` |
| NUnit3 Test Project | `Microsoft.NET.Test.Sdk`, `NUnit`, `NUnit3TestAdapter` |
| MSTest Test Project | `Microsoft.NET.Test.Sdk`, `MSTest.TestAdapter`, `MSTest.TestFramework`, `coverlet.collector` |

Then reference the project under test: `dotnet add <test.csproj> reference <app.csproj>`.

**Three stages:** set up the environment, **generate** test code with Copilot, **run and maintain** the tests.

## Chat view controls

Open it with `Ctrl+Alt+I` (Mac `Control+Cmd+I`); it opens in the **Secondary Side Bar**. Before the first prompt set:

| Control | Choose |
|---|---|
| **Session Target** | **Copilot** (the **Local harness is deprecated**, removal planned for February 2027) |
| **Agent** | **Ask** to investigate, **Plan** for a strategy, **Agent** to create and run tests |
| **Language model** | **Auto** or a model that fits the task |
| **Permissions** | Start with **Manual permissions** to approve actions |

## Recommended workflow

1. **Ask first (optional):** with the source attached (**Add Context** or `#selection`), ask "What edge cases should I cover when testing CalculateDiscount?". Ask changes no files.
2. **Inspect the testing setup with Agent**, without editing: framework, where tests go, commands, an example test with the naming, assertion and mocking conventions. **Run existing tests as a baseline** and note existing failures.
3. If there is no framework, ask the agent to **propose** one (for example an xUnit project) **without creating files yet**. `/setupTests` may exist as an **experimental** command.
4. **Propose tests before writing them:** success, failure and **boundary** cases, based on the **requirements**, flagging unclear requirements instead of inventing behaviour.
5. **Create the agreed tests:** keep expected results **independent of the method under test**, don't change application code, run the tests and report the command and pass/fail/skip counts.
6. Review tool approvals and the test files; check meaningful **assertions**.
7. **Keep** or **Undo**.

`/tests` can generate tests if your session lists it; otherwise use natural language.

**Optional helpers:** **Copilot Memory** (paid plans, needs write access) can remember a verified test command for the repository, but you still run a fresh baseline. **Copilot Fusion** (**Fusion High**) can use extra models to critique proposed cases; it is a review aid, not proof of coverage, and uses more credits.

## Context

- **Add Context (+):** files, folders, symbols, selection.
- **Active-file chip**, **drag and drop**.
- **`#` references:** `#file`, **`#selection`**, **`#codebase`** (search the workspace).
- Open Markdown guidelines (testing conventions) and attach them.

Opening a file does **not** guarantee its content is attached: check the chat input.

## Review the agent's changes

- **Review the diff**: no unexpected changes to application code.
- **Keep / Undo:** edits are **already saved to disk** as they are made; **Keep does not stage or commit** and **does not verify** the tests. Changes from terminal commands may need separate checks.
- **Build and run** with the project's commands or Test Explorer.
- **Investigate failures:** setup, wrong expectation or a real bug. **Never weaken assertions, delete or skip tests** just to make them pass.
- Iterate in the same chat; run the smallest set first, then the related suite.
- **Fix Test Failure** (sparkle icon) in Test Explorer, when available.

## Test instructions

Put testing standards in `.github/copilot-instructions.md` or **`AGENTS.md`**, or target test files with `.github/instructions/unit-tests.instructions.md`:

```markdown
---
applyTo: 'Calculator.Tests/**/*.cs'
---
- Use xUnit and the Arrange-Act-Assert pattern.
- Derive expected results from documented requirements, not from the method under test.
- Include relevant boundary and error cases.
```

`applyTo` paths are relative to the **workspace or repository root**. Manage them with **Chat: Open Customizations > Instructions**. Keep the file in source control. Instructions **guide** the agent but are **not guaranteed** to be followed.

## Watch out

- Expected values must come from **requirements**, not from the current implementation (or the test copies the bug).
- **Keep** ≠ commit, and ≠ "the tests are correct".
- Start with **Manual permissions**.
- C# Dev Kit supports **xUnit, NUnit, MSTest**.

## Official docs

- [Testing in VS Code (C#)](https://code.visualstudio.com/docs/csharp/testing)
- [Writing tests with GitHub Copilot](https://docs.github.com/en/copilot/tutorials/write-tests)

```quiz
? Which test frameworks does the C# Dev Kit support?
+ xUnit, NUnit and MSTest
- Jest, Mocha and Jasmine
- Only xUnit
> Create each with .NET: New Project... in the command palette.

? Which permission level does the module recommend when you start generating tests with Agent?
- Full automatic approval
+ Manual permissions
- No permissions
> Manual permissions let you review actions that need confirmation.

? Where should the expected results of generated tests come from?
+ The documented requirements, independent of the method under test
- Whatever the current implementation returns
- Random values
> Tests that copy the implementation will pass even if the code is wrong.

? You select Keep after the agent created tests. What does that do?
+ It keeps the tracked edits; it does not stage, commit or verify them
- It commits and pushes the changes
- It proves the tests are correct
> Agent edits are saved to disk as they happen; Keep clears their pending-review status.

? Which context reference asks Copilot to search the whole workspace?
- #selection
+ #codebase
- @workspace-only
> #selection attaches the editor selection; #codebase searches the workspace.

? A generated test fails. What should you NOT do?
- Check whether the expectation, the setup or the application code is wrong
+ Weaken the assertion so the test passes
- Rerun the related test suite after a fix
> Never weaken assertions, skip or delete tests just to get a pass.
```
