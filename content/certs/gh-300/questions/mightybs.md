---
title: MightyBS practice bank
description: Questions from the MightyBS GH-300 Practice Question Bank (September 2026) that were not already in the CertyIQ set. The other 111 questions of that bank repeat CertyIQ questions; differences in their answers are explained in the CertyIQ notes.
order: 3
---
## mb-25
domain: productivity
Which statements are true about the GitHub Copilot usage metrics API? (Choose two.)

- A. The API can generate detailed reports on code quality improvements made by GitHub Copilot.
- B. The API can track the acceptance rate of code suggestions accepted and used in the organization.
- C. The API can refactor your code to improve productivity.
- D. The API can provide feedback on coding style and standards compliance.
- E. The API can provide Copilot Chat specific suggestions acceptance metrics.

answer: B, E
es: La API de métricas reporta uso: sugerencias aceptadas y su tasa, y actividad de Chat. No evalúa calidad ni estilo.
en: The usage metrics report adoption and engagement: code completions suggested and accepted, the acceptance rate, and Chat activity by mode. They only report usage; they never judge code quality or style, and an API cannot refactor your code.
source: MightyBS GH-300 Practice Question Bank, question 25

## mb-56
domain: copilot-features
Which REST API endpoint is used to modify details about a GitHub Copilot Business subscription? (Choose two.)

- A. Add teams to the Copilot subscription for an organization
- B. Upgrade or downgrade the subscription tier
- C. Migrate Copilot seat assignments between GitHub organizations
- D. Reassign Copilot seats based on GitHub repository size
- E. Remove teams from the Copilot subscription for an organization

answer: A, E
es: La API de gestión de usuarios de Copilot permite agregar y quitar equipos (y usuarios) de la suscripción.
en: The Copilot user management REST API has endpoints to add and remove teams and users from an organization's Copilot subscription, list seat assignments and read billing settings. There are no endpoints to change the plan tier, move seats between organizations or assign seats by repository size.
source: MightyBS GH-300 Practice Question Bank, question 56

## mb-81
domain: copilot-features
An Azure DevOps organization wants to buy GitHub Copilot for its developers and manage their licenses centrally, without paying for GitHub Enterprise licenses. Which plan should it use?

- A. GitHub Copilot Pro
- B. GitHub Copilot Enterprise
- C. GitHub Copilot Business
- D. GitHub Copilot for Azure DevOps

answer: C
es: Copilot Business se puede comprar en una cuenta enterprise dedicada solo a Copilot, sin pagar licencias de GitHub Enterprise.
en: An enterprise account can be used only to assign Copilot Business licenses, with identity provider integration, without paying for GitHub Enterprise seats. Copilot Enterprise requires GitHub Enterprise Cloud, Copilot Pro is a personal plan, and there is no "Copilot for Azure DevOps" plan.
note: Since October 2026, enterprises working with a GitHub or Microsoft account team can also get Copilot included with GitHub Enterprise, and users without a GitHub Enterprise license get "Copilot Standalone". For the exam, the answer is still Copilot Business.
source: MightyBS GH-300 Practice Question Bank, question 81

## mb-94
domain: prompt-engineering
Which two techniques does GitHub recommend for improving prompts to GitHub Copilot? (Choose two.)

- A. Be specific about your requirements and success criteria
- B. Keep every file in the project open so Copilot has all available context
- C. Combine several related tasks into one long prompt so Copilot sees the whole picture
- D. Provide examples of the input, output, or implementation you want

answer: A, D
es: Sé específico y da ejemplos. Abre solo los archivos relevantes y divide las tareas grandes.
en: GitHub's prompt engineering guide says to state your goal and then list specific requirements, and to give examples of inputs, outputs or implementations. It also says to open only the relevant files (closing the rest) and to break complex tasks into smaller ones, so B and C are the opposite of the advice.
source: MightyBS GH-300 Practice Question Bank, question 94

## mb-58
domain: prompt-engineering
What is few-shot prompting?

- A. Giving GitHub Copilot several examples of the input and output you want, so it can infer the pattern before it responds
- B. Telling GitHub Copilot from which sources it should base the response on
- C. Telling GitHub Copilot to try multiple times to answer the prompt
- D. Asking GitHub Copilot to generate code from a description alone, without any examples

answer: A
es: Few-shot = varios ejemplos. Zero-shot = sin ejemplos (opción D). One-shot = un solo ejemplo.
en: Few-shot prompting gives several examples so Copilot can pick up the pattern. A description with no examples is zero-shot prompting, and one example is one-shot. Naming sources or asking for retries are not prompting techniques of this family.
note: Same topic as pdf-69, with different options.
source: MightyBS GH-300 Practice Question Bank, question 58

## mb-117
domain: prompt-engineering
How can you improve the context used by GitHub Copilot? (Choose two.)

- A. By opening the relevant tabs in your IDE
- B. By adding relevant code snippets to your prompt
- C. By adding the important files to your .gitconfig
- D. By adding the full file paths to your prompt of important files

answer: A, B
es: Abre las pestañas relevantes e incluye en el prompt el código que importa. .gitconfig no tiene nada que ver.
en: Copilot uses open files as context, so keep the relevant tabs open, and you can paste or select the relevant code to include it in the prompt. .gitconfig is Git configuration. Typing file paths as plain text is not how you attach files; use chat variables such as #file instead.
note: Same topic as pdf-64, with different options.
source: MightyBS GH-300 Practice Question Bank, question 117
