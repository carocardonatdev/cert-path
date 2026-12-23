---
title: CertyIQ PDF
description: Unofficial CertyIQ GH-300 practice PDF (180 questions, exact text). Answers that contradict the official docs were corrected; see each note.
order: 2
---
## pdf-1
domain: responsible-ai
Which Microsoft ethical AI principle is aimed at ensuring AI systems treat all people equally?

- A. Privacy and Security
- B. Fairness
- C. Reliability and Safety
- D. Inclusiveness

answer: B
es: Fairness es el principio de tratar a todas las personas por igual.
en: Fairness means AI systems treat everyone fairly and give similar results to people in similar situations. Privacy and security is about data, reliability and safety about dependable behaviour, and inclusiveness about access and participation.
source: CertyIQ GH-300 PDF, question 1

## pdf-2
domain: responsible-ai
What can be done during AI development to minimize bias?

- A. Collect massive amounts of data for training.
- B. Focus on accuracy of the data.
- C. Use diverse data, fairness metrics, and human oversight.
- D. Improve on the computational efficiency and speed.

answer: C
es: Datos diversos, métricas de equidad y supervisión humana reducen el sesgo.
en: Bias is reduced by diverse, balanced training data, measuring fairness across groups, and keeping humans in the loop. More data, accuracy alone or speed do not address bias.
source: CertyIQ GH-300 PDF, question 2

## pdf-3
domain: responsible-ai
Why is it important to ensure the security of the code used in Generative AI (Gen AI) tools?

- A. Ensuring code security prevents unauthorized access and potential data breaches.
- B. Ensuring code security enables the AI system to handle larger datasets effectively.
- C. Ensuring code security maintains the integrity of the AI system.
- D. Ensuring code security supports the development of more advanced AI features.

answer: A
es: Asegurar el código evita accesos no autorizados y filtraciones de datos.
en: Securing the code of Gen AI tools protects against unauthorized access and data breaches. Larger datasets or more features are not security goals.
source: CertyIQ GH-300 PDF, question 3

## pdf-4
domain: responsible-ai
A social media manager wants to use AI to filter content. How can they promote transparency in the platform’s AI operations?

- A. By providing clear explanations about the types of content the AI is designed to filter and how it arrives at its conclusion.
- B. By relying on a well-regarded AI development company.
- C. By regularly updating the AI filtering algorithm.
- D. By focusing on user satisfaction with the content filtering

answer: A
es: Transparencia = explicar qué filtra la IA y cómo decide.
en: Transparency means the system is understandable: explain what it is designed to filter and how it reaches its conclusions. Using a known vendor or updating the algorithm does not make it transparent.
source: CertyIQ GH-300 PDF, question 4

## pdf-5
domain: data-and-architecture
How does GitHub Copilot Chat utilize its training data and external sources to generate responses when answering coding questions?

- A. It primarily relies on the model’s training data to generate responses.
- B. It combines its training data set, code in user repositories, and external sources like Bing to generate responses.
- C. It uses user-provided documentation and exclusively to generate responses.
- D. It primarily uses search results from Bing to generate responses.

answer: B
es: Combina su entrenamiento, el código del repositorio y fuentes externas.
en: Copilot Chat combines the model's training with context from your code and repositories and, where web search is enabled, external results such as Bing.
note: Web search with Bing depended on a policy and has changed over time. Check the current docs.
source: CertyIQ GH-300 PDF, question 5

## pdf-6
domain: responsible-ai
Which principle emphasizes that AI systems should be understandable and provide clear information on how they work?

- A. Fairness
- B. Accountability
- C. Transparency
- D. Inclusiveness

answer: C
es: Transparency: los sistemas deben ser comprensibles.
en: Transparency says AI systems should be understandable and explain how they work, including their capabilities and limitations.
source: CertyIQ GH-300 PDF, question 6

## pdf-7
domain: responsible-ai
Which of the following is a risk associated with using AI?

- A. AI replaces the need for developer opportunities in most fields.
- B. AI eliminated the need for data privacy regulations.
- C. AI algorithms are incapable of perpetuating existing biases.
- D. AI systems can sometimes make decisions that are difficult to interpret.

answer: D
es: Un riesgo es que la IA tome decisiones difíciles de interpretar.
en: A known AI risk is that systems can make decisions that are hard to interpret, which hurts transparency and accountability. AI does not remove the need for privacy rules, and it can perpetuate existing biases.
note: The PDF marks C ("AI algorithms are incapable of perpetuating existing biases"), which is false: AI can reproduce bias. The Microsoft Learn module lists hard-to-interpret decisions as a risk, so D is used here.
source: CertyIQ GH-300 PDF, question 7 (the PDF marks C)

## pdf-8
domain: data-and-architecture
What types of prompts or code snippets might be flagged by the GitHub Copilot toxicity filter? Each correct answer presents part of the solution. (Choose two.)

- A. Hate speech or discriminatory language (e.g., racial slurs, offensive stereotypes)
- B. Sexually suggestive or explicit content
- C. Code that contains logical errors or produces unexpected results
- D. Code comments containing strong opinions or criticisms

answer: A, B
es: El filtro de toxicidad detecta discurso de odio y contenido sexual.
en: The toxicity filter blocks hate speech, discriminatory language and sexual or offensive content (and filters personal data). Logic errors or strong opinions in comments are not toxicity.
source: CertyIQ GH-300 PDF, question 8

## pdf-9
domain: responsible-ai
How can the concept of fairness be integrated into the process of operating an AI tool?

- A. Focusing on accessibility will ensure fairness.
- B. Training AI data and algorithms to be free from biases will ensure fairness.
- C. Regularly monitoring the AI tool’s performance will ensure fairness in its outputs.
- D. Focusing on collecting large datasets for training will ensure fairness.

answer: C
es: Monitorear el desempeño de la herramienta ayuda a mantener la equidad.
en: Operating an AI tool fairly means monitoring its results over time, for example across user groups, and correcting unfair outcomes. Accessibility belongs to inclusiveness, and big datasets do not guarantee fairness.
note: The PDF marks A (accessibility), and the MightyBS practice bank (question 35) marks B (training free from bias). Accessibility is the inclusiveness principle. The Microsoft Learn module lists both reviewing training data and monitoring model performance across user segments as fairness techniques; C is kept because the question asks about operating the tool. Medium confidence: if the exam offers both, think about whether it asks about building or operating.
source: CertyIQ GH-300 PDF, question 9 (the PDF marks A)

## pdf-10
domain: responsible-ai
What are the potential risks associated with relying heavily on code generated from GitHub Copilot? Each correct answer presents part of the solution. (Choose two.)

- A. GitHub Copilot may introduce security vulnerabilities by suggesting code with known exploits.
- B. GitHub Copilot’s suggestions may not always reflect best practices or the latest coding standards.
- C. GitHub Copilot may increase development lead time by providing irrelevant suggestions.
- D. GitHub Copilot may decrease developer velocity by requiring too much time in prompt engineering.

answer: A, B
es: Riesgos: vulnerabilidades y código que no sigue buenas prácticas.
en: Generated code can contain security vulnerabilities and may not follow current best practices, so it must be reviewed. Irrelevant suggestions or prompt time are not the main risks.
source: CertyIQ GH-300 PDF, question 10

## pdf-11
domain: responsible-ai
Why might a Generative AI (Gen AI) tool create inaccurate outputs?

- A. The Gen AI tool is programmed with a focus on creativity over factual accuracy.
- B. The Gen AI tool is experiencing downtime and is not fully recovered.
- C. The training data might contain biases or inconsistencies.
- D. The Gen AI tool is being overloaded with too many requests at once.

answer: C
es: Los datos de entrenamiento pueden tener sesgos o inconsistencias.
en: Gen AI predicts from its training data; biased, outdated or inconsistent data leads to inaccurate output. Load or downtime does not make answers inaccurate.
source: CertyIQ GH-300 PDF, question 11

## pdf-12
domain: productivity
What should developers consider when relying on GitHub Copilot for generating code that involves statistical analysis?

- A. GitHub Copilot will automatically correct any statistical errors found in the user’s initial code.
- B. GitHub Copilot can independently verify the statistical significance of results.
- C. GitHub Copilot can design new statistical methods that have not been previously documented.
- D. GitHub Copilot’s suggestions are based on statistical trends and may not always apply accurately to specific datasets.

answer: D
es: Las sugerencias se basan en patrones y pueden no aplicar a tus datos.
en: Copilot suggests code from patterns it learned; it does not verify statistical significance or know your dataset. Always validate statistical code.
source: CertyIQ GH-300 PDF, question 12

## pdf-13
domain: copilot-features
What is the primary role of the ‘/optimize’ slash command in Visual Studio?

- A. Translates code into a more performant language.
- B. Automatically formats the code according to the selected style guide.
- C. Summarizes your documentation into more maintainable and readable formats.
- D. Enhances the performance of the selected code by analyzing its runtime complexity.

answer: D
es: /optimize mejora el rendimiento del código seleccionado.
en: In Visual Studio, /optimize analyses the selected code (for example its runtime complexity) and suggests faster versions. It does not translate to another language or format code.
note: Slash commands differ by IDE and change over time. Type / to see what your version offers.
source: CertyIQ GH-300 PDF, question 13

## pdf-14
domain: copilot-features
Which GitHub Copilot plan could an Azure DevOps organization use without requiring a GitHub Enterprise license?

- A. GitHub Copilot Enterprise
- B. GitHub Copilot for Azure DevOps
- C. Copilot Teams
- D. GitHub Copilot Individual

answer: B
es: Se puede comprar Copilot para organizaciones de Azure DevOps sin GitHub Enterprise.
en: Microsoft offers Copilot Business for organizations that use Azure DevOps and do not have GitHub Enterprise; it is billed through Azure. Copilot Individual is for personal accounts, and Copilot Teams is not a plan.
note: The official offer is called "GitHub Copilot Business for non-GHE customers". The PDF calls it "GitHub Copilot for Azure DevOps".
source: CertyIQ GH-300 PDF, question 14

## pdf-15
domain: copilot-features
Which of the following steps correctly demonstrates how to establish an organization-wide policy for GitHub Copilot Business to restrict its use to certain repositories?

- A. Create a copilot.policy file in each repository
- B. Create a copilot.policy in the .github repository
- C. Configure the policies in the organization settings
- D. Apply policies through the GitHub Actions configuration

answer: C
es: Las políticas se configuran en la configuración de la organización.
en: Copilot Business policies are set in the organization settings (Copilot > Policies). There is no copilot.policy file and Actions are not used for this.
source: CertyIQ GH-300 PDF, question 15

## pdf-16
domain: copilot-features
What type of information can you retrieve through GitHub Copilot Business Subscriptions via REST API? Each correct answer presents part of the solution. (Choose two.)

- A. View code suggestions for a specific user
- B. List all GitHub Copilot seat assignments for an organization
- C. Get a summary of GitHub Copilot usage for organization members
- D. List of all unsubscribed GitHub Copilot members within an organization

answer: B, C
es: La API REST lista asientos y da un resumen de uso.
en: The REST API lists Copilot seat assignments and returns usage metrics for organization members. It never shows a user's code suggestions.
note: The older usage summary endpoints were replaced by the Copilot usage metrics reports in 2026.
source: CertyIQ GH-300 PDF, question 16

## pdf-17
domain: copilot-features
What is the best way to share feedback about GitHub Copilot Chat when using it on GitHub Mobile?

- A. The feedback section on the GitHub website.
- B. By tweeting at GitHub’s official X (previously known as Twitter) account.
- C. Use the emojis in the Copilot Chat interface.
- D. The Settings menu in the GitHub Mobile app.

answer: C
es: En GitHub Mobile, la retroalimentación se da con los íconos del chat.
en: In GitHub Mobile you rate Copilot Chat responses directly in the chat interface (the reaction icons under a response).
source: CertyIQ GH-300 PDF, question 17

## pdf-18
domain: copilot-features
What specific function does the ‘/fix’ slash command perform?

- A. Proposes changes for detected issues, suggesting corrections for syntax errors and programming mistakes.
- B. Converts pseudocode into executable code, optimizing for readability and maintainability.
- C. Generates new code snippets based on language syntax and best practices.
- D. Initiates a code review with static analysis tools for security and logic errors.

answer: A
es: /fix propone correcciones para problemas detectados.
en: /fix proposes fixes for problems in the selected code, such as syntax errors and programming mistakes. It does not convert pseudocode or run static analysis.
source: CertyIQ GH-300 PDF, question 18

## pdf-19
domain: data-and-architecture
Which GitHub Copilot pricing plans include features that exclude your GitHub Copilot data like usage, prompts, and suggestions from default training GitHub Copilot? (Choose two.)

- A. GitHub Copilot Codespace
- B. GitHub Copilot Business
- C. GitHub Copilot Individual
- D. GitHub Copilot Enterprise

answer: B, D
es: Business y Enterprise no usan tus datos para entrenar.
en: GitHub does not use Copilot Business or Enterprise data (prompts, suggestions, usage) to train models. Individual plans can opt out, but are included by default.
note: "Copilot Individual" is now Copilot Pro; "Copilot Codespace" is not a plan.
source: CertyIQ GH-300 PDF, question 19

## pdf-20
domain: copilot-features
When using an IDE with a supported GitHub Copilot plug-in, which Chat features can be accessed from within the IDE? Each correct answer presents part of the solution. (Choose two.)

- A. Explain code and suggest improvements
- B. Find out about releases and commits
- C. Generate unit tests
- D. Plan coding tasks

answer: A, C
es: En el IDE, Chat explica código y genera pruebas.
en: Copilot Chat in the IDE explains code, suggests improvements and generates unit tests. Release and commit questions are a GitHub.com scenario.
source: CertyIQ GH-300 PDF, question 20

## pdf-21
domain: copilot-features
Which Copilot Enterprise features are available in all commercially supported IDEs?

- A. Knowledge bases
- B. Chat
- C. Inline suggestions
- D. Pull request summaries

answer: B, C
es: Chat y sugerencias inline están en todos los IDE soportados.
en: Inline suggestions and Chat are available in all supported IDEs. Pull request summaries are on GitHub.com, and knowledge bases were a GitHub.com Enterprise feature.
note: Knowledge bases were retired and replaced by Copilot Spaces.
source: CertyIQ GH-300 PDF, question 21

## pdf-22
domain: privacy-and-safeguards
What two options navigate to configure duplicate detection? Each correct answer presents part of the solution. (Choose two.)

- A. Organization settings → Copilot → Policies
- B. Enterprise settings → Copilot → Policies
- C. Repository settings → Copilot → Policies
- D. User settings → Copilot → Policies

answer: A, B
es: El filtro de duplicados se configura en Policies de organización o empresa.
en: The duplicate detection filter (suggestions matching public code) is a policy under Organization settings > Copilot > Policies, or the Enterprise policies. Repositories do not have this policy.
source: CertyIQ GH-300 PDF, question 22

## pdf-23
domain: productivity
What kind of insights can the GitHub Copilot usage metrics API provide to help evaluate the effectiveness of GitHub Copilot? Each correct answer presents part of the solution. (Choose two.)

- A. The API can generate detailed reports on code quality improvements made by GitHub Copilot.
- B. The API can track the number of code suggestions accepted and used in the organization.
- C. The API can provide feedback on coding style and standards compliance.
- D. The API can provide Copilot Chat specific suggestions acceptance metrics.
- E. The API can refactor your code to improve productivity.

answer: B, D
es: La API de métricas mide sugerencias aceptadas y uso de Chat.
en: The usage metrics API reports adoption: suggestions shown and accepted, active users, and Copilot Chat usage. It does not judge code quality or refactor code.
source: CertyIQ GH-300 PDF, question 23

## pdf-24
domain: copilot-features
How do you generate code suggestions with GitHub Copilot in the CLI?

- A. Describe the project’s architecture → Use the copilot generate command → Accept the generated suggestion.
- B. Type out the code snippet → Use the copilot refine command to enhance it → Review the suggested command.
- C. Write code comments → Press the suggestion shortcut → Select the best suggestion from the list.
- D. Use ‘gh copilot suggest’ → Write the command you want → Select the best suggestion from the list.

answer: D
es: Con la extensión gh: gh copilot suggest y eliges la sugerencia.
en: With the older GitHub CLI extension you ran gh copilot suggest, described the command, and chose a suggestion.
note: This is the old gh copilot extension. The current Copilot CLI is the copilot command (interactive, or copilot -p "...").
source: CertyIQ GH-300 PDF, question 24

## pdf-25
domain: copilot-features
Which of the following are true about code suggestions? Each correct answer presents part of the solution. (Choose two.)

- A. Code suggestions are limited to single-line suggestions
- B. Code suggestions are guaranteed to not expose known security vulnerabilities
- C. Code suggestions will always compile or run without modifications
- D. You can use keyboard shortcuts to accept the next word in a suggestion
- E. Alternative code suggestions can be shown in a new tab

answer: D, E
es: Puedes aceptar palabra por palabra y ver alternativas en otra pestaña.
en: You can accept the next word with a shortcut (Ctrl+Right arrow) and open alternative suggestions in a separate panel. Suggestions can be multi-line and are never guaranteed to be secure or to compile.
source: CertyIQ GH-300 PDF, question 25

## pdf-26
domain: copilot-features
What reasons could apply if code suggestions are not working in your editor? (Choose three.)

- A. You do not have an active internet connection
- B. Your programming language is not supported
- C. You are working in files included in your .gitignore
- D. You do not have a valid GitHub Copilot license
- E. Your content exclusion is active and blocks the use of GitHub Copilot

answer: A, B, D
es: Sin internet, lenguaje no soportado o sin licencia, no hay sugerencias.
en: Suggestions stop without an internet connection, a valid Copilot license or a supported language. .gitignore does not affect Copilot.
note: A content exclusion also stops suggestions in the excluded file, so E can be true too; the PDF lists three answers.
source: CertyIQ GH-300 PDF, question 26

## pdf-27
domain: productivity
How can the insights gained from the metrics API be used to improve the development process in conjunction with GitHub Copilot?

- A. Real-time debugging and error resolution statistics.
- B. Automated generation of complete project documentation.
- C. Detailed analysis of GitHub Copilot’s suggestions vs. manual coding.
- D. Insights on the types of coding languages where GitHub Copilot is most helpful.

answer: D
es: Las métricas muestran el uso por lenguaje (y por editor y modelo), así sabes dónde Copilot ayuda más.
en: The Copilot usage metrics break usage and accepted suggestions down by language, editor and model, so you can see where Copilot helps most and focus enablement there. They do not compare Copilot with manual coding, debug code or write documentation.
note: Changed from C, D in December 2026: the usage metrics reference lists breakdowns by language, model and feature, and no comparison with manual coding. The MightyBS practice bank (question 47) also marks only the languages option.
source: CertyIQ GH-300 PDF, question 27 (the PDF marks C, D)

## pdf-28
domain: copilot-features
How can users provide feedback about GitHub Copilot Chat using their IDE?

- A. By emailing the support team directly.
- B. Through the “Share Feedback” button in the Copilot Chat panel.
- C. By filling out a feedback form on the GitHub website.
- D. By posting on the GitHub forums.

answer: B
es: En el IDE se da retroalimentación desde el panel de Copilot Chat.
en: Feedback is given from the Copilot Chat panel in the IDE (for example the thumbs up and down under a response or the feedback option).
note: Older material calls it "Share Feedback"; in current VS Code it is the thumbs up and down buttons.
source: CertyIQ GH-300 PDF, question 28

## pdf-29
domain: copilot-features
GitHub Copilot in the Command Line Interface (CLI) can be used to configure the following settings: Each correct answer presents part of the solution. (Choose two.)

- A. Usage analytics
- B. The default editor
- C. The default execution confirmation
- D. GitHub CLI subcommands

answer: A, C
es: La CLI permite configurar analíticas de uso y la confirmación de ejecución.
en: The gh copilot CLI extension's config let you set usage analytics and the default execution confirmation.
note: This was the old gh copilot extension (gh copilot config). The current Copilot CLI uses slash commands, flags and config files.
source: CertyIQ GH-300 PDF, question 29

## pdf-30
domain: copilot-features
What types of content can GitHub Copilot Knowledge Base answer questions about? Each correct answer presents part of the solution. (Choose three.)

- A. compiled binaries
- B. code snippets
- C. design patterns
- D. screenshots
- E. documentation

answer: B, C, E
es: Las knowledge bases respondían sobre código, patrones y documentación.
en: Knowledge bases indexed Markdown documentation in repositories, so they answered about code snippets, design patterns and documentation, not binaries or screenshots.
note: Knowledge bases were retired; Copilot Spaces replace them and also accept uploads.
source: CertyIQ GH-300 PDF, question 30

## pdf-31
domain: copilot-features
If you are working on open source projects, GitHub Copilot Individual can be paid:

- A. Through an invoice or a credit card
- B. Through an Azure Subscription
- C. Based on the payment method in your user profile
- D. N/A - Copilot Individual is a free service for all open source projects

answer: C
es: Un plan individual se cobra al método de pago de tu cuenta personal. No es gratis para todo proyecto open source.
en: An individual plan is charged to the payment method on your personal GitHub account. Only verified maintainers of popular open source projects (and verified teachers) get Copilot Pro free, and students get Copilot Student, so D is false. Invoices are for organizations and enterprises.
note: Changed from D in December 2026: the PDF's own explanation already said Copilot is not free for every open source project, and the MightyBS practice bank (question 26) also marks the payment method. "Individual" is now Copilot Pro.
source: CertyIQ GH-300 PDF, question 31 (the PDF marks D)

## pdf-32
domain: copilot-features
What is the primary purpose of organization audit logs in GitHub Copilot Business?

- A. To track the number of lines of code suggested by Copilot
- B. To assign software licenses within the organization
- C. To monitor code conflicts across repositories
- D. To monitor administrator activities and actions within the organization

answer: D
es: Los audit logs registran las acciones de administradores en la organización.
en: Audit logs record who changed what: policy and setting changes, seat assignments and other admin actions. They do not count lines of code.
source: CertyIQ GH-300 PDF, question 32

## pdf-33
domain: data-and-architecture
How long does GitHub retain Copilot data for Business and Enterprise? Each correct answer presents part of the solution. (Choose two.)

- A. Prompts and Suggestion: Retained for 28 days
- B. Prompts and Suggestions: Not retained
- C. User Engagement Data: Kept for Two Years
- D. User Engagement Data: Kept for 1 Year

answer: A, C
es: Prompts/sugerencias: 28 días; datos de uso: dos años.
en: For Business and Enterprise, prompts and suggestions outside the IDE were retained for up to 28 days, and user engagement data for two years. IDE completion prompts were not retained.
note: Retention depends on the surface and changes over time. Check the GitHub Copilot Trust Center.
source: CertyIQ GH-300 PDF, question 33

## pdf-34
domain: copilot-features
How does GitHub Copilot Enterprise assist in code reviews during the pull request process? (Choose two.)

- A. It generates a prose summary and bulleted list of key changes for pull requests.
- B. It can answer questions about the changeset of the pull request.
- C. It automatically merges pull requests after an automated review.
- D. It can validate the accuracy of the changes in the pull request.

answer: A, B
es: Genera resúmenes del PR y responde preguntas sobre los cambios.
en: Copilot on GitHub.com writes a pull request summary (prose and a list of key changes) and answers questions about the changes. It never merges automatically or proves changes are correct.
source: CertyIQ GH-300 PDF, question 34

## pdf-35
domain: copilot-features
How can you get multiple suggestions from GitHub Copilot?

- A. By using the inline chat functionality with the command/multiple
- B. By using @workspace in the chat window
- C. By opening the completions panel in your editor
- D. By asking for multiple suggestions using comments in your code

answer: C
es: Se ven varias sugerencias en el panel de completions.
en: You can open a panel with several completions in the editor. You can also cycle alternatives with Alt+] and Alt+[.
note: In current VS Code the main way is the suggestion toolbar or Alt+] / Alt+[.
source: CertyIQ GH-300 PDF, question 35

## pdf-36
domain: copilot-features
What GitHub Copilot pricing plan gives you access to your company’s knowledge bases?

- A. GitHub Copilot Enterprise
- B. GitHub Copilot Individual
- C. GitHub Copilot Business
- D. GitHub Copilot Professional

answer: A
es: Las knowledge bases eran de Copilot Enterprise.
en: Knowledge bases were a Copilot Enterprise feature.
note: Knowledge bases were retired and replaced by Copilot Spaces, which work on all plans.
source: CertyIQ GH-300 PDF, question 36

## pdf-37
domain: copilot-features
Which Copilot Individual features are available when using a supported extension for Visual Studio, VS Code, or JetBrains IDEs? Each correct answer presents part of the solution. (Choose two.)

- A. Chat
- B. Pull Request Diff Analysis
- C. Code suggestions
- D. Knowledge Base

answer: A, C
es: Con un plan individual en el IDE tienes Chat y sugerencias de código.
en: Individual plans in Visual Studio, VS Code and JetBrains include code suggestions and Chat. Knowledge bases and PR analysis were GitHub.com Enterprise features.
source: CertyIQ GH-300 PDF, question 37

## pdf-38
domain: copilot-features
An independent contractor develops applications for a variety of different customers. Assuming no concerns from their customers, which GitHub Copilot plan is best suited?

- A. GitHub Copilot Individual
- B. GitHub Copilot Enterprise
- C. GitHub Copilot Business
- D. GitHub Copilot Teams
- E. GitHub Copilot Business for non-GHE Customers

answer: A
es: Un contratista independiente usa un plan individual.
en: An independent contractor without an organization fits an individual plan (now Copilot Pro or Pro+).
note: "Copilot Individual" is now Copilot Pro; "Teams" is not a plan.
source: CertyIQ GH-300 PDF, question 38

## pdf-39
domain: privacy-and-safeguards
What configuration needs to be set to get help from Microsoft and GitHub protecting against IP infringement while using GitHub Copilot?

- A. Enforce blocking of MIT or GPL licensed code
- B. Enable GitHub Copilot license checking
- C. Suggestions matching public code to ‘blocked’. You need to check code suggestions yourself before accepting

answer: C
es: Para la indemnización IP se bloqueaban las coincidencias con código público.
en: IP indemnity under the Customer Copyright Commitment used to require setting suggestions matching public code to Blocked.
note: Since April 3, 2026, blocking public code matches is no longer required for coverage (Microsoft Learn, Management and customization module).
source: CertyIQ GH-300 PDF, question 39

## pdf-40
domain: data-and-architecture
Which GitHub Copilot plan allows for prompt and suggestion collection?

- A. GitHub Copilot Individuals
- B. GitHub Copilot Codespace
- C. GitHub Copilot Business
- D. GitHub Copilot Enterprise

answer: A
es: En los planes individuales, GitHub puede usar prompts y sugerencias salvo que te excluyas.
en: On individual plans (Free, Pro, Pro+, Max) GitHub can collect prompts and suggestions to improve models unless you opt out. Business and Enterprise data is not used for training.
note: The PDF marks D (Enterprise). Official docs say Business and Enterprise data is not used for training, while individual plans collect it unless you opt out, so A is used here.
source: CertyIQ GH-300 PDF, question 40 (the PDF marks D)

## pdf-41
domain: copilot-features
How does GitHub Copilot Chat help in understanding the existing codebase?

- A. By automatically refactoring code to improve readability.
- B. By providing visual diagrams of the code structure.
- C. By running code linters and formatters.
- D. By answering questions about the code and generating explanations.

answer: D
es: Chat responde preguntas y explica el código.
en: Copilot Chat helps you understand a codebase by answering questions and explaining code. It does not draw diagrams or run linters by itself.
source: CertyIQ GH-300 PDF, question 41

## pdf-42
domain: copilot-features
How is GitHub Copilot Individual billed? Each correct answer presents part of the solution. (Choose two.)

- A. Free (not billed) for all open source projects
- B. Monthly, as metered service based on actual consumption
- C. Annually as a subscription
- D. Monthly as a subscription

answer: C, D
es: El plan individual se paga mensual o anualmente.
en: Copilot Pro (formerly Individual) is a subscription billed monthly or yearly.
note: Usage beyond the included AI credits can now be billed separately.
source: CertyIQ GH-300 PDF, question 42

## pdf-43
domain: copilot-features
Which REST API endpoint is used to modify details about a GitHub Copilot Business subscription? Each correct answer part of the solution. (Choose two.)

- A. Add teams to the Copilot subscription for an organization.
- B. Remove teams from the Copilot subscription for an organization.
- C. Upgrade or downgrade the subscription tier
- D. Migrate Copilot seat assignments between GitHub organizations
- E. Reassign Copilot seats based on GitHub repository size

answer: A, B
es: La API REST agrega o quita equipos de la suscripción.
en: The Copilot user management REST API can add and remove teams and users from an organization's Copilot subscription. It does not change the plan tier or move seats between organizations.
source: CertyIQ GH-300 PDF, question 43

## pdf-44
domain: copilot-features
Which of the following is the correct way to access the audit log events for GitHub Copilot Business?

- A. Use the Audit log section in the organization’s GitHub settings
- B. Navigate to the Insights tab in the repository settings
- C. Use the Code tab in the GitHub repository
- D. Navigate to the Security tab in the organization’s GitHub settings

answer: A
es: Los eventos se ven en Audit log de la configuración de la organización.
en: Copilot audit events are in the organization's Settings > Audit log (filter by Copilot actions).
source: CertyIQ GH-300 PDF, question 44

## pdf-45
domain: copilot-features
Which of the following is correct about GitHub Copilot Knowledge Bases?

- A. All file types are indexed
- B. Indexing is static
- C. All repos are indexed
- D. It is an Enterprise feature

answer: D
es: Las knowledge bases eran una función de Enterprise.
en: Knowledge bases were a Copilot Enterprise feature that indexed Markdown files in chosen repositories.
note: Knowledge bases were retired and replaced by Copilot Spaces.
source: CertyIQ GH-300 PDF, question 45

## pdf-46
domain: copilot-features
What method can be used to interact with GitHub Copilot?

- A. From a watch window in an IDE debug session
- B. By using a properly configured GitHub CLI
- C. From a web browser at https://github.copilot.com
- D. By using chat capabilities in NeoVim

answer: B
es: Puedes usar Copilot desde una GitHub CLI bien configurada.
en: A properly configured GitHub CLI (with Copilot) is a real way to use Copilot from the terminal. There is no github.copilot.com site.
note: The PDF marks A (a Watch window in a debug session) here and NeoVim chat in the repeated question 155. The GitHub CLI is the option that is clearly true, so B is used here. Low confidence.
source: CertyIQ GH-300 PDF, question 46 (the PDF marks A)

## pdf-47
domain: copilot-features
A company is currently storing code in BitBucket and would like to use GitHub Copilot. Which GitHub Copilot plan will be most cost effective to allow them to manage users with their Identity Provider (e.g. Okta)?

- A. GitHub Copilot Individual
- B. GitHub Copilot Enterprise
- C. GitHub Copilot Teams
- D. GitHub Copilot Business for non-GHE customers

answer: D
es: Sin GitHub Enterprise, la opción es Copilot Business para clientes no GHE.
en: A company that keeps code outside GitHub and wants identity-provider user management can buy Copilot Business for non-GHE customers. Enterprise needs GitHub Enterprise Cloud, and Teams is not a plan.
source: CertyIQ GH-300 PDF, question 47

## pdf-48
domain: data-and-architecture
What is a likely effect of GitHub Copilot being trained on commonly used code patterns?

- A. Suggest completely novel projects, while reducing time on a project.
- B. Suggest innovative coding solutions that are not yet popular.
- C. Suggest homogeneous solutions if provided a diverse data set.
- D. Suggest code snippets that reflect the most common practices in the training data.

answer: D
es: Entrenado con patrones comunes, sugiere las prácticas más frecuentes.
en: Copilot reflects the most common patterns in its training data, so its suggestions tend to follow popular practices rather than novel ones.
source: CertyIQ GH-300 PDF, question 48

## pdf-49
domain: data-and-architecture
How does GitHub Copilot typically handle code suggestions that involve deprecated features or syntax of programming languages?

- A. GitHub Copilot always filters out deprecated elements to promote the use of current standards.
- B. GitHub Copilot may suggest deprecated syntax or features if they are present in its training data.
- C. GitHub Copilot rejects all prompts involving deprecated features to avoid compilation errors.
- D. GitHub Copilot automatically updates deprecated features in its suggestions to the latest version.

answer: B
es: Puede sugerir sintaxis obsoleta si aparece en su entrenamiento.
en: Copilot can suggest deprecated APIs or syntax if they appear in its training data. It does not automatically filter or update them, so check versions.
source: CertyIQ GH-300 PDF, question 49

## pdf-50
domain: data-and-architecture
Identify the steps involved in the life cycle of a GitHub Copilot code suggestion? Each correct answer presents part of the solution. (Choose two.)

- A. Processing telemetry data
- B. Generate suggestions
- C. Retraining the model
- D. Storing user data
- E. Capturing the user’s context

answer: B, E
es: El ciclo incluye capturar el contexto y generar sugerencias.
en: A suggestion's lifecycle captures the user's context, builds the prompt, generates suggestions and filters them. The model is not retrained per suggestion.
source: CertyIQ GH-300 PDF, question 50

## pdf-51
domain: data-and-architecture
What role does the pre-processing of user input play in the data flow of GitHub Copilot Chat?

- A. It formats the output response before presenting it to the user.
- B. It filters out irrelevant information from the user’s input prompt.
- C. It enriches the input prompt with additional context before passing it to the language model.
- D. It directly generates a response based on the user’s input prompt.

answer: C
es: El preprocesamiento enriquece el prompt con más contexto.
en: Before the model, Copilot Chat enriches your prompt with context (selection, files, history, instructions). Formatting happens after the response.
source: CertyIQ GH-300 PDF, question 51

## pdf-52
domain: data-and-architecture
What are the additional checks that need to pass before the GitHub Copilot responses are submitted to the user? Each correct answer presents part of the solution. (Choose two.)

- A. Code quality
- B. Compatibility with user-specific settings
- C. Performance benchmarking
- D. Suggestions matching public code (optional based on settings)

answer: A, D
es: Antes de entregar: calidad del código y filtro de código público.
en: In post-processing, the response is checked for code quality (common bugs and vulnerabilities such as XSS or SQL injection) and, if enabled, for suggestions matching public code.
note: The PDF marks B and D. The Microsoft Learn module lists code quality and matching public code as the post-processing checks, so A and D are used here.
source: CertyIQ GH-300 PDF, question 52 (the PDF marks B, D)

## pdf-53
domain: data-and-architecture
What are the potential limitations of GitHub Copilot Chat? Each correct answer presents part of the solution. (Choose two.)

- A. Ability to handle complex code structures
- B. Limited training data
- C. Extensive support for all programming languages
- D. No biases in code suggestions

answer: A, B
es: Límites: código complejo y datos de entrenamiento limitados.
en: Copilot Chat can struggle with complex code structures and is limited by its training data (for example new or niche technologies). It does not support every language equally and can be biased.
source: CertyIQ GH-300 PDF, question 53

## pdf-54
domain: data-and-architecture
What is the impact of the “Fill-In-the-Middle” (FIM) technique on GitHub Copilot’s code suggestions?

- A. Improves suggestions by considering both the prefix and suffix of the code, filling in the middle part more accurately.
- B. Restricts Copilot to use only external databases for generating code suggestions.
- C. Allows Copilot to generate suggestions based only on the prefix of the code.
- D. Ignores both the prefix and suffix of the code, focusing only on user comments for context.

answer: A
es: FIM usa el código antes y después del cursor.
en: Fill-in-the-Middle considers both the prefix (code before the cursor) and the suffix (code after it) to fill the middle more accurately.
source: CertyIQ GH-300 PDF, question 54

## pdf-55
domain: data-and-architecture
Which of the following statements correctly describes how GitHub Copilot Individual uses prompt data? Each correct answer presents part of the solution. (Choose two.)

- A. Real-time user input helps generate context-aware code suggestions.
- B. Prompt data is used internally by GitHub for improving the search engine.
- C. Prompt data is used to train machine learning models for better code suggestions.
- D. Prompt data is stored unencrypted for faster processing.

answer: A, C
es: En planes individuales, el prompt da contexto y puede usarse para entrenar.
en: Prompt data gives real-time context for suggestions and, on individual plans, can be used to improve models unless you opt out. It is not used for a search engine or stored unencrypted.
note: "Individual" is now Copilot Pro. You can opt out of training in your Copilot settings.
source: CertyIQ GH-300 PDF, question 55

## pdf-56
domain: data-and-architecture
What is used by GitHub Copilot in the IDE to determine the prompt context?

- A. Information from the IDE like open tabs, cursor location, selected code.
- B. All the code visible in the current IDE.
- C. All the code in the current repository and any git submodules.
- D. The open tabs in the IDE and the current folder of the terminal.

answer: A
es: El contexto viene del IDE: pestañas abiertas, cursor y selección.
en: In the IDE, Copilot builds the prompt from the cursor position, code around it, the selection, open tabs and related files, not from the whole repository.
source: CertyIQ GH-300 PDF, question 56

## pdf-57
domain: data-and-architecture
Which of the following does GitHub Copilot’s LLM derive context from when producing a response?

- A. Version control system integrated with the IDE
- B. Syntax highlighting scheme of the code in the IDE
- C. Frequency of commits to the repository
- D. Neighboring or related files within a project

answer: D
es: El LLM toma contexto de archivos vecinos o relacionados.
en: The model uses neighbouring and related files in the project as context. Syntax highlighting or commit frequency are not used.
source: CertyIQ GH-300 PDF, question 57

## pdf-58
domain: copilot-features
What is a benefit of using custom models in GitHub Copilot?

- A. Responses use the organization’s LLM engine
- B. Responses are faster to produce and appear sooner
- C. Responses are guaranteed to be correct
- D. Responses use practices and patterns in your repositories

answer: D
es: Un modelo personalizado sigue las prácticas de tus repositorios.
en: A custom model fine-tuned on your organization's code gives suggestions that follow your patterns and practices. It is not faster or guaranteed correct.
note: Custom (fine-tuned) models were a limited Enterprise feature.
source: CertyIQ GH-300 PDF, question 58

## pdf-59
domain: privacy-and-safeguards
How does GitHub Copilot identify matching code and ensure that public code is appropriately handled or blocked? Each correct answer presents part of the solution. (Choose two.)

- A. Implementing safeguards to detect and avoid suggesting verbatim snippets from public code
- B. Filtering out suggestions that match code from public repositories
- C. Using machine learning models trained only on private repositories
- D. Reviewing and storing user-specific private repository data for future suggestions

answer: A, B
es: Detecta y filtra sugerencias que coinciden con código público.
en: The public code filter detects suggestions that match public code (about 150 characters) and blocks them when set to Block. Models are not trained only on private code.
source: CertyIQ GH-300 PDF, question 59

## pdf-60
domain: prompt-engineering
How does GitHub Copilot utilize chat history to enhance its code completion capabilities?

- A. By sharing chat history with third-party services to improve integration and functionality.
- B. By analyzing past chat interactions to identify common programming patterns and errors.
- C. By logging chat history to monitor user activity and ensure compliance with coding standards.
- D. By using chat history to offer personalized code snippets based on previous prompts.

answer: D
es: El historial del chat permite respuestas basadas en prompts anteriores.
en: Earlier turns of the conversation are part of the context, so Copilot can tailor answers to what you asked before. It is not shared with third parties.
note: The MightyBS practice bank (question 66) marks "analyzing past chat interactions to identify common programming patterns and errors". GitHub's prompt engineering guide only says Chat uses the history as context for your request, which matches D best. Medium confidence.
source: CertyIQ GH-300 PDF, question 60

## pdf-61
domain: privacy-and-safeguards
What is the main purpose of the duplication detection filter in GitHub Copilot?

- A. To compare user-generated code against a private repository for potential matches.
- B. To encourage the user to follow coding best practices preventing code duplication.
- C. To allow administrators to control which suggestions are visible to developers based on custom criteria.
- D. To detect and block suggestions that match public code snippets on GitHub if they contain about 150 characters.

answer: D
es: El filtro de duplicados bloquea coincidencias de unos 150 caracteres con código público.
en: The duplicate detection filter (suggestions matching public code) blocks suggestions that match public code on GitHub, compared at about 150 characters.
source: CertyIQ GH-300 PDF, question 61

## pdf-62
domain: data-and-architecture
Where is the proxy service hosted?

- A. Amazon Web Service
- B. Self hosted
- C. Microsoft Azure
- D. Google Cloud Platform

answer: C
es: El proxy está en Microsoft Azure.
en: The Copilot proxy runs in GitHub's Microsoft Azure tenant (or at the model provider for some models).
source: CertyIQ GH-300 PDF, question 62

## pdf-63
domain: productivity
How can GitHub Copilot assist developers during the requirements analysis phase of the Software Development Life Cycle (SDLC)?

- A. By managing stakeholder communication and meetings.
- B. By automatically generating detailed requirements documents.
- C. By providing templates and code snippets that help in documenting requirements.
- D. By identifying and fixing potential requirement conflicts when using /help.

answer: C
es: En requisitos, Copilot da plantillas y fragmentos para documentarlos.
en: Copilot does not gather requirements, but it can help turn them into templates, stubs and initial code. It does not run meetings.
source: CertyIQ GH-300 PDF, question 63

## pdf-64
domain: prompt-engineering
How can you improve the context used by GitHub Copilot? Each correct answer presents part of the solution. (Choose two.)

- A. By adding variables (#selection) to your prompt
- B. By adding the full file paths to your prompt of important files
- C. By adding the important files to your .gitconfig
- D. By opening the relevant tabs in your IDE

answer: A, D
es: Mejora el contexto con #selection y abriendo las pestañas relevantes.
en: Add context with chat variables such as #selection or #file, and keep the relevant files open in the IDE. .gitconfig has nothing to do with Copilot context.
note: The PDF marks A and B. The Microsoft Learn modules say open related tabs improve context (the Surround principle), so A and D are used here.
source: CertyIQ GH-300 PDF, question 64 (the PDF marks A, B)

## pdf-65
domain: prompt-engineering
When crafting prompts for GitHub Copilot, what is a recommended strategy to enhance the relevance of the generated code?

- A. Keep the prompt as short as possible, using single words or brief phrases.
- B. Provide examples of expected input and output within the prompt.
- C. Avoid mentioning the programming language to allow for more flexible suggestions.
- D. Write the prompt in natural language without any programming language.

answer: B
es: Da ejemplos de entrada y salida esperadas.
en: Examples of expected input and output make prompts more precise (few-shot). Very short or vague prompts and leaving out the language lower quality.
source: CertyIQ GH-300 PDF, question 65

## pdf-66
domain: prompt-engineering
What is zero-shot prompting?

- A. Giving GitHub Copilot examples of the algorithm and outcome you want to use
- B. Only giving GitHub Copilot a question as a prompt and no examples
- C. Giving GitHub Copilot examples of the problem you want to solve
- D. Giving as little context to GitHub Copilot as possible
- E. Telling GitHub Copilot it needs to show only the correct answer

answer: B
es: Zero-shot: solo la pregunta, sin ejemplos.
en: Zero-shot prompting gives Copilot only the task, with no examples, so it relies on its training.
source: CertyIQ GH-300 PDF, question 66

## pdf-67
domain: prompt-engineering
What are the different ways to give context to GitHub Copilot to get more precise responses? Each correct answer presents part of the solution. (Choose two.)

- A. Engage with chat participants such as @workspace to incorporate collaborative context into the responses.
- B. Access developer’s previous projects and code repositories to understand their coding style without explicit permission.
- C. Utilize to interpret developer’s thoughts and intentions without any code or comments.
- D. Utilize chat variables like #file and #editors to anchor the conversation within the specific context of the files or editors in use.

answer: A, D
es: Usa participantes como @workspace y variables como #file.
en: Chat participants (such as @workspace) and chat variables (#file, #selection, #editor) anchor the conversation in the right context.
source: CertyIQ GH-300 PDF, question 67

## pdf-68
domain: prompt-engineering
Select a strategy to increase the performance of GitHub Copilot Chat.

- A. Use a single GitHub Copilot Chat query to find resolutions for the collection of technical requirements
- B. Optimize the usage of memory-intensive operations within generated code
- C. Apply prompt engineering techniques to be more specific
- D. Limit the number of concurrent users accessing GitHub Copilot Chat

answer: C
es: Sé más específico con técnicas de prompt engineering.
en: Specific, well-structured prompts improve Copilot Chat's results. One giant query or limiting users does not.
source: CertyIQ GH-300 PDF, question 68

## pdf-69
domain: prompt-engineering
What is few-shot prompting?

- A. Telling GitHub Copilot to try multiple times to answer the prompt
- B. Telling GitHub Copilot to iterate several times on the answer before returning it to you
- C. Telling GitHub Copilot from which sources it should base the response on
- D. Telling GitHub Copilot about the mechanism you want it to use and how to incorporate that into the response

answer: D
es: Few-shot: varios ejemplos de lo que quieres.
en: Few-shot prompting gives Copilot several examples of the input, output or approach you want, so it follows the pattern.
note: Few-shot means several examples (one-shot is one example). The PDF's option D describes giving the approach and how to apply it.
source: CertyIQ GH-300 PDF, question 69

## pdf-70
domain: prompt-engineering
What role does chat history play in GitHub Copilot’s code suggestions?

- A. Chat history is irrelevant to GitHub Copilot and does not affect its functionality.
- B. Chat history provides context to GitHub Copilot, improving the relevance and accuracy of its code suggestions.
- C. Chat history is stored and shared with other users to enhance collaboration.
- D. Chat history is used to train the GitHub Copilot model in real-time.

answer: B
es: El historial da contexto y mejora la relevancia.
en: Chat history is part of the context, so follow-up questions get more relevant answers. It is not shared or used for real-time training.
source: CertyIQ GH-300 PDF, question 70

## pdf-71
domain: prompt-engineering
What are two techniques that can be used to improve prompts to GitHub Copilot? (Choose two.)

- A. Provide specific success criteria
- B. Provide links to supporting documentation
- C. Provide all information about the utilized files
- D. Provide insight on where to get the content from to get a response.

answer: A, C
es: Mejora el prompt con criterios de éxito e información de los archivos.
en: Good prompts state specific success criteria and give the relevant information about the files involved.
source: CertyIQ GH-300 PDF, question 71

## pdf-72
domain: prompt-engineering
Which of the following describes role prompting?

- A. Describing in your prompt what your role is to get a better suggestion
- B. Tell GitHub Copilot in what tone of voice it should respond
- C. Prompt GitHub Copilot to explain what was the role of a suggestion
- D. Giving GitHub Copilot multiple examples of the form of the data you want to use

answer: A
es: Role prompting: indicar un rol para obtener mejores respuestas.
en: Role prompting sets a role in the prompt (for example "Act as a security expert") to get more targeted answers.
note: The Microsoft Learn module describes it as asking Copilot to act as an expert. The PDF phrases it as describing your role.
source: CertyIQ GH-300 PDF, question 72

## pdf-73
domain: productivity
In what ways can GitHub Copilot support a developer during the code refactoring process? Each correct answer presents part of the solution. (Choose two.)

- A. By providing suggestions for improving code readability and maintainability based on best practices.
- B. By offering code transformation examples that enhance performance and reduce complexity.
- C. By independently ensuring compliance with regulatory standards across industries.
- D. By autonomously refactoring entire codebases to the latest programming language.

answer: A, B
es: Sugiere mejoras de legibilidad y transformaciones más eficientes.
en: When refactoring, Copilot suggests improvements for readability and maintainability and shows transformations that improve performance or reduce complexity. It does not ensure regulatory compliance or refactor whole codebases on its own.
source: CertyIQ GH-300 PDF, question 73

## pdf-74
domain: productivity
What is one of the recommended practices when using GitHub Copilot Chat to enhance code quality?

- A. Rely solely on Copilot’s suggestions without reviewing them.
- B. Regularly review and refactor the code suggested by Copilot.
- C. Disable Copilot’s inline suggestions.
- D. Avoid using Copilot for complex tasks.

answer: B
es: Revisa y refactoriza regularmente el código sugerido.
en: Review and refactor Copilot's suggestions; never accept them blindly.
source: CertyIQ GH-300 PDF, question 74

## pdf-75
domain: productivity
In what ways can GitHub Copilot contribute to the design phase of the Software Development Life Cycle (SDLC)?

- A. GitHub Copilot can generate user interface (UI) prototypes without prompting.
- B. GitHub Copilot can suggest design patterns and best practices relevant to the project.
- C. GitHub Copilot can independently create a complete software design.
- D. GitHub Copilot can manage design team collaboration and version control.

answer: B
es: En diseño, sugiere patrones y buenas prácticas.
en: In the design phase Copilot suggests design patterns and best practices for the problem. It does not design the whole system on its own.
source: CertyIQ GH-300 PDF, question 75

## pdf-76
domain: productivity
Are there any limitations to consider when using GitHub Copilot for code refactoring?

- A. GitHub Copilot may not always produce optimized or best-practice code for refactoring.
- B. GitHub Copilot always produces bug-free code during refactoring.
- C. GitHub Copilot understands the context of your entire project and refactors code accordingly.
- D. GitHub Copilot can only be used with a limited set of programming languages.

answer: A
es: El refactor puede no ser óptimo ni seguir buenas prácticas.
en: Refactoring suggestions are not always optimal or best practice, and Copilot does not see your whole project. Review them.
source: CertyIQ GH-300 PDF, question 76

## pdf-77
domain: productivity
How does GitHub Copilot assist developers in minimizing context switching?

- A. GitHub Copilot can predict and prevent bugs before they occur.
- B. GitHub Copilot allows developers to stay in their IDE.
- C. GitHub Copilot can completely replace the need for human collaboration.
- D. GitHub Copilot can automatically handle project management tasks.

answer: B
es: Reduce el cambio de contexto porque te quedas en el IDE.
en: Copilot keeps you in the IDE, so you search less online and in documentation.
source: CertyIQ GH-300 PDF, question 77

## pdf-78
domain: productivity
What are the potential limitations of GitHub Copilot in maintaining existing codebases?

- A. GitHub Copilot’s suggestions are always aware of the entire codebase.
- B. GitHub Copilot can refactor and optimize the entire codebase up to 10,000 lines of code.
- C. GitHub Copilot can independently manage and resolve all merge conflicts in version control.
- D. GitHub Copilot might not fully understand the context and dependencies within a large codebase.

answer: D
es: Puede no entender todo el contexto y dependencias de un código grande.
en: In large codebases Copilot may miss context and dependencies, because it only sees part of the code in its context window.
source: CertyIQ GH-300 PDF, question 78

## pdf-79
domain: productivity
How can GitHub Copilot aid developers in writing documentation for their code?

- A. GitHub Copilot can suggest summaries or descriptions based on the code’s functionality.
- B. GitHub Copilot can only generate content in markdown format.
- C. GitHub Copilot can automatically generate complete and detailed documentation.
- D. GitHub Copilot cannot assist in writing documentation or comments.

answer: A
es: Sugiere resúmenes y descripciones a partir del código.
en: Copilot suggests comments, summaries and descriptions based on what the code does. You still review and complete the documentation.
source: CertyIQ GH-300 PDF, question 79

## pdf-80
domain: productivity
How does GitHub Copilot assist developers in reducing the amount of manual boilerplate code they write?

- A. By refactoring the entire codebase to eliminate boilerplate code without developer input.
- B. By suggesting code snippets that can be reused across different parts of the project.
- C. By engaging in real-time collaboration with multiple developers to write boilerplate code.
- D. By predicting future coding requirements and pre-emptively generating boilerplate code

answer: B
es: Sugiere fragmentos reutilizables para el boilerplate.
en: Copilot reduces boilerplate by suggesting reusable snippets and common structures.
source: CertyIQ GH-300 PDF, question 80

## pdf-81
domain: productivity
Which scenarios can GitHub Copilot Chat be used to increase productivity? Each correct answer presents part of the solution. (Choose two.)

- A. Create a documentation file for the newly created code base.
- B. Fast tracking of release management activities to move code to production main branch.
- C. A project plan for the team needs to be generated using a project management software.
- D. A developer is added to a new project and would like to understand the current software code.

answer: A, D
es: Crear documentación y entender un código nuevo.
en: Copilot Chat helps write documentation and helps a new team member understand existing code. Release management and project plans in other tools are not Chat scenarios.
source: CertyIQ GH-300 PDF, question 81

## pdf-82
domain: productivity
How does GitHub Copilot Chat help to fix security issues in your codebase?

- A. By automatically refactoring the entire codebase to remove vulnerabilities.
- B. By annotating the given suggestions with known vulnerability patterns.
- C. By enforcing strict coding standards that prevent the introduction of vulnerabilities.
- D. By providing detailed reports on the security vulnerabilities present in the codebase.

answer: B
es: Anota las sugerencias con patrones de vulnerabilidad conocidos.
en: Copilot Chat can point out known vulnerability patterns in code and suggest fixes. It does not refactor the whole codebase or enforce standards by itself.
source: CertyIQ GH-300 PDF, question 82

## pdf-83
domain: productivity
Which of the following scenarios best describes the intended use of GitHub Copilot Chat as a tool?

- A. A solution for software development, requiring no additional input or oversight.
- B. A productivity tool that provides suggestions, but relying on human judgement.
- C. A tool solely designed for debugging and error correction.
- D. A complete replacement for developers generating code.

answer: B
es: Es una herramienta de productividad que depende del juicio humano.
en: Copilot Chat is a productivity assistant: it gives suggestions, and humans review and decide.
source: CertyIQ GH-300 PDF, question 83

## pdf-84
domain: productivity
Which of the following prompts can be used to guide GitHub Copilot Chat in refactoring code for quality improvements? Each correct answer presents part of the solution. (Choose two.)

- A. “Suggest ways to enhance the maintainability of this code segment.”
- B. “Show me how to improve the readability of this function.”
- C. “Refactor my application to meet the latest coding standards.”
- D. “Predict future coding trends and update my codebase accordingly.”

answer: A, B
es: Pide mejoras concretas de mantenibilidad y legibilidad.
en: Good refactoring prompts are specific: "Suggest ways to enhance the maintainability of this code segment" or "Show me how to improve the readability of this function".
note: The PDF marks A and C. "Refactor my application to meet the latest coding standards" is vague and too broad, so A and B are used here.
source: CertyIQ GH-300 PDF, question 84 (the PDF marks A, C)

## pdf-85
domain: productivity
In what way can GitHub Copilot and GitHub Copilot Chat aid developers in modernizing applications?

- A. GitHub Copilot can suggest modern programming patterns based on your code.
- B. GitHub Copilot can create and deploy full-stack applications based on a single query.
- C. GitHub Copilot can automatically refactor applications to align with upcoming standards.
- D. GitHub Copilot can directly convert legacy applications into cloud-native architectures.

answer: A
es: Sugiere patrones de programación modernos a partir de tu código.
en: Copilot helps modernize applications by suggesting modern patterns and syntax based on your code. It does not automatically refactor whole applications or convert them to cloud-native architectures.
note: The PDF marks C (automatically refactor to upcoming standards), which overstates what Copilot does. A is used here.
source: CertyIQ GH-300 PDF, question 85 (the PDF marks C)

## pdf-86
domain: productivity
How can GitHub Copilot assist with code refactoring tasks?

- A. GitHub Copilot can remove unnecessary files from the project directory.
- B. GitHub Copilot can suggest refactoring improvements for better code quality.
- C. GitHub Copilot can fix syntax errors without user input.
- D. GitHub Copilot can automatically rewrite code to follow best practices.

answer: B
es: Sugiere mejoras de refactorización para mejor calidad.
en: Copilot suggests refactoring improvements that you review and accept. It does not rewrite code automatically without your input.
note: The PDF marks D (automatically rewrite code). Copilot suggests; the developer decides, so B is used here.
source: CertyIQ GH-300 PDF, question 86 (the PDF marks D)

## pdf-87
domain: productivity
How can GitHub Copilot facilitate a smoother learning experience when diving into a new programming language?

- A. GitHub Copilot’s /understand command will help GitHub Copilot understand code written in a targeted programming language.
- B. GitHub Copilot Chat can provide guidance and support for common coding tasks and challenges in the targeted programming language.
- C. GitHub Copilot can convert comments into code to grasp the syntax and nuances of a new programming language.
- D. GitHub Copilot can provide contextualized code suggestions and answer sources from an organization’s documentation.

answer: B
es: Chat te guía en tareas comunes del nuevo lenguaje.
en: When you learn a new language, Copilot Chat explains concepts and helps with common tasks in that language. There is no /understand command.
note: The MightyBS practice bank (question 49) treats this as a two-answer question and also accepts C (turning comments into code to learn the syntax), which is true as well. If the exam asks for two, choose B and C.
source: CertyIQ GH-300 PDF, question 87

## pdf-88
domain: productivity
What method can a developer use to generate sample data with GitHub Copilot? Each correct answer presents part of the solution. (Choose two.)

- A. Utilize GitHub Copilot’s capability to directly access and used databases to create sample data.
- B. Leveraging GitHub Copilot’s ability to independently initiate and manage data storage services.
- C. Leveraging GitHub Copilot’s suggestions to create a data based on API documentation in the repository.
- D. Utilizing GitHub Copilot’s ability to create fictions information from patterns in training data.

answer: C, D
es: Genera datos de ejemplo desde la documentación o con información ficticia.
en: Copilot can create sample data from API documentation in your repository or invent realistic fictional data from patterns. It does not connect to your databases on its own.
source: CertyIQ GH-300 PDF, question 88

## pdf-89
domain: productivity
How can you use GitHub Copilot to get inline suggestions for refactoring your code? (Choose two.)

- A. By using the “/fix” command in GitHub Copilot in-line chat.
- B. By adding comments to your code and triggering a suggestion.
- C. By highlighting the code, you want to fix, right-clicking, and selecting “Refactor using GitHub Copilot.”
- D. By highlighting the code you want to fix, right-clicking, and selecting “Fix using GitHub Copilot.”
- E. By running the gh copilot fix command.

answer: A, C
es: Usa /fix en el chat inline o la opción de refactorizar del menú contextual.
en: Inline refactoring suggestions come from inline chat (for example /fix) or the editor's Copilot context menu actions.
note: Menu names differ by IDE and version (for example Copilot > Refactor or Modify). The MightyBS practice bank (question 91) marks B and C instead (a comment that triggers a suggestion, plus the Refactor menu), arguing that /fix is for problems rather than refactoring. Both pairs include C; low confidence on the second answer.
source: CertyIQ GH-300 PDF, question 89

## pdf-90
domain: productivity
What caution should developers exercise when using GitHub Copilot for assistance with mathematical computations?

- A. GitHub Copilot’s capability to optimize complex mathematical algorithms beyond manual coding.
- B. GitHub Copilot’s ability to execute and verify mathematical results in real-time.
- C. GitHub Copilot’s automatic update of outdated mathematical formulas to modern standards.
- D. GitHub Copilot’s reliance on pattern-based responses without verifying computation accuracy.

answer: D
es: Copilot no verifica la precisión de los cálculos.
en: Copilot predicts code from patterns; it does not execute or verify mathematical results. Test the computations.
source: CertyIQ GH-300 PDF, question 90

## pdf-91
domain: productivity
When using GitHub Copilot Chat to generate boilerplate code for various test types, how can you guide the AI to follow the testing standards of your company?

- A. By using a specific slash command in the prompt.
- B. By using a specific command in the terminal.
- C. By using a specific setting in GitHub Copilot’s configuration.
- D. By using specific prompt examples in your chat request.

answer: D
es: Da ejemplos concretos en el prompt para seguir tus estándares.
en: Show Copilot examples of your company's test style in the request so it follows the same pattern. Today you can also put standards in custom instructions files.
note: Custom instructions (.github/copilot-instructions.md or *.instructions.md) are now the standard way, but they are not among the options.
source: CertyIQ GH-300 PDF, question 91

## pdf-92
domain: productivity
When using GitHub Copilot to identify missing tests in your codebase, which of the following is the most important factor to consider?

- A. Having a high test coverage percentage in the codebase.
- B. Using well-known coding practices in your repository.
- C. Ensuring that the correct context is available to GitHub Copilot.
- D. Close all the tabs in your IDE that do not have tests in them.

answer: C
es: Lo más importante es que Copilot tenga el contexto correcto.
en: To find missing tests, Copilot needs the right context: the code under test and the existing tests. High coverage numbers or closing tabs are not the point.
source: CertyIQ GH-300 PDF, question 92

## pdf-93
domain: productivity
How can GitHub Copilot assist in maintaining consistency across your tests?

- A. By providing documentation references based on industry best practices.
- B. By automatically fixing all tests in the code based on the context.
- C. By identifying a pattern in the way you write tests and suggesting similar patterns for future tests.
- D. By writing the implementation code for the function based on context

answer: C
es: Detecta el patrón de tus pruebas y sugiere pruebas similares.
en: Copilot learns the pattern of your existing tests and suggests new tests in the same style, which keeps them consistent.
source: CertyIQ GH-300 PDF, question 93

## pdf-94
domain: productivity
When using GitHub Copilot Chat to generate unit tests, which slash command would you use?

- A. /create-tests
- B. /generate-tests
- C. /tests
- D. /init-tests

answer: C
es: /tests genera pruebas unitarias.
en: /tests creates unit tests for the selected code (when your session offers it).
source: CertyIQ GH-300 PDF, question 94

## pdf-95
domain: productivity
Which of the following statements best describes the impact of GitHub Copilot on the software development process?

- A. It decreases software vulnerabilities from third party dependencies.
- B. It increases productivity by automating repetitive coding tasks.
- C. It reduces developer overhead by automating testing workflows.
- D. It replaces the need for developers in the software development process.

answer: B
es: Aumenta la productividad automatizando tareas repetitivas.
en: Copilot's main impact is higher productivity by automating repetitive coding tasks. It does not replace developers or reduce third-party vulnerabilities.
note: The PDF marks C (automating testing workflows). Microsoft Learn describes the main impact as automating repetitive work and boilerplate, so B is used here.
source: CertyIQ GH-300 PDF, question 95 (the PDF marks C)

## pdf-96
domain: productivity
Identify the right use cases where GitHub Copilot Chat is most effective. Each correct answer presents part of the solution. (Choose two.)

- A. Creation of end-to-end performance testing scenarios for a web application
- B. Creation of a unit test scenario for newly developed Python code
- C. Create a technical requirement specification from the business requirement documentation
- D. Explain a legacy COBOL code and translate the code to another language like C#

answer: B, D
es: Chat es eficaz para pruebas unitarias y para explicar y traducir código legado.
en: Copilot Chat works well for unit test scenarios for new code and for explaining legacy code (such as COBOL) and translating it to another language.
note: The PDF marks A and B. Microsoft Learn lists explaining and modernizing legacy code as a key use case, while end-to-end performance test scenarios need much more than Chat, so B and D are used here. Medium confidence.
source: CertyIQ GH-300 PDF, question 96 (the PDF marks A, B)

## pdf-97
domain: productivity
Why code reviewing still necessary when using GitHub Copilot to write tests?

- A. Because GitHub Copilot generates the best code possible for the test scenario.
- B. Because GitHub Copilot can cover all possible scenarios in your test cases.
- C. Because GitHub Copilot replaces the need for manual testing.
- D. Because GitHub Copilot’s generated test cases may not cover all possible scenarios.

answer: D
es: Las pruebas generadas pueden no cubrir todos los escenarios.
en: Generated tests may miss scenarios or assert the wrong thing, so they still need review.
source: CertyIQ GH-300 PDF, question 97

## pdf-98
domain: productivity
How does the ‘/tests’ slash command assist developers?

- A. Constructs detailed test documentation.
- B. Creates unit tests for the selected code.
- C. Executes test cases to find issues with the code.
- D. Integrates with external testing frameworks.

answer: B
es: /tests crea pruebas unitarias para el código seleccionado.
en: /tests generates unit tests for the selected code. It does not run them or write test documentation.
source: CertyIQ GH-300 PDF, question 98

## pdf-99
domain: productivity
How can GitHub Copilot be limited when it comes to suggesting unit tests?

- A. GitHub Copilot’s limitations in generating unit tests can vary based on the IDE version you are using.
- B. GitHub Copilot primarily suggest basic unit tests that focus on core functionalities, often requiring additional input from developers for comprehensive coverage.
- C. GitHub Copilot can handle any complexity in code and automatically generate appropriate unit tests.
- D. GitHub Copilot can generate all types of unit tests, including those for edge cases and complex integration scenarios.

answer: B
es: Suele sugerir pruebas básicas; necesitas completar la cobertura.
en: Copilot tends to suggest tests for the main behaviour; edge cases and complex scenarios often need your input.
source: CertyIQ GH-300 PDF, question 99

## pdf-100
domain: privacy-and-safeguards
Where can you validate if GitHub Copilot is not returning suggestions because of content exclusions?

- A. The GitHub Copilot errors panel in your IDE
- B. The GitHub Copilot logs on GitHub.com under your user settings
- C. The code suggestions window will display a warning message
- D. The GitHub Copilot icon in the status bar of the editor will display a message

answer: D
es: El ícono de Copilot en la barra de estado indica la exclusión.
en: When a content exclusion applies, the Copilot icon in the status bar shows it (a diagonal line) and hovering explains why.
source: CertyIQ GH-300 PDF, question 100

## pdf-101
domain: privacy-and-safeguards
When can GitHub Copilot still use content that was excluded using content exclusion?

- A. When the user prompts with @workspace.
- B. When the repository level settings allow overrides by the user.
- C. If the content exclusion was configured at the enterprise level, and is overwritten at the organization level.
- D. If the contents of an excluded file are referenced in code that is not excluded, for example function calls.

answer: D
es: Puede usar información semántica de archivos excluidos referenciados en otros.
en: Copilot can still use semantic information (types, function signatures) from excluded files when the IDE provides it through non-excluded code that references them.
source: CertyIQ GH-300 PDF, question 101

## pdf-102
domain: privacy-and-safeguards
What GitHub Copilot configuration needs to be enabled to protect against IP infringements?

- A. Blocking license check configuration
- B. Blocking public code matches
- C. Allowing license check configuration
- D. Allowing public code matches

answer: B
es: Bloquear las coincidencias con código público protegía contra infracción de IP.
en: Blocking suggestions matching public code reduces IP risk and used to be required for IP indemnity coverage.
note: Since April 3, 2026, blocking public code matches is no longer required for IP indemnity coverage.
source: CertyIQ GH-300 PDF, question 102

## pdf-103
domain: privacy-and-safeguards
What is a limitation of content exclusions?

- A. Content exclusions can be worked around as it is only available for Git repositories.
- B. Repository administrators and organization owners cannot manage content exclusion settings.
- C. Content exclusions are only available in the GitHub Copilot Individual plan.
- D. Content exclusions can only be configured by an enterprise administrator.

answer: A
es: La exclusión solo aplica a repositorios Git, así que puede eludirse.
en: Content exclusion only works for files in Git repositories, so content outside Git is not covered. Repository admins and organization owners can manage it, and it is a Business/Enterprise feature.
source: CertyIQ GH-300 PDF, question 103

## pdf-104
domain: privacy-and-safeguards
What content can be configured to be excluded with content exclusions? Each correct answer presents part of the solution. (Choose three.)

- A. Gists
- B. Repositories
- C. Files
- D. Lines in files
- E. Folders

answer: B, C, E
es: Se pueden excluir repositorios, archivos y carpetas.
en: Content exclusion works on repositories, files and folders (with path patterns). Not on single lines or gists.
source: CertyIQ GH-300 PDF, question 104

## pdf-105
domain: privacy-and-safeguards
A team is using GitHub Copilot Individual in their daily development activities. They need to exclude specific files from being used to inform code completion suggestions. How can they achieve this?

- A. Upgrade to Copilot Business
- B. Add a .gitignore file to the repo
- C. Have an organization owner configure content exclusions
- D. Have a repo administrator configure content exclusions
- E. Use the #file Chat variable to exclude the files

answer: A
es: La exclusión de contenido requiere Copilot Business (o Enterprise).
en: Content exclusion is a Business and Enterprise feature, so a team on individual plans must upgrade. .gitignore and #file do not exclude content.
note: "Individual" is now Copilot Pro.
source: CertyIQ GH-300 PDF, question 105

## pdf-106
domain: privacy-and-safeguards
What do you check when GitHub Copilot content exclusions are not working? Each correct answer presents part of the solution. (Choose two.)

- A. If GitHub Copilot can connect to the server selected in your user settings.
- B. If the user is in an organization that has content exclusions configured.
- C. If the content exclusion settings changed in the last 30 minutes or before that.
- D. If the user is part of the content exclusion team that limits the use of content exclusions.

answer: B, C
es: Revisa si la organización tiene exclusiones y si cambiaron hace menos de 30 minutos.
en: Check that the user gets their seat from an organization that configured the exclusion, and whether the change was made in the last 30 minutes (it can take that long to apply).
source: CertyIQ GH-300 PDF, question 106

## pdf-107
domain: prompt-engineering
What practices enhance the quality of suggestions provided GitHub Copilot? (Choose three.)

- A. Using meaningful variable names
- B. Clearly defining the problem or task
- C. Including personal information in the code comments
- D. Providing examples of desired output
- E. Use a gitignore file to exclude irrelevant files

answer: A, B, D
es: Nombres claros, problema bien definido y ejemplos de salida.
en: Meaningful names, a clearly defined task and examples of the desired output improve suggestions. Never put personal data in comments.
source: CertyIQ GH-300 PDF, question 107

## pdf-108
domain: productivity
What is a key consideration when relying on GitHub Copilot Chat’s explanations of code functionality and proposed improvements?

- A. The explanations are primarily derived from user-provided documentation.
- B. The explanations are dynamically updated based on user feedback.
- C. GitHub Copilot Chat uses a static database for generating explanations.
- D. Reviewing and validating the generated output for accuracy and completeness.

answer: D
es: Revisa y valida las explicaciones de Copilot.
en: Copilot Chat's explanations can be wrong or incomplete, so review and validate them.
source: CertyIQ GH-300 PDF, question 108

## pdf-109
domain: productivity
How does GitHub Copilot Chat ensure that a function works correctly?

- A. By automatically writing all the tests for the function.
- B. By suggesting assertions based on the code’s context and semantics.
- C. By executing the test cases to validate the correctness of the code.
- D. By writing the implementation code for the function.

answer: B
es: Copilot sugiere aserciones según el contexto del código.
en: Copilot Chat helps you check a function by suggesting tests and assertions based on the code's context and meaning. It does not run them or guarantee correctness.
note: The PDF marks A here but marks the assertions option in the repeated question 119. Copilot does not automatically write all the tests, so B is used here.
source: CertyIQ GH-300 PDF, question 109 (the PDF marks A)

## pdf-110
domain: privacy-and-safeguards
What is the process behind identifying public code matches when using a public code filter enabled in GitHub Copilot?

- A. Running code suggestions through filters designed to detect public code
- B. Comparing suggestions against public code using machine learning
- C. Reviewing the user’s browsing history to identify public repositories
- D. Analyzing the context and structure of the code being written

answer: A
es: Las sugerencias pasan por filtros que detectan código público.
en: Suggestions are run through a filter that compares them (about 150 characters) with public code on GitHub.
source: CertyIQ GH-300 PDF, question 110

## pdf-111
domain: privacy-and-safeguards
What GitHub Copilot feature can be configured at the organization level to prevent GitHub Copilot suggesting publicly available code snippets?

- A. GitHub Copilot Chat in the IDE
- B. GitHub Copilot access to Bing
- C. GitHub Copilot duplication detection filter
- D. GitHub Copilot Chat in GitHub Mobile

answer: C
es: El filtro de detección de duplicados evita código público.
en: The duplication detection filter (suggestions matching public code) is set at organization level to block public code matches.
source: CertyIQ GH-300 PDF, question 111

## pdf-112
domain: copilot-features
Which of the following GitHub Copilot Business related activities can be tracked using the organization audit logs?

- A. Accepted chat suggestions
- B. Changes to content exclusion settings
- C. Code suggestions made by GitHub Copilot
- D. Suggestions blocked by duplication detection filtering

answer: B
es: El audit log registra cambios en la configuración de exclusiones.
en: Audit logs record settings and policy changes, such as content exclusion changes, not individual suggestions.
source: CertyIQ GH-300 PDF, question 112

## pdf-113
domain: privacy-and-safeguards
How long does it take content exclusion to add or be updated?

- A. Up to 30 minutes
- B. 60-90 minutes
- C. 45-60 minutes
- D. 24 hours

answer: A
es: Los cambios pueden tardar hasta 30 minutos.
en: Content exclusion changes can take up to 30 minutes to reach IDEs; reload the settings to apply them now.
source: CertyIQ GH-300 PDF, question 113

## pdf-114
domain: productivity
How does GitHub Copilot suggest code optimizations for improved performance?

- A. By enforcing strict coding standards that ensure optimal performance.
- B. By providing detailed reports on the performance of the codebase.
- C. By analyzing the codebase and suggesting more efficient algorithms or data structures.
- D. By automatically rewriting the codebase to use more efficient code.

answer: C
es: Analiza el código y sugiere algoritmos o estructuras más eficientes.
en: Copilot suggests optimizations such as better algorithms or data structures. It does not rewrite the codebase automatically or produce performance reports.
source: CertyIQ GH-300 PDF, question 114

## pdf-115
domain: privacy-and-safeguards
What is the correct way to exclude specific files from being used by GitHub Copilot Business during code suggestions?

- A. Rename the files to include the suffix_no_copilot
- B. Modify the .gitignore file to include the specific files
- C. Use the GitHub Copilot settings in the user interface to exclude files
- D. Add the specific files to a copilot .ignore file

answer: C
es: Se excluyen archivos desde la configuración de Copilot en GitHub.
en: Content exclusions are configured in the Copilot settings on GitHub.com (repository or organization). There is no .copilotignore and .gitignore does not apply.
source: CertyIQ GH-300 PDF, question 115

## pdf-116
domain: privacy-and-safeguards
What are the effects of content exclusions? Each correct answer presents part of the solution. (Choose two.)

- A. The IDE will not count coding suggestions in the excluded content.
- B. The excluded content is no longer used while debugging the code.
- C. The excluded content is not directly available to GitHub Copilot to use a context.
- D. GitHub Copilot suggestions are no longer available in the excluded files.

answer: C, D
es: El contenido excluido no se usa como contexto y no hay sugerencias en esos archivos.
en: Excluded content is not used as context, and Copilot gives no suggestions in excluded files.
source: CertyIQ GH-300 PDF, question 116

## pdf-117
domain: data-and-architecture
What types of prompts or code snippets might be flagged by the GitHub Copilot toxicity filter? (Each correct answer presents part of the solution. Choose two)

- A. Sexually suggestive or explicit content
- B. Hate speech or discriminatory language (e.g., racial slurs, offensive stereotypes)
- C. Code that contains logical errors or produces unexpected results
- D. Code comments containing strong opinions or criticisms

answer: A, B
es: El filtro de toxicidad marca contenido sexual y discurso de odio.
en: The toxicity filter flags sexual or explicit content and hate speech. Logic errors and opinions are not toxicity.
note: Repeat of question 8 with the options in another order.
source: CertyIQ GH-300 PDF, question 117

## pdf-118
domain: copilot-features
How do you generate code suggestions with GitHub Copilot in the CLI?

- A. Type out the code snippet → Use the copilot refine command to enhance it → Review the suggestions
- B. Write code comments → Press the suggestion shortcut → Select the best suggestion from the list
- C. Use gh copilot suggest → Write the command you want → Select the best suggestion
- D. Describe the project's architecture → Use the copilot generate command → Accept the generated suggestions

answer: C
es: Con la extensión gh: gh copilot suggest.
en: With the older gh copilot extension, you ran gh copilot suggest, described the command and chose a suggestion.
note: This is the old gh copilot extension. The current Copilot CLI is the copilot command (interactive, or copilot -p "..."). Repeat of question 24.
source: CertyIQ GH-300 PDF, question 118

## pdf-119
domain: productivity
How does GitHub Copilot Chat ensure that a function works correctly?

- A. By executing the test cases to validate the correctness of the code.
- B. By writing the implementation code for the function.
- C. By automatically writing all the tests for the function.
- D. By suggesting assertions based on the code's context and semantics

answer: D
es: Copilot sugiere aserciones según el contexto del código.
en: Copilot helps validate a function by suggesting assertions based on its context and semantics. It does not run tests by itself.
note: Repeat of question 109.
source: CertyIQ GH-300 PDF, question 119

## pdf-120
domain: productivity
Which of the following prompts can be used to guide GitHub Copilot Chat in refactoring code for quality improvements? (Each correct answer presents part of the solution. Choose two.)

- A. "Refactor my application to meet the latest coding standards."
- B. "Suggest ways to enhance the maintainability of this code segment."
- C. "Show me how to improve the readability of this function."
- D. "Predict future coding trends and update my codebase accordingly."

answer: B, C
es: Pide mejoras concretas de mantenibilidad y legibilidad.
en: Specific prompts like "Suggest ways to enhance the maintainability of this code segment" and "Show me how to improve the readability of this function" guide good refactoring.
note: Repeat of question 84; here the PDF agrees with the specific prompts.
source: CertyIQ GH-300 PDF, question 120

## pdf-121
domain: productivity
How does GitHub Copilot suggest code optimizations for improved performance?

- A. By enforcing strict coding standards that ensure optimal performance.
- B. By providing detailed reports on the performance of the codebase.
- C. By automatically rewriting the codebase to use more efficient code.
- D. By analyzing the codebase and suggesting more efficient algorithms or data structures.

answer: D
es: Sugiere algoritmos o estructuras más eficientes.
en: Copilot analyses code and suggests more efficient algorithms or data structures.
note: Repeat of question 114.
source: CertyIQ GH-300 PDF, question 121

## pdf-122
domain: prompt-engineering
What practices enhance the quality of suggestions provided by GitHub Copilot? (Select three)

- A. Providing examples of desired output
- B. Clearly defining the problem or task
- C. Including personal information in the code comments
- D. Using meaningful variable names
- E. Use a .gitignore file to exclude irrelevant files

answer: A, B, D
es: Ejemplos, problema claro y nombres significativos.
en: Examples of output, a clearly defined task and meaningful variable names improve suggestions.
note: Repeat of question 107.
source: CertyIQ GH-300 PDF, question 122

## pdf-123
domain: copilot-features
What is the best way to share feedback about GitHub Copilot Chat with GitHub?

- A. By tweeting at GitHub's official X (previously known as Twitter) account.
- B. Use the emojis in the Copilot Chat interface.
- C. The Settings menu in the GitHub Mobile app.
- D. The feedback section on the GitHub website.

answer: B
es: La retroalimentación se da en la interfaz del chat.
en: Rate Copilot Chat responses directly in the chat interface.
note: Repeat of question 17.
source: CertyIQ GH-300 PDF, question 123

## pdf-124
domain: copilot-features
How does GitHub Copilot Enterprise assist in code reviews during the pull request process? (Choose two.)

- A. It automatically merges pull requests after an automated review.
- B. It generates a prose summary and a bulleted list of key changes for pull requests
- C. It can validate the accuracy of the changes in the pull request.
- D. It can answer questions about the changeset of the pull request

answer: B, D
es: Resume el PR y responde preguntas sobre los cambios.
en: Copilot writes a PR summary and answers questions about the changes.
note: Repeat of question 34.
source: CertyIQ GH-300 PDF, question 124

## pdf-125
domain: data-and-architecture
Which GitHub Copilot plan allows for prompt and suggestion collection?

- A. GitHub Copilot Individuals
- B. GitHub Copilot Business
- C. GitHub Copilot Enterprise
- D. GitHub Copilot Codespace

answer: A
es: En los planes individuales, GitHub puede usar prompts y sugerencias salvo que te excluyas.
en: Individual plans (Free, Pro, Pro+, Max) allow GitHub to collect prompts and suggestions unless you opt out; Business and Enterprise data is not used for training.
note: Repeat of question 40. The PDF marks C (Enterprise); A is used here for the same reason as question 40.
source: CertyIQ GH-300 PDF, question 125 (the PDF marks C)

## pdf-126
domain: copilot-features
How can you get multiple suggestions from GitHub Copilot?

- A. By asking for multiple suggestions using comments in your code
- B. By using @workspace in the chat window
- C. By using the inline chat functionality with the command/multiple
- D. By opening the completions panel in your editor

answer: D
es: Abre el panel de completions para ver varias sugerencias.
en: Open the completions panel (or use Alt+] / Alt+[) to see several suggestions.
note: Repeat of question 35.
source: CertyIQ GH-300 PDF, question 126

## pdf-127
domain: copilot-features
Which of the following is correct about GitHub Copilot Knowledge Bases?

- A. All file types are indexed
- B. Indexing is static
- C. It is an Enterprise feature
- D. All repos are indexed

answer: C
es: Las knowledge bases eran de Enterprise.
en: Knowledge bases were a Copilot Enterprise feature.
note: Knowledge bases were retired and replaced by Copilot Spaces, which work on all plans. Repeat of question 45.
source: CertyIQ GH-300 PDF, question 127

## pdf-128
domain: copilot-features
What is a benefit of using custom models in GitHub Copilot?

- A. Responses use the organization's LLM engine
- B. Responses are guaranteed to be correct
- C. Responses use practices and patterns in your repositories
- D. Responses are faster to produce and appear sooner

answer: C
es: Un modelo personalizado sigue los patrones de tus repositorios.
en: Custom models follow the practices and patterns in your repositories.
note: Repeat of question 58.
source: CertyIQ GH-300 PDF, question 128

## pdf-129
domain: productivity
Why is code reviewing still necessary when using GitHub Copilot to write tests?

- A. Because GitHub Copilot replaces the need for manual testing.
- B. Because GitHub Copilot's generated test cases may not cover all possible scenarios.
- C. Because GitHub Copilot can cover all possible scenarios in your test cases.
- D. Because GitHub Copilot generates the best code possible for the test scenario.

answer: B
es: Las pruebas generadas pueden no cubrir todos los escenarios.
en: Generated tests may not cover every scenario, so review them.
note: Repeat of question 97.
source: CertyIQ GH-300 PDF, question 129

## pdf-130
domain: productivity
how can GitHub Copilot assist with code refactoring tasks?

- A. GitHub Copilot can automatically rewrite code to follow best practices.
- B. GitHub Copilot can suggest refactoring improvements for better code quality.
- C. GitHub Copilot can fix syntax errors without user input.
- D. GitHub Copilot can remove unnecessary files from the project directory.

answer: B
es: Sugiere mejoras de refactorización.
en: Copilot suggests refactoring improvements that you review.
note: Repeat of question 86; here the PDF marks the suggestions option.
source: CertyIQ GH-300 PDF, question 130

## pdf-131
domain: copilot-features
Which of the following is the correct way to access the audit log events for GitHub Copilot Business?

- A. Navigate to the Security tab in the organization's GitHub settings
- B. Use the Code tab in the GitHub repository
- C. Use the Audit log section in the organization's GitHub settings
- D. Navigate to the Insights tab in the repository settings

answer: C
es: Audit log en la configuración de la organización.
en: Copilot audit events are in the organization's Settings > Audit log.
note: Repeat of question 44.
source: CertyIQ GH-300 PDF, question 131

## pdf-132
domain: copilot-features
How do you generate code suggestions with GitHub Copilot in the CLI?

- A. Describe the project's architecture → Use the copilot generate command → Accept the generated suggestion.
- B. Type out the code snippet → Use the copilot refine command to enhance it → Review the suggested command.
- C. Write code comments → Press the suggestion shortcut → Select the best suggestion from the list.
- D. Use 'gh copilot suggest' → Write the command you want → Select the best suggestion from the list.

answer: D
es: Con la extensión gh: gh copilot suggest.
en: The older gh copilot extension used gh copilot suggest.
note: This is the old gh copilot extension. The current Copilot CLI is the copilot command (interactive, or copilot -p "..."). Repeat of question 24.
source: CertyIQ GH-300 PDF, question 132

## pdf-133
domain: copilot-features
How can you get multiple suggestions from GitHub Copilot?

- A. By using the inline chat functionality with the command/multiple
- B. By opening the completions panel in your editor
- C. By asking for multiple suggestions using comments in your code
- D. By using @workspace in the chat window

answer: B
es: El panel de completions muestra varias sugerencias.
en: The completions panel shows several suggestions.
note: Repeat of question 35.
source: CertyIQ GH-300 PDF, question 133

## pdf-134
domain: privacy-and-safeguards
What is a limitation of content exclusions?

- A. Content exclusions are only available in the GitHub Copilot Individual plan.
- B. Repository administrators and organization owners cannot manage content exclusion settings.
- C. Content exclusions can only be configured by an enterprise administrator.
- D. Content exclusions can be worked around as it is only available for Git repositories.

answer: D
es: La exclusión solo aplica a repositorios Git.
en: Content exclusion only applies to content in Git repositories.
note: Repeat of question 103.
source: CertyIQ GH-300 PDF, question 134

## pdf-135
domain: copilot-features
What GitHub Copilot pricing plan gives you access to your company's knowledge bases?

- A. GitHub Copilot Enterprise
- B. GitHub Copilot Individual
- C. GitHub Copilot Professional
- D. GitHub Copilot Business

answer: A
es: Las knowledge bases eran de Enterprise.
en: Knowledge bases were a Copilot Enterprise feature.
note: Knowledge bases were retired and replaced by Copilot Spaces, which work on all plans. Repeat of question 36.
source: CertyIQ GH-300 PDF, question 135

## pdf-136
domain: prompt-engineering
Which of the following describes role prompting?

- A. Tell GitHub Copilot in what tone of voice it should respond
- B. Describing in your prompt what your role is to get a better suggestion
- C. Prompt GitHub Copilot to explain what was the role of a suggestion
- D. Giving GitHub Copilot multiple examples of the form of the data you want to use

answer: B
es: Role prompting: indicar un rol para mejores sugerencias.
en: Role prompting sets a role in the prompt, for example "Act as a security expert", to get more targeted answers.
note: Repeat of question 72. Microsoft Learn describes it as asking Copilot to act as an expert.
source: CertyIQ GH-300 PDF, question 136

## pdf-137
domain: prompt-engineering
What role does chat history play in GitHub Copilot's code suggestions?

- A. Chat history provides context to GitHub Copilot, improving the relevance and accuracy of its code suggestions
- B. Chat history is stored and shared with other users to enhance collaboration.
- C. Chat history is used to train the GitHub Copilot model in real-time.
- D. Chat history is irrelevant to GitHub Copilot and does not affect its functionality.

answer: A
es: El historial da contexto y mejora la relevancia.
en: Chat history is context that makes follow-up answers more relevant.
note: Repeat of question 70.
source: CertyIQ GH-300 PDF, question 137

## pdf-138
domain: copilot-features
How does GitHub Copilot Chat help in understanding the existing codebase?

- A. By answering questions about the code and generating explanations.
- B. By providing visual diagrams of the code structure.
- C. By running code linters and formatters.
- D. By automatically refactoring code to improve readability.

answer: A
es: Chat responde preguntas y explica el código.
en: Copilot Chat answers questions about the code and explains it.
note: Repeat of question 41.
source: CertyIQ GH-300 PDF, question 138

## pdf-139
domain: privacy-and-safeguards
When can GitHub Copilot still use content that was excluded using content exclusion?

- A. When the repository level settings allow overrides by the user.
- B. If the contents of an excluded file are referenced in code that is not excluded, for example function calls.
- C. When the user prompts with @workspace.
- D. If the content exclusion was configured at the enterprise level, and is overwritten at the organization level.

answer: B
es: Puede usar información de archivos excluidos referenciados en código no excluido.
en: Copilot can still use semantic information from excluded files when non-excluded code references them, for example through function calls.
note: Repeat of question 101.
source: CertyIQ GH-300 PDF, question 139

## pdf-140
domain: copilot-features
What is the best way to share feedback about GitHub Copilot Chat when using it on GitHub Mobile?

- A. By tweeting at GitHub's official X (previously known as Twitter) account.
- B. The Settings menu in the GitHub Mobile app.
- C. Use the emojis in the Copilot Chat interface.
- D. The feedback section on the GitHub website.

answer: C
es: En GitHub Mobile, califica en la interfaz del chat.
en: Rate Copilot Chat responses directly in the chat interface on GitHub Mobile.
note: Repeat of question 17.
source: CertyIQ GH-300 PDF, question 140

## pdf-141
domain: prompt-engineering
What are two techniques that can be used to improve prompts to GitHub Copilot? (Select two.)

- A. Provide insight on where to get the content from to get a response
- B. Provide links to supporting documentation
- C. Provide all information about the utilized files
- D. Provide specific success criteria

answer: A, D
es: Da criterios de éxito y explica de dónde sacar el contenido.
en: Good prompts give specific success criteria and say which sources or content to base the answer on.
note: Similar to question 71, where the PDF marks a different second answer. Only "specific success criteria" is marked in both.
source: CertyIQ GH-300 PDF, question 141

## pdf-142
domain: productivity
What caution should developers exercise when using GitHub Copilot?

- A. GitHub Copilot's capability to optimize complex mathematical computations.
- B. GitHub Copilot's automatic update of outdated mathematical formulas to modern standards.
- C. GitHub Copilot's reliance on pattern-based responses, without verifying computation accuracy.
- D. GitHub Copilot's ability to execute and veri fy mathematical results in real-time.

answer: C
es: Copilot no verifica la precisión de los cálculos.
en: Copilot predicts from patterns and does not verify computations; test the results.
note: Repeat of question 90.
source: CertyIQ GH-300 PDF, question 142

## pdf-143
domain: prompt-engineering
What is few-shot prompting?

- A. Telling GitHub Copilot about the mechanism you want it to use and how it processes the input.
- B. Telling GitHub Copilot from which sources it should base the response on.
- C. Telling GitHub Copilot to try multiple times to answer the prompt
- D. Telling GitHub Copilot to iterate several times on the answer before returning to you.

answer: A
es: Few-shot: varios ejemplos de lo que quieres.
en: Few-shot prompting gives several examples so Copilot follows the pattern.
note: Repeat of question 69. Few-shot means several examples.
source: CertyIQ GH-300 PDF, question 143

## pdf-144
domain: prompt-engineering
How does GitHub Copilot utilize chat history to enhance its code completion capabilities?

- A. By sharing chat history with third-party services to improve integration and functionality.
- B. By using chat history to offer personalized code snippets based on previous projects.
- C. By analyzing past chat interactions to identify common programming patterns and intent.
- D. By logging chat history to monitor user activity and ensure compliance with coding standards.

answer: C
es: Analiza las interacciones anteriores para entender patrones e intención.
en: Copilot uses earlier turns of the conversation as context to understand your intent and patterns, which makes later suggestions more relevant. It does not share or log history for compliance.
note: Similar to question 60. The PDF marks B ("previous projects"), but chat history is about earlier prompts in the conversation, not other projects, so C is used here.
source: CertyIQ GH-300 PDF, question 144 (the PDF marks B)

## pdf-145
domain: productivity
How does GitHub Copilot Chat help to fix security issues in your codebase?

- A. By automatically refactoring the entire codebase to remove vulnerabilities.
- B. By providing detailed reports on the security vulnerabilities present in the codebase.
- C. By enforcing strict coding standards that prevent the introduction of vulnerabilities.
- D. By annotating the given suggestions with known vulnerability patterns.

answer: D
es: Anota sugerencias con patrones de vulnerabilidad conocidos.
en: Copilot Chat points out known vulnerability patterns and suggests fixes.
note: Repeat of question 82.
source: CertyIQ GH-300 PDF, question 145

## pdf-146
domain: privacy-and-safeguards
What do you check when GitHub Copilot content exclusions are not working?

- A. If the user is in an organization that has content exclusions configured.
- B. If the user is part of the content exclusion team that limits the use of content exclusions.
- C. If GitHub Copilot can connect to the server selected in your user settings.
- D. If the content exclusion settings changed in the last 30 minutes or before that.

answer: A, D
es: Revisa la organización con exclusiones y si el cambio fue hace menos de 30 minutos.
en: Check whether the user's organization configured the exclusion and whether it changed in the last 30 minutes.
note: Repeat of question 106.
source: CertyIQ GH-300 PDF, question 146

## pdf-147
domain: productivity
How does GitHub Copilot assist developers in reducing the amount of manual boilerplate code they write?

- A. By engaging in real-time collaboration with multiple developers to write boilerplate code.
- B. By refactoring the entire codebase to eliminate boilerplate code without developer input.
- C. By suggesting code snippets that can be reused across different parts of the project.
- D. By predicting future coding requirements and pre-emptively generating boilerplate code.

answer: C
es: Sugiere fragmentos reutilizables.
en: Copilot suggests reusable snippets for boilerplate.
note: Repeat of question 80.
source: CertyIQ GH-300 PDF, question 147

## pdf-148
domain: productivity
How can GitHub Copilot assist in maintaining consistency across your tests?

- A. By automatically fixing all tests in the code based on the context.
- B. By identifying a pattern in the way you write tests and suggesting similar patterns for new tests.
- C. By writing the implementation code for the function based on context.
- D. By providing documentation references based on industry best practices.

answer: B
es: Sigue el patrón de tus pruebas.
en: Copilot follows the pattern of your existing tests for new ones.
note: Repeat of question 93.
source: CertyIQ GH-300 PDF, question 148

## pdf-149
domain: productivity
In what ways can GitHub Copilot contribute to the design phase of the Software Development Life Cycle (SDLC)?

- A. GitHub Copilot can generate user interface (UI) prototypes without prompting.
- B. GitHub Copilot can manage design team collaboration and version control.
- C. GitHub Copilot can suggest design patterns and best practices based on the project's context and existing codebase.
- D. GitHub Copilot can independently create a complete software design.

answer: C
es: Sugiere patrones de diseño según el contexto del proyecto.
en: In design, Copilot suggests design patterns and best practices for your project's context.
note: Repeat of question 75.
source: CertyIQ GH-300 PDF, question 149

## pdf-150
domain: data-and-architecture
What role does the pre-processing of user input play in the data flow of GitHub Copilot Chat?

- A. It directly generates a response based on the user's input prompt.
- B. It filters out irrelevant information from the user's input prompt.
- C. It formats the output response before presenting it to the user.
- D. It enriches the input prompt with additional context before passing it to the language model.

answer: D
es: El preprocesamiento enriquece el prompt con contexto.
en: Pre-processing enriches the prompt with context before it reaches the model.
note: Repeat of question 51.
source: CertyIQ GH-300 PDF, question 150

## pdf-151
domain: privacy-and-safeguards
What are the effects of content exclusions? (Choose two.)

- A. The excluded content is not directly available to GitHub Copilot to use as context.
- B. GitHub Copilot suggestions are no longer available in the excluded files.
- C. The excluded content is no longer used while debugging the code.
- D. The IDE will not count coding suggestions in the excluded content.

answer: A, B
es: El contenido excluido no es contexto y no hay sugerencias en esos archivos.
en: Excluded content is not used as context and gets no suggestions.
note: Repeat of question 116.
source: CertyIQ GH-300 PDF, question 151

## pdf-152
domain: responsible-ai
Which principle emphasizes that AI systems should be understandable and provide clear information on how they work?

- A. Fairness
- B. Transparency
- C. Inclusiveness
- D. Accountability

answer: B
es: Transparency: sistemas comprensibles.
en: Transparency means AI systems are understandable and explain how they work.
note: Repeat of question 6.
source: CertyIQ GH-300 PDF, question 152

## pdf-153
domain: privacy-and-safeguards
What GitHub Copilot feature can be configured at the organization level to prevent GitHub Copilot suggesting publicly available code snippets?

- A. GitHub Copilot Chat in the IDE
- B. GitHub Copilot Chat in GitHub Mobile
- C. GitHub Copilot duplication detection filter
- D. GitHub Copilot access to Bing

answer: C
es: El filtro de detección de duplicados.
en: The duplication detection filter blocks suggestions matching public code.
note: Repeat of question 111.
source: CertyIQ GH-300 PDF, question 153

## pdf-154
domain: data-and-architecture
What are the potential limitations of GitHub Copilot Chat? (Choose two.)

- A. Limited training data
- B. Ability to handle complex code structures
- C. No biases in code suggestions
- D. Extensive support for all programming languages

answer: A, B
es: Datos de entrenamiento limitados y código complejo.
en: Copilot Chat is limited by its training data and can struggle with complex code structures.
note: Repeat of question 53.
source: CertyIQ GH-300 PDF, question 154

## pdf-155
domain: copilot-features
What method can be used to interact with GitHub Copilot?

- A. By using a properly configured GitHub CLI
- B. By using chat capabilities in NeoVim
- C. From a watch window in an IDE debug session
- D. From a web browser at https://github.copilot.com

answer: A
es: Puedes usar Copilot desde una GitHub CLI bien configurada.
en: A properly configured GitHub CLI (with Copilot) is a real way to use Copilot from the terminal. There is no github.copilot.com site.
note: Similar to question 46, where the PDF marks the Watch window option. Here it marks NeoVim chat, but the official NeoVim plugin offers code suggestions, not chat. A (the CLI) is used here. Low confidence.
source: CertyIQ GH-300 PDF, question 155 (the PDF marks B)

## pdf-156
domain: data-and-architecture
How does GitHub Copilot Chat utilize its training data and external sources to generate responses when answering coding questions?

- A. It primarily relies on the model's training data to generate responses.
- B. It primarily uses search results from Bing to generate responses.
- C. It combines its training data set, code in user repositories, and external sources like Bing to generate responses.
- D. It uses user-provided documentation exclusively to generate responses.

answer: C
es: Combina entrenamiento, código de repositorios y fuentes externas.
en: Copilot Chat combines its training, repository context and, when enabled, external sources such as Bing.
note: Repeat of question 5.
source: CertyIQ GH-300 PDF, question 156

## pdf-157
domain: prompt-engineering
How can you improve the context used by GitHub Copilot? (Choose two.)

- A. By opening the relevant tabs in your IDE
- B. By adding relevant code snippets to your prompt
- C. By adding the important files to your .gitconfig
- D. By adding the full file paths to your prompt of important files

answer: A, B
es: Abre las pestañas relevantes y agrega fragmentos al prompt.
en: Keep relevant tabs open and add relevant code snippets to the prompt to improve context.
note: Similar to question 64.
source: CertyIQ GH-300 PDF, question 157

## pdf-158
domain: productivity
How can GitHub Copilot be limited when it comes to suggesting unit tests?

- A. GitHub Copilot can generate all types of unit tests, including those for edge cases and complex integration scenarios.
- B. GitHub Copilot primarily suggests basic unit tests that focus on core functionalities, often requiring additional input from developers for comprehensive coverage.
- C. GitHub Copilot can handle any complexity in code and automatically generate appropriate unit tests.
- D. GitHub Copilot's limitations in generating unit tests can vary based on the IDE version you are using.

answer: B
es: Suele sugerir pruebas básicas.
en: Copilot tends to suggest basic tests; you add edge cases and complex scenarios.
note: Repeat of question 99.
source: CertyIQ GH-300 PDF, question 158

## pdf-159
domain: copilot-features
An independent contractor develops applications for a variety of different customers. Assuming no concerns from their customers, which GitHub Copilot plan is best suited?

- A. GitHub Copilot Individual
- B. GitHub Copilot Business
- C. GitHub Copilot Business for non-GHE Customers
- D. GitHub Copilot Enterprise
- E. GitHub Copilot Teams

answer: A
es: Un contratista independiente usa un plan individual.
en: An independent contractor fits an individual plan (now Copilot Pro or Pro+).
note: Repeat of question 38.
source: CertyIQ GH-300 PDF, question 159

## pdf-160
domain: data-and-architecture
What is a likely effect of GitHub Copilot being trained on commonly used code patterns?

- A. Suggest homogeneous solutions if provided a diverse data set.
- B. Suggest innovative coding solutions that are not yet popular.
- C. Suggest code snippets that reflect the most common practices in the training data.
- D. Suggest completely novel projects, while reducing time on a project.

answer: C
es: Sugiere las prácticas más comunes de su entrenamiento.
en: Copilot reflects the most common practices in its training data.
note: Repeat of question 48.
source: CertyIQ GH-300 PDF, question 160

## pdf-161
domain: productivity
In what way can GitHub Copilot and GitHub Copilot Chat aid developers in modernizing applications?

- A. GitHub Copilot can directly convert legacy applications into cloud-native architectures.
- B. GitHub Copilot can suggest modern programming patterns based on your code.
- C. GitHub Copilot can create and deploy full-stack applications based on a single query.
- D. GitHub Copilot can refactor applications to align with upcoming standards.

answer: B
es: Sugiere patrones modernos según tu código.
en: Copilot suggests modern patterns based on your code.
note: Repeat of question 85; here the PDF marks the same answer used there.
source: CertyIQ GH-300 PDF, question 161

## pdf-162
domain: responsible-ai
How can the concept of fairness be integrated into the process of operating an AI tool?

- A. Focusing on accessibility will ensure fairness.
- B. Focusing on collecting large datasets for training will ensure fairness.
- C. Regularly monitoring the AI tool's performance will ensure fairness in its outputs.
- D. Training AI data and algorithms to be free from biases will ensure fairness.

answer: C
es: Monitorear el desempeño mantiene la equidad.
en: Operating an AI tool fairly means regularly monitoring its outputs and correcting unfair results.
note: Repeat of question 9; here the PDF marks monitoring.
source: CertyIQ GH-300 PDF, question 162

## pdf-163
domain: privacy-and-safeguards
What is the correct way to exclude specific files from being used by GitHub Copilot Business during code suggestions?

- A. Modify the .gitignore file to include the specific files.
- B. Add the specific files to a copilot.ignore file.
- C. Use the GitHub Copilot settings in the user interface to exclude files.
- D. Rename the files to include the suffix _no_copilot.

answer: C
es: Se excluyen archivos en la configuración de Copilot en GitHub.
en: Content exclusions are configured in the Copilot settings on GitHub.com.
note: Repeat of question 115.
source: CertyIQ GH-300 PDF, question 163

## pdf-164
domain: responsible-ai
Why might a Generative AI (Gen AI) tool create inaccurate outputs?

- A. The Gen AI tool is overloaded with too many requests at once.
- B. The Gen AI tool is experiencing downtime and is not fully recovered.
- C. The Gen AI tool is programmed with a focus on creativity over factual accuracy.
- D. The training data might contain biases or inconsistencies.

answer: D
es: Los datos de entrenamiento pueden tener sesgos o inconsistencias.
en: Biased or inconsistent training data leads to inaccurate output.
note: Repeat of question 11.
source: CertyIQ GH-300 PDF, question 164

## pdf-165
domain: privacy-and-safeguards
What content can be configured to be excluded with content exclusions? (Choose three.)

- A. Lines in files
- B. Files
- C. Folders
- D. Repositories
- E. Gists

answer: B, C, D
es: Repositorios, archivos y carpetas.
en: Content exclusion works on repositories, files and folders.
note: Repeat of question 104.
source: CertyIQ GH-300 PDF, question 165

## pdf-166
domain: productivity
How does the /tests slash command assist developers?

- A. Constructs detailed test documentation.
- B. Creates unit tests for the selected code.
- C. Integrates with external testing frameworks.
- D. Executes test cases to find issues with the code.

answer: B
es: /tests crea pruebas unitarias.
en: /tests creates unit tests for the selected code.
note: Repeat of question 98.
source: CertyIQ GH-300 PDF, question 166

## pdf-167
domain: privacy-and-safeguards
How long does it take content exclusion to add or be updated?

- A. Up to 30 minutes
- B. 45 - 60 minutes
- C. 60 - 90 minutes
- D. 24 hours

answer: A
es: Hasta 30 minutos.
en: Content exclusion changes can take up to 30 minutes to apply.
note: Repeat of question 113.
source: CertyIQ GH-300 PDF, question 167

## pdf-168
domain: copilot-features
Which of the following is correct about GitHub Copilot Knowledge Bases?

- A. All repos are indexed
- B. Indexing is static
- C. It is an Enterprise feature
- D. All file types are indexed

answer: C
es: Las knowledge bases eran de Enterprise.
en: Knowledge bases were a Copilot Enterprise feature.
note: Knowledge bases were retired and replaced by Copilot Spaces, which work on all plans. Repeat of question 45.
source: CertyIQ GH-300 PDF, question 168

## pdf-169
domain: productivity
Which of the following scenarios best describes the intended use of GitHub Copilot Chat as a tool?

- A. A complete replacement for developers generating code.
- B. A productivity tool that provides suggestions, but relying on human judgment.
- C. A solution for software development, requiring no additional input or oversight.
- D. A tool solely designed for debugging and error correction.

answer: B
es: Herramienta de productividad con juicio humano.
en: Copilot Chat is a productivity tool; humans review and decide.
note: Repeat of question 83.
source: CertyIQ GH-300 PDF, question 169

## pdf-170
domain: data-and-architecture
Where is the proxy service hosted?

- A. Self hosted
- B. Amazon Web Service
- C. Microsoft Azure
- D. Google Cloud Platform

answer: C
es: El proxy está en Microsoft Azure.
en: The proxy runs in GitHub's Microsoft Azure tenant.
note: Repeat of question 62.
source: CertyIQ GH-300 PDF, question 170

## pdf-171
domain: prompt-engineering
What is zero-shot prompting?

- A. Giving as little context to GitHub Copilot as possible
- B. Telling GitHub Copilot it needs to show only the correct answer
- C. Only giving GitHub Copilot a question as a prompt and no examples
- D. Giving GitHub Copilot examples of the problem you want to solve
- E. Giving GitHub Copilot examples of the algorithm and outcome you want to use

answer: C
es: Zero-shot: solo la pregunta, sin ejemplos.
en: Zero-shot prompting gives only the task, with no examples.
note: Repeat of question 66.
source: CertyIQ GH-300 PDF, question 171

## pdf-172
domain: copilot-features
What is the primary role of the /optimize slash command in Visual Studio?

- A. Automatically formats the code according to the selected style guide.
- B. Enhances the performance of the selected code by analyzing its runtime complexity.
- C. Summarizes your documentation into more maintainable and readable formats.
- D. Translates code into a more performant language.

answer: B
es: /optimize mejora el rendimiento del código seleccionado.
en: In Visual Studio, /optimize suggests faster versions of the selected code.
note: Repeat of question 13.
source: CertyIQ GH-300 PDF, question 172

## pdf-173
domain: productivity
How can you use GitHub Copilot to get inline suggestions for refactoring your code? (Select two.)

- A. By adding comments to your code and triggering a suggestion.
- B. By highlighting the code you want to fix, right-clicking, and selecting "Fix using GitHub Copilot."
- C. By running the gh copilot fix command.
- D. By using the "/fix" command in GitHub Copilot in-line chat.
- E. By highlighting the code you want to fix, right-clicking, and selecting "Refactor using GitHub Copilot."

answer: A, E
es: Con comentarios o con la opción de refactorizar del menú contextual.
en: You can trigger refactoring suggestions with a comment or from the editor's Copilot context menu.
note: Similar to question 89, where the PDF marks /fix and the refactor menu option instead. Menu names differ by IDE. Low confidence.
source: CertyIQ GH-300 PDF, question 173

## pdf-174
domain: responsible-ai
Which of the following is a risk associated with using AI?

- A. AI algorithms are incapable of perpetuating existing biases.
- B. AI systems can sometimes make decisions that are difficult to interpret.
- C. AI eliminates the need for data privacy regulations.
- D. AI replaces the need for developer opportunities in most fields.

answer: B
es: Un riesgo: decisiones difíciles de interpretar.
en: AI systems can make decisions that are difficult to interpret.
note: Repeat of question 7; here the PDF marks this answer.
source: CertyIQ GH-300 PDF, question 174

## pdf-175
domain: copilot-features
Which of the following GitHub Copilot Business related activities can be tracked using the organization audit logs?

- A. Accepted chat suggestions
- B. Code suggestions made by GitHub Copilot
- C. Changes to content exclusion settings
- D. Suggestions blocked by duplication detection filtering

answer: C
es: El audit log registra cambios en exclusiones de contenido.
en: Audit logs record settings changes such as content exclusion changes.
note: Repeat of question 112.
source: CertyIQ GH-300 PDF, question 175

## pdf-176
domain: privacy-and-safeguards
What is the process behind identifying public code matches when using a public code filter enabled in GitHub Copilot?

- A. Running code suggestions through filters designed to detect public code
- B. Comparing suggestions against public code using machine learning.
- C. Analyzing the context and structure of the code being written
- D. Reviewing the user's browsing history to identify public repositories

answer: A
es: Las sugerencias pasan por filtros que detectan código público.
en: Suggestions are run through a filter that detects public code matches.
note: Repeat of question 110.
source: CertyIQ GH-300 PDF, question 176

## pdf-177
domain: productivity
What is a key benefit of using GitHub Copilot within a team environment?

- A. Automatically merges all team pull requests
- B. Encourages code consistency by offering similar suggestions to team members
- C. Generates team standup notes
- D. Replaces the need for any code review process

answer: B
es: Fomenta la consistencia del código en el equipo.
en: Copilot follows the patterns in your code, so team members get consistent suggestions. It never replaces code review or merges PRs.
source: CertyIQ GH-300 PDF, question 177

## pdf-178
domain: productivity
How can GitHub Copilot facilitate a smooth transition for developers to a new programming language? (Choose two)

- A. GitHub Copilot can provide real-time guidance and support to help the developers learn the syntax and best practices of the new language.
- B. GitHub Copilot’s /understand command will help GitHub Copilot to understand code written in a targeted programming language.
- C. GitHub Copilot can convert comments into code to grasp the syntax and nuances of a new programming language.
- D. GitHub Copilot Chat can provide guidance and support for common coding tasks and challenges in the targeted programming language.

answer: A, D
es: Guía en tiempo real y apoyo de Chat en el nuevo lenguaje.
en: Copilot gives real-time suggestions that show the syntax and practices of a new language, and Chat helps with common tasks in it. There is no /understand command.
note: Similar to question 87.
source: CertyIQ GH-300 PDF, question 178

## pdf-179
domain: responsible-ai
What are the potential risks associated with using GitHub Copilot? (Choose two)

- A. GitHub Copilot may introduce security vulnerabilities by suggesting code with known exploits.
- B. GitHub Copilot’s suggestions may not always reflect best practices or the latest coding standards.
- C. GitHub Copilot may increase development lead time by providing irrelevant suggestions.
- D. GitHub Copilot may decrease developer velocity by requiring too much time in prompt engineering.

answer: A, B
es: Riesgos: vulnerabilidades y código que no sigue buenas prácticas.
en: Generated code can include vulnerabilities and may not follow current best practices.
note: Repeat of question 10.
source: CertyIQ GH-300 PDF, question 179

## pdf-180
domain: responsible-ai
What are the potential legal and ethical risks of using GitHub Copilot? (Select three)

- A. GitHub Copilot may accidentally suggest hard-coded secrets from its training data.
- B. GitHub Copilot's suggestions may contain licensed code without providing necessary attribution.
- C. GitHub Copilot may suggest code that contains security vulnerabilities.
- D. GitHub Copilot may decrease developer productivity while processing far-fetched requests.

answer: A, B, C
es: Secretos en el código, código con licencia sin atribución y vulnerabilidades.
en: Legal and ethical risks include suggesting hard-coded secrets, licensed code without attribution and code with security vulnerabilities. Review, filters and scanning reduce them.
source: CertyIQ GH-300 PDF, question 180
