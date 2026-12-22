---
title: Cert Path
description: Questions written for this site from the official docs.
order: 1
---
<!--
Format of each question:

## <id>
domain: <folder name without the number, for example responsible-ai>
Question text (can span several lines and include code blocks).

- A. Option
- B. Option

answer: B          (several right answers: answer: A, C)
es: Explicación corta en español.
en: Detailed explanation in English.
note: Optional note, for example if the answer may be outdated.
source: Where the question comes from.
-->

## cp-1
domain: responsible-ai
A developer accepts a Copilot suggestion that introduces a security vulnerability into production. Who is accountable for the code?

- A. GitHub, because Copilot generated the code
- B. The developer and their team, who accepted and shipped the code
- C. The model provider
- D. No one, because AI-generated code has no owner

answer: B
es: El desarrollador y su equipo son responsables del código que aceptan.
en: Copilot is an assistant. Accountability stays with the people who review, accept and ship the code. That is why validation, code review and security testing are part of responsible use.
source: Cert Path

## cp-2
domain: copilot-features
Which file provides repository-wide instructions that Copilot Chat and Copilot code review use automatically?

- A. .github/copilot-instructions.md
- B. .github/prompts/default.prompt.md
- C. .vscode/settings.json
- D. CODEOWNERS

answer: A
es: Las instrucciones para todo el repositorio van en .github/copilot-instructions.md.
en: Repository-wide custom instructions live in `.github/copilot-instructions.md` and are added to requests automatically. Prompt files (`*.prompt.md`) are reusable prompts that you run on purpose; they are not always on.
source: Cert Path

## cp-3
domain: copilot-features
Your organization gives you a Copilot Business seat. You install Copilot CLI but cannot use it. What is the most likely reason?

- A. Copilot CLI requires Copilot Pro+
- B. The Copilot CLI policy is disabled for your organization
- C. Copilot CLI only runs on macOS
- D. You must use Visual Studio Code to sign in

answer: B
es: Si Copilot viene de una organización, la política de Copilot CLI debe estar habilitada.
en: Copilot CLI works with all Copilot plans, but when your seat comes from an organization or enterprise, an owner must enable the Copilot CLI policy.
source: Cert Path

## cp-4
domain: data-and-architecture
In the lifecycle of a Copilot suggestion, where is the public code filter applied?

- A. In the IDE before the prompt is built
- B. To the generated suggestion, after the model responds
- C. During model training only
- D. In the audit log

answer: B
es: El filtro de código público se aplica a la respuesta del modelo.
en: After generation, suggestions are compared, together with about 150 characters of surrounding code, against public code on GitHub. Depending on the setting, matches are blocked or shown with a code reference.
source: Cert Path

## cp-5
domain: prompt-engineering
Which technique gives Copilot one or more examples of the expected input and output before asking for the result?

- A. Zero-shot prompting
- B. Few-shot prompting
- C. Role prompting
- D. Content exclusion

answer: B
es: Few-shot significa dar ejemplos para que el modelo siga el patrón.
en: Few-shot prompting includes examples in the prompt so the model follows the same pattern. Zero-shot asks without examples.
source: Cert Path

## cp-6
domain: prompt-engineering
Which are part of the "4 S" principles of prompt engineering taught for GitHub Copilot? Choose two.

- A. Single
- B. Speed
- C. Surround
- D. Secure

answer: A, C
es: Las 4 S son Single, Specific, Short y Surround.
en: The 4 Ss are Single (one task), Specific (explicit instructions), Short (concise) and Surround (context such as descriptive file names and related open files).
source: Cert Path

## cp-7
domain: productivity
You need realistic test data for a new feature. Which approach is appropriate?

- A. Copy real customer records from production
- B. Ask Copilot to generate sample data in the format you need
- C. Disable Copilot while creating test data
- D. Use content exclusion on the test folder

answer: B
es: Copilot puede generar datos de ejemplo; nunca uses datos reales de clientes.
en: Generating sample data is a common productivity use case. Real personal data should not be used in tests or pasted into prompts.
source: Cert Path

## cp-8
domain: privacy-and-safeguards
Which Copilot plans support content exclusion?

- A. Copilot Free and Copilot Pro
- B. Copilot Pro+ only
- C. Copilot Business and Copilot Enterprise
- D. All plans, including Free

answer: C
es: La exclusión de contenido es una función de Copilot Business y Enterprise.
en: Content exclusion is configured by repository administrators, organization owners or enterprise owners for users who get Copilot through an organization with a Business or Enterprise plan.
source: Cert Path

## cp-9
domain: privacy-and-safeguards
A file is excluded from Copilot. Which effects does this have? Choose two.

- A. Inline suggestions are not available in that file
- B. Git stops tracking the file
- C. The file's content is not used to answer Copilot Chat questions
- D. The file is encrypted on GitHub

answer: A, C
es: Sin sugerencias en ese archivo y su contenido no se usa en Chat.
en: Excluded content does not get inline suggestions, does not inform suggestions in other files or Chat answers, and is not reviewed by Copilot code review. It does not change Git or encryption.
source: Cert Path

## cp-10
domain: privacy-and-safeguards
Suggestions matching public code are set to "Allow". What happens when a suggestion matches public code?

- A. The suggestion is hidden
- B. It is shown with a code reference, including the licence and the URL of the matching file
- C. The organization owner gets an email
- D. Copilot stops working until the match is removed

answer: B
es: Con "Allow" se muestra la sugerencia con una referencia al código y su licencia.
en: With "Allow", Copilot shows matching suggestions and logs a code reference with the licence type (or NOASSERTION) and the URL of the matching file, so you can decide whether to use it.
source: Cert Path

## cp-11
domain: copilot-features
Who can assign Copilot Business seats and set Copilot policies for an organization?

- A. Any member of the organization
- B. Organization owners
- C. Repository maintainers
- D. Only GitHub support

answer: B
es: Los dueños de la organización asignan asientos y definen políticas.
en: Organization owners manage Copilot Business: seat assignment and policies. In Copilot Enterprise, enterprise owners can also set policies that apply to organizations.
source: Cert Path

## cp-12
domain: data-and-architecture
Why might Copilot suggest a method that does not exist in the library you use?

- A. Content exclusion removed the method
- B. Large language models can hallucinate plausible but wrong code
- C. The audit log changed the suggestion
- D. The public code filter rewrote it

answer: B
es: Los modelos pueden "alucinar" código que parece correcto pero no existe.
en: LLMs predict likely text. They can invent APIs or parameters, especially for less common or newer libraries. Always validate suggestions.
source: Cert Path
