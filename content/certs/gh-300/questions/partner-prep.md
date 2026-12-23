---
title: Microsoft Partner exam prep
description: Knowledge checks from the Microsoft Partner Credential Ready GH-300 "Tech Prep Session" (tp) and "Exam Prep" (ep) decks, aligned with the August 7, 2026 skills outline. The decks give no answer key (except the case study); answers and explanations were written for this site and checked against GitHub Docs and Microsoft Learn.
order: 4
---
## tp-1
domain: responsible-ai
A developer accepts a Copilot suggestion that calls a library method. The build fails because the method does not exist in the installed version of the library. Which limitation of generative AI does this show?

- A. Hallucination: the model produced plausible but incorrect code
- B. Prompt injection
- C. Content exclusion
- D. Rate limiting

answer: A
es: Es una alucinación: código que parece correcto pero usa algo que no existe. Se mitiga verificando con la documentación y las pruebas.
en: The model produced confident, plausible code that is wrong for your environment: a hallucination. Verify against the library documentation and let the build and tests catch it. Prompt injection is manipulating the prompt, content exclusion hides files from Copilot, and rate limiting is about request volume.
source: Microsoft Partner GH-300 Tech Prep Session, knowledge check 1

## tp-2
domain: responsible-ai
Copilot generates a function that passes the existing unit tests. What should the developer do BEFORE merging?

- A. Merge immediately because the tests pass
- B. Turn off code review for AI-generated changes
- C. Ask Copilot to regenerate until the code looks different
- D. Review the logic, check edge cases and security, and add tests where coverage is missing

answer: D
es: Pasar las pruebas existentes no basta: revisa la lógica, los casos límite y la seguridad, y agrega pruebas que falten.
en: Existing tests only prove what they check. Treat AI code like a new colleague's: read and understand it, check edge cases and security, and add tests for what is not covered. Your normal quality gates still apply to AI-generated changes.
source: Microsoft Partner GH-300 Tech Prep Session, knowledge check 2

## tp-3
domain: copilot-features
A developer wants Copilot to add input validation to an API, update the related tests, run them and fix any failures, with as few manual steps as possible. What should they use?

- A. Inline suggestions
- B. Copilot Chat in ask mode
- C. Suggestions matching public code
- D. Agent mode in the IDE

answer: D
es: Implementar, correr pruebas y corregir en ciclo es el trabajo del agent mode.
en: Agent mode plans the change, edits several files, runs terminal commands such as the tests, and iterates on the failures. Inline suggestions complete code as you type, ask mode answers without changing files, and "suggestions matching public code" is a policy, not a way to work.
source: Microsoft Partner GH-300 Tech Prep Session, knowledge check 3

## tp-4
domain: copilot-features
A developer wants to install GitHub Copilot CLI on their laptop with npm. Which command should they run?

- A. pip install copilot-cli
- B. gh extension install github/gh-copilot
- C. npm install -g @github/copilot
- D. code --install-extension GitHub.copilot

answer: C
es: El Copilot CLI actual es el paquete npm @github/copilot. gh-copilot era la extensión antigua de GitHub CLI.
en: GitHub Copilot CLI is installed globally from the @github/copilot npm package (Homebrew, WinGet and an install script also work), and you then sign in with /login. gh extension install github/gh-copilot installed the old, retired "gh copilot" extension; the code command installs the VS Code extension.
source: Microsoft Partner GH-300 Tech Prep Session, knowledge check 4

## tp-5
domain: copilot-features
A developer wants Copilot Chat to explain how authentication works across all the files in the project, not only the file that is open. What should the developer use?

- A. The @workspace agent in Copilot Chat
- B. Accept the ghost text with Tab
- C. The /tests slash command on the open file
- D. Alt+] to cycle through suggestions

answer: A
es: @workspace da contexto de todo el proyecto, no solo del archivo abierto.
en: @workspace (or #codebase) lets Chat search the whole project for context. Ghost text and Alt+] are about inline suggestions, and /tests writes tests for the selected code.
source: Microsoft Partner GH-300 Tech Prep Session, knowledge check 5

## tp-6
domain: copilot-features
An organization owner must assign Copilot seats to every member of the "platform" team from an automation script. What should they use?

- A. The REST API to add the team to the organization's Copilot subscription
- B. Ask each developer to buy Copilot Pro
- C. A content exclusion for the team's repositories
- D. The organization audit log
answer: A
es: Automatizar asientos = API REST de Copilot (agregar el equipo con selected_teams).
en: The Copilot user management REST API can add a team (POST /orgs/{org}/copilot/billing/selected_teams) or users to the subscription, which a script can call. The audit log only records what changed, content exclusions control what Copilot reads, and personal Pro plans are not managed by the organization.
source: Microsoft Partner GH-300 Tech Prep Session, knowledge check 6

## tp-7
domain: data-and-architecture
Put these stages of a Copilot code suggestion in order: (1) the response is post-processed and filtered, (2) the IDE gathers context and builds a prompt, (3) the LLM generates a completion, (4) the proxy filters the prompt. Which sequence is correct?

- A. 3 → 2 → 4 → 1
- B. 4 → 2 → 3 → 1
- C. 2 → 3 → 4 → 1
- D. 2 → 4 → 3 → 1

answer: D
es: Contexto y prompt → filtros del proxy → modelo → post-procesamiento.
en: The client gathers context and builds the prompt, the proxy filters it (prompt manipulation, toxicity), the model generates the completion, and post-processing checks quality, security and, if enabled, matches with public code before the suggestion is shown.
source: Microsoft Partner GH-300 Tech Prep Session, knowledge check 7

## tp-8
domain: data-and-architecture
Copilot keeps suggesting a method that was removed in the latest version of a framework your team uses. What is the most likely cause, and the best response?

- A. The model's training data predates the change; give current documentation or examples as context and validate
- B. The public code filter; turn it off
- C. Content exclusion is blocking the framework
- D. The developer's seat has expired

answer: A
es: El modelo aprendió de datos anteriores al cambio. Dale documentación o ejemplos actuales como contexto y valida.
en: Models have a training cutoff, so they can suggest APIs that were deprecated or removed later. Give the current documentation or examples as context and validate the result. The public code filter, content exclusions and seats do not cause outdated suggestions.
source: Microsoft Partner GH-300 Tech Prep Session, knowledge check 8

## tp-9
domain: prompt-engineering
A developer wants Copilot to convert dates from an unusual in-house format. The first prompt gives inconsistent results. What is the best next step?

- A. Add two or three input-and-output examples of the conversion to the prompt
- B. Repeat the same prompt
- C. Shorten the prompt to a single word
- D. Close all open files

answer: A
es: Para un formato propio, few-shot: da varios ejemplos de entrada y salida.
en: A custom format is where few-shot prompting helps most: two or three input and output examples show the pattern. Repeating the prompt gives similar inconsistency, a one-word prompt removes information, and closing files removes context.
source: Microsoft Partner GH-300 Tech Prep Session, knowledge check 9

## tp-10
domain: prompt-engineering
After an hour of chatting about a database migration, a developer asks Copilot Chat about an unrelated CSS bug and gets answers that mention the migration. What should the developer do?

- A. Exclude the migration files from Copilot
- B. Ask the same question again
- C. Turn off inline suggestions
- D. Start a new chat thread for the CSS bug

answer: D
es: El historial del chat entra en el prompt. Para un tema nuevo, abre un chat nuevo (o /clear).
en: The conversation history is part of the prompt, so old topics leak into new answers. Start a new thread (or use /clear) when the task changes. Excluding files or turning off inline suggestions does not reset the chat context.
source: Microsoft Partner GH-300 Tech Prep Session, knowledge check 10

## tp-11
domain: productivity
A developer joins a team with a large legacy codebase and needs to understand a complex module without leaving the IDE. What should they do?

- A. Turn on the public code filter
- B. Turn off Copilot to avoid distraction
- C. Ask Copilot to rewrite the module first
- D. Select the module's code and use /explain in Copilot Chat

answer: D
es: Para entender código desconocido sin salir del IDE: selecciónalo y usa /explain.
en: /explain on the selected code gives a walkthrough inside the IDE, and you can ask follow-up questions. Rewriting code you do not understand yet is risky, and the public code filter does not help you understand code.
source: Microsoft Partner GH-300 Tech Prep Session, knowledge check 11

## tp-12
domain: productivity
Copilot generates unit tests that all pass. A reviewer notices the assertions only check that the function returns a value, not that the value is correct. What should the developer do?

- A. Accept the tests because coverage went up
- B. Delete the tests
- C. Strengthen the assertions to check expected values and add edge-case tests
- D. Ask Copilot to change the tests until they pass

answer: C
es: Las pruebas generadas también pueden estar mal: cada aserción debe verificar el comportamiento esperado.
en: Weak assertions give coverage without checking behaviour. Make each assertion check the expected value and add edge cases. Changing tests "until they pass" tests what the code does today, not what it should do.
source: Microsoft Partner GH-300 Tech Prep Session, knowledge check 12

## tp-13
domain: privacy-and-safeguards
An organization owner sets a content exclusion for *.env files. A developer notices that Copilot in agent mode still reads a .env file. What is the most likely reason?

- A. The public code filter is turned off
- B. The file must also be listed in .gitignore
- C. Content exclusion is not supported in agent mode, so other controls are needed
- D. The developer needs a Copilot Pro plan

answer: C
es: La exclusión de contenido no es una barrera completa en agent mode; necesitas otros controles.
en: The prep deck teaches that content exclusion does not cover Edit and agent modes, so sensitive files need other controls (permissions, secrets management, not keeping secrets in the repository). The public code filter, .gitignore and plan type do not change this.
note: GitHub's content exclusion page (late 2026) now says IDE agents respect exclusions when they read files through Copilot tools and check file paths in commands, but can still miss indirect access, and that exclusion is not a security boundary. For the exam (August 2026 outline), C is the expected answer.
source: Microsoft Partner GH-300 Tech Prep Session, knowledge check 13

## tp-14
domain: privacy-and-safeguards
Legal requires that developers with Copilot Business seats never receive suggestions that match public code on GitHub. What should the administrator do?

- A. Set the organization policy for suggestions matching public code to Block
- B. Ask each developer to change their personal Copilot settings
- C. Add a content exclusion for every repository
- D. Turn off Copilot Chat

answer: A
es: Para que sea obligatorio para todos: política de la organización, "Suggestions matching public code" = Block.
en: The "Suggestions matching public code" policy set to Block is enforced for every member; personal settings are not enforcement. Content exclusion controls what Copilot reads (input), not what it may suggest (output).
source: Microsoft Partner GH-300 Tech Prep Session, knowledge check 14

## ep-1
domain: responsible-ai
Copilot suggests importing a package you have never heard of. What should you do FIRST?

- A. Verify that the package exists and is trustworthy in the official registry and docs
- B. Install it — Copilot is trained on real code
- C. Ask Copilot Chat whether the package is real
- D. Disable inline suggestions

answer: A
es: Primero verifica que el paquete exista y sea confiable en el registro oficial. Preguntarle a Copilot no es validar.
en: Models can invent package names, and attackers register such names. Check the official registry and documentation before installing. Asking Copilot to confirm itself is not validation.
source: Microsoft Partner GH-300 Exam Prep, question 1

## ep-2
domain: responsible-ai
Your team requires pull request descriptions to state when significant code was generated with Copilot. Which responsible AI principle does this support MOST directly?

- A. Fairness
- B. Inclusiveness
- C. Transparency
- D. Reliability and safety

answer: C
es: Decir cuándo y cómo se usó IA es transparencia.
en: Being open about when and how AI was used is transparency. Fairness is about treating people equally, inclusiveness about access for everyone, and reliability and safety about dependable behaviour.
source: Microsoft Partner GH-300 Exam Prep, question 2

## ep-3
domain: responsible-ai
A developer accepts a long Copilot suggestion that implements an authentication flow. What is the BEST next step before merging?

- A. Merge — Copilot follows security best practices
- B. Add a comment saying it was AI-generated and merge
- C. Ask Copilot to rewrite it in another language
- D. Review the code, add and run tests, and run code scanning

answer: D
es: Código sensible como autenticación: revisión, pruebas y code scanning antes de hacer merge.
en: Copilot does not guarantee secure code. Security-sensitive code needs a review, tests and code scanning before merge. Labelling it as AI-generated is transparency, not validation.
source: Microsoft Partner GH-300 Exam Prep, question 3

## ep-4
domain: responsible-ai
Junior developers accept Copilot code they cannot explain. Which mitigation BEST addresses this harm?

- A. Disable Copilot for junior developers
- B. Require them to explain changes in code review and use /explain to learn unfamiliar code
- C. Increase the number of suggestions shown
- D. Turn on the public code filter

answer: B
es: Contra la dependencia excesiva: que expliquen sus cambios en la revisión y usen /explain para aprender. No se prohíbe la herramienta.
en: Over-reliance is mitigated with review, explanation and learning, not by banning the tool. Asking people to explain their changes and using /explain addresses the actual harm: code nobody understands.
source: Microsoft Partner GH-300 Exam Prep, question 4

## ep-5
domain: copilot-features
You want Copilot to refactor three specific files. You choose the files and want to review each proposed change before keeping it. Which feature fits BEST?

- A. Inline suggestions
- B. Copilot coding agent
- C. Agent mode with no files specified
- D. Copilot Edits with the three files in the working set

answer: D
es: Tú eliges los archivos y revisas cada cambio: Copilot Edits con esos archivos en el working set. En agent mode, Copilot decide el alcance.
en: Copilot Edits (Edit mode) works on the files you put in the working set and shows each change for you to keep or undo. Agent mode decides the scope itself, and the coding agent works on GitHub in a pull request.
note: VS Code removed the built-in Edit mode in mid-2026 (agent mode replaced it); Visual Studio still has Copilot Edits. The exam outline of August 2026 still lists Edits, so remember the distinction: Edits = your scope, agent = Copilot's scope.
source: Microsoft Partner GH-300 Exam Prep, question 5

## ep-6
domain: copilot-features
In VS Code you want Copilot to implement a feature, run the test suite, and fix failures until tests pass. Which mode should you use?

- A. Agent mode
- B. Edits
- C. Ask
- D. Inline chat

answer: A
es: Implementar, correr pruebas y corregir hasta que pasen: agent mode.
en: Only agent mode runs terminal commands such as the test suite and iterates on the results. Edits changes the files you choose, Ask answers without editing, and inline chat changes code where you are.
source: Microsoft Partner GH-300 Exam Prep, question 6

## ep-7
domain: copilot-features
Every Copilot Chat response in a repository should follow your coding conventions without developers restating them. What should you add?

- A. A prompt file in .github/prompts
- B. A content exclusion
- C. A .github/copilot-instructions.md file
- D. An MCP server

answer: C
es: Siempre aplicado = archivo de instrucciones (.github/copilot-instructions.md). Un prompt file se ejecuta solo cuando lo llamas.
en: Repository custom instructions in .github/copilot-instructions.md are added to every request automatically. Prompt files are reusable prompts you run on demand, content exclusion hides files, and an MCP server adds tools.
source: Microsoft Partner GH-300 Exam Prep, question 7

## ep-8
domain: copilot-features
Your team wants one tested, reusable prompt for generating unit tests that anyone can run from chat. What should you create?

- A. A GitHub Actions workflow
- B. A .github/prompts/unit-tests.prompt.md file
- C. An audit log stream
- D. A Copilot Space with no files

answer: B
es: Prompt reutilizable para el equipo = prompt file en .github/prompts/*.prompt.md.
en: A prompt file (.github/prompts/*.prompt.md) is a reusable prompt that anyone can run from chat. Instructions files apply always; prompt files run on demand. Actions, audit logs and an empty Space do not give a reusable chat prompt.
source: Microsoft Partner GH-300 Exam Prep, question 8

## ep-9
domain: copilot-features
In a Copilot CLI session, a developer wants to check which directories Copilot is allowed to read and change files in. Which slash command should they use?

- A. /list-dirs
- B. /mcp
- C. /model
- D. /reset-allowed-tools

answer: A
es: /list-dirs muestra los directorios permitidos (/add-dir agrega uno).
en: /list-dirs shows the directories Copilot CLI may access, and /add-dir adds one. /mcp manages MCP servers, /model chooses the model, and /reset-allowed-tools clears the tools you approved.
source: Microsoft Partner GH-300 Exam Prep, question 9

## ep-10
domain: copilot-features
Copilot CLI should run npm test without asking each time, but must still ask before any other shell command. What should you use?

- A. --allow-all-tools
- B. /clear
- C. --deny-tool 'shell(npm test)'
- D. --allow-tool 'shell(npm test)'

answer: D
es: Aprobar solo un comando: --allow-tool 'shell(npm test)'. --allow-all-tools aprueba todo.
en: --allow-tool 'shell(npm test)' pre-approves only that command, so everything else still asks. --allow-all-tools approves everything (over-permission), --deny-tool blocks the command, and /clear starts a new conversation.
source: Microsoft Partner GH-300 Exam Prep, question 10

## ep-11
domain: copilot-features
During a long agent session, investigating logs fills the context window and the main task loses track. What is the BEST approach?

- A. Increase the font size
- B. Paste the full logs into chat
- C. Delegate the log investigation to a sub-agent and keep only its summary
- D. Disable MCP servers

answer: C
es: Un sub-agente trabaja en su propio contexto y devuelve solo un resumen; el contexto principal queda limpio.
en: A sub-agent does a bounded task in its own context and returns its findings to the main agent, so the investigation does not fill the main conversation. Pasting full logs makes the problem worse.
note: Sub-agents make their own model requests, so a smaller main context does not always mean lower total cost.
source: Microsoft Partner GH-300 Exam Prep, question 11

## ep-12
domain: copilot-features
An organization wants new hires to receive a Copilot seat automatically when the HR system creates their account. What should the admin use?

- A. The audit log
- B. The Copilot REST API to add users to the subscription
- C. Content exclusions
- D. A prompt file

answer: B
es: Asignar asientos de forma automática = API REST de Copilot (agregar usuarios).
en: The Copilot user management REST API can add users (POST /orgs/{org}/copilot/billing/selected_users) from any automation, such as the HR provisioning flow. The audit log records changes but does not make them.
source: Microsoft Partner GH-300 Exam Prep, question 12

## ep-13
domain: copilot-features
Security needs to find which owner disabled the Copilot code review policy last week. Where should they look?

- A. Copilot usage metrics
- B. Repository content exclusions
- C. The developer's IDE logs
- D. Organization audit log filtered to Copilot events

answer: D
es: Quién cambió una política = audit log, filtrado con action:copilot.
en: The audit log records Copilot plan changes such as policies, settings and seat assignments; filter with action:copilot. It does not contain prompts or suggestions. Usage metrics show adoption, not who changed a setting.
note: Audit log events are kept for 180 days; stream them to a SIEM for longer history.
source: Microsoft Partner GH-300 Exam Prep, question 13

## ep-14
domain: copilot-features
A developer wants to try agent-generated commands on an unfamiliar repository without risking changes to their own machine, and to resume the work later from another device. What should they use?

- A. copilot --cloud to start a cloud sandbox session
- B. /sandbox enable
- C. --allow-all-tools
- D. A content exclusion

answer: A
es: Aislado de tu máquina y retomable desde otro dispositivo: sesión en la nube (copilot --cloud). /sandbox enable es un sandbox local.
en: copilot --cloud runs the session in a GitHub-hosted, isolated sandbox that you can resume from another device. /sandbox enable restricts commands on your own machine but stays local, and --allow-all-tools removes safety prompts.
note: An administrator must allow cloud sandboxes by policy.
source: Microsoft Partner GH-300 Exam Prep, question 14

## ep-15
domain: copilot-features
A team wants Copilot Chat answers grounded in a curated set of repositories, design docs and notes that everyone on the team can reuse. What should they set up?

- A. A content exclusion
- B. GitHub Spark
- C. A Copilot Space with those sources
- D. The audit log

answer: C
es: Contexto curado y compartido para el chat = Copilot Space.
en: A Copilot Space collects repositories, files, docs and notes as shared context that grounds Chat answers for everyone who can use the Space. GitHub Spark builds small apps from natural language, and content exclusion removes context instead of adding it.
source: Microsoft Partner GH-300 Exam Prep, question 15

## ep-16
domain: data-and-architecture
At which stage are Copilot suggestions checked against public code before being shown to the user?

- A. Context gathering
- B. Prompt building
- C. Inside the IDE's spell checker
- D. Post-processing

answer: D
es: La comparación con código público ocurre en el post-procesamiento, después del modelo.
en: After the model responds, post-processing runs quality and security checks and, if the policy is set, compares the suggestion plus about 150 characters of surrounding code with public code on GitHub.
source: Microsoft Partner GH-300 Exam Prep, question 16

## ep-17
domain: data-and-architecture
Inline suggestions ignore helper functions defined in another file. What is the simplest way to improve them?

- A. Restart the computer
- B. Open the related file in an editor tab so it can be used as context
- C. Use a content exclusion on the helper file
- D. Switch off chat
answer: B
es: Las pestañas abiertas son contexto: abre el archivo del helper.
en: Inline completions use the code around the cursor and the files open in other tabs. Opening the helper's file gives Copilot that context. Excluding it does the opposite.
source: Microsoft Partner GH-300 Exam Prep, question 17

## ep-18
domain: data-and-architecture
A Copilot Business customer asks whether their prompts and code are used to train the underlying models. What is the correct answer?

- A. No — Business and Enterprise data is not used for model training; details are in the Copilot Trust Center
- B. Yes, always
- C. Only on weekends
- D. Only if content exclusions are off

answer: A
es: Los datos de Business y Enterprise no se usan para entrenar modelos.
en: Copilot Business and Enterprise data is not used to train models; the Copilot Trust Center and the Data Protection Agreement describe the details. Since April 24, 2026, Free, Pro and Pro+ interaction data is used for training by default unless the user opts out.
source: Microsoft Partner GH-300 Exam Prep, question 18

## ep-19
domain: prompt-engineering
You need Copilot to generate test data in your team's exact JSON format. Which technique works BEST?

- A. Zero-shot: "generate test data"
- B. Increase the temperature
- C. Few-shot: give two example records in your format, then ask for more
- D. Ask in a different language

answer: C
es: Formato exacto propio = few-shot: muestra un par de registros de ejemplo.
en: Examples of the exact format (few-shot prompting) are the clearest way to get output in a house format. A zero-shot request gives a generic shape, and temperature is not a Copilot Chat setting you tune for format.
source: Microsoft Partner GH-300 Exam Prep, question 19

## ep-20
domain: prompt-engineering
Copilot Chat keeps referring to a database task you discussed an hour ago while you now ask about CSS. What should you do?

- A. Repeat the question in capital letters
- B. Start a new thread or use /clear and give the new context
- C. Switch to a bigger model
- D. Disable inline suggestions

answer: B
es: El historial sigue entrando en el prompt: nuevo hilo o /clear.
en: Chat history is included in each prompt. When the topic changes, start a new thread or use /clear and give the new context.
source: Microsoft Partner GH-300 Exam Prep, question 20

## ep-21
domain: prompt-engineering
Which prompt is MOST likely to give a useful result?

- A. "Fix this."
- B. "Code please."
- C. "Make my code better and faster and also write docs and tests."
- D. "Write a Python 3.12 function that validates UK postcodes, returns True/False, and handles empty strings and lowercase input."

answer: D
es: Una tarea, específica, con lenguaje, entrada, salida y casos: D.
en: D follows the 4 Ss: a single, specific task with the language, the expected output and the edge cases. A and B are vague, and C mixes several tasks in one prompt.
source: Microsoft Partner GH-300 Exam Prep, question 21

## ep-22
domain: productivity
You need unit tests for an existing function, including boundary values. What is MOST effective?

- A. Type "test" in a new file and accept the first suggestion
- B. Ask Copilot to remove the function
- C. Select the function, use /tests and ask for edge cases such as empty, None and maximum values
- D. Add a content exclusion to the tests folder

answer: C
es: Selecciona la función, usa /tests y pide casos límite explícitos.
en: Selecting the function gives the right context, /tests generates tests for it, and naming the edge cases (empty, None, maximum) makes Copilot cover them. Then review the assertions.
source: Microsoft Partner GH-300 Exam Prep, question 22

## ep-23
domain: productivity
You must convert a COBOL module to Java without changing its behaviour. What should you do FIRST?

- A. Generate tests that capture the current behaviour, then translate step by step
- B. Ask Copilot to translate the whole system in one prompt
- C. Delete the COBOL code
- D. Disable code review

answer: A
es: Primero pruebas que capturen el comportamiento actual (characterization tests); luego traduce por partes.
en: Characterization tests record what the legacy code does today, so you can prove the translation keeps the behaviour. Then translate in small, tested steps. One giant prompt is hard to review and verify.
source: Microsoft Partner GH-300 Exam Prep, question 23

## ep-24
domain: productivity
GitHub code scanning reports a SQL injection vulnerability. Which Copilot capability can propose a fix directly on the alert?

- A. Content exclusions
- B. Copilot Spaces
- C. GitHub Spark
- D. Copilot Autofix

answer: D
es: Copilot Autofix propone la corrección sobre la alerta de code scanning.
en: Copilot Autofix suggests a fix for a code scanning alert, which you review like any other change. Spaces give shared context, Spark builds small apps, and content exclusions hide files from Copilot.
source: Microsoft Partner GH-300 Exam Prep, question 24

## ep-25
domain: privacy-and-safeguards
Copilot must never use files in /payments/keys as context in any repository of the organization. What should the admin configure?

- A. Block suggestions matching public code
- B. An organization-level content exclusion for that path
- C. An audit log stream
- D. A prompt file

answer: B
es: Que Copilot no lea ciertos archivos en toda la organización = exclusión de contenido a nivel de organización.
en: Content exclusion controls what Copilot can read (input); the organization level covers all its repositories. Blocking public code matches controls what Copilot may suggest (output).
source: Microsoft Partner GH-300 Exam Prep, question 25

## ep-26
domain: privacy-and-safeguards
Legal requires that no developer in the enterprise receives suggestions matching public code. What should be configured?

- A. A content exclusion for all repositories
- B. Disable Copilot Chat
- C. An enterprise policy that blocks suggestions matching public code
- D. Code referencing only

answer: C
es: Para toda la empresa: política enterprise que bloquea sugerencias que coinciden con código público.
en: An enterprise policy applies to every organization and cannot be overridden by them. Code referencing (Allow) shows matches with their licences instead of blocking them, and content exclusion is about input.
source: Microsoft Partner GH-300 Exam Prep, question 26

## ep-27
domain: privacy-and-safeguards
An admin added a content exclusion, but a developer still gets suggestions in that file a few minutes later. What is the MOST likely fix?

- A. Wait for the settings to propagate, then reload the IDE window
- B. Remove the exclusion
- C. Buy more seats
- D. Enable the public code filter

answer: A
es: Una exclusión nueva puede tardar hasta 30 minutos en un IDE abierto: espera o recarga.
en: Exclusion changes can take up to 30 minutes to reach an IDE that already loaded the settings; reloading the window or the exclusion settings applies them right away.
source: Microsoft Partner GH-300 Exam Prep, question 27

## ep-28
domain: privacy-and-safeguards
Case study, Fabrikam Bank (Copilot Enterprise, 2,000 developers, 300 repositories). Requirements: R1 Copilot never reads /payments/keys; R6 no suggestions matching public code. Which TWO settings meet R1 and R6? (Choose two.)

- A. Organization content exclusion for /payments/keys
- B. Audit log streaming
- C. Policy blocking suggestions matching public code
- D. A prompt file for security reviews

answer: A, C
es: R1 (entrada) = exclusión de contenido; R6 (salida) = política que bloquea código público.
en: R1 is about input, so a content exclusion; R6 is about output, so the public code policy set to Block. The audit log tracks changes (R4) and a prompt file does not enforce anything.
source: Microsoft Partner GH-300 Exam Prep, question 28 (case study, the deck gives A and C)

## ep-29
domain: copilot-features
Case study, Fabrikam Bank. Requirement R2: the same review standards on every pull request. How should Fabrikam meet R2?

- A. Ask reviewers to paste rules into chat
- B. Repository custom instructions with the review standards, and a ruleset that requests Copilot code review automatically
- C. Content exclusions for non-compliant files
- D. GitHub Spark

answer: B
es: Estándares siempre aplicados (instrucciones) + revisión automática de Copilot con un ruleset.
en: Custom instructions hold the review standards so Copilot code review applies them every time, and a ruleset requests the Copilot review on every pull request automatically. Pasting rules by hand is neither consistent nor enforced.
source: Microsoft Partner GH-300 Exam Prep, question 29 (case study, the deck gives B)

## ep-30
domain: copilot-features
Case study, Fabrikam Bank. Requirement R5: agents work on backlog issues; humans approve. Which approach meets R5?

- A. Let agents push directly to main
- B. Use Copilot Edits on each developer machine
- C. Assign issues to the Copilot coding agent; it opens draft PRs that require human review under branch protection
- D. Disable code review to move faster

answer: C
es: Asignar issues al coding agent; abre PRs en borrador que una persona debe aprobar.
en: The coding agent works on an assigned issue and opens a draft pull request; branch protection and required reviews keep a human in control. It never merges its own work.
note: The rest of the case study: R3 (seats assigned automatically) is met with the Copilot REST API, and R4 (track who changes Copilot policies) with the audit log filtered by action:copilot.
source: Microsoft Partner GH-300 Exam Prep, question 30 (case study, the deck gives C)
