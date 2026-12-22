# Template: gates by risk tier

Fill in one row per kind of change in your repository. The tier comes from three questions:

1. **Reach:** what can the change influence if it is wrong (blast radius)?
2. **Authority:** with whose rights does it run or act? Think of secrets, tokens with write access, and files that agents read as instructions.
3. **Recovery:** how fast, and at what cost, can you take it back (reversibility)?

A change gets the highest tier that any of the three answers gives it. The gates apply to every author, person or agent.

| Tier | Example changes | Reach | Authority | Recovery | Deterministic gates | Human gate | Who may approve |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 Low | User documentation and copy text that no tool reads as instructions; tests that only add cases, where CI runs them without secrets or write access | One page or one test | None beyond a read-only CI job | Minutes, by revert | Build, tests, link check | Optional review, or approval by exception | Any maintainer |
| 2 Medium | Code behind a flag, internal tools, refactorings with tests | One feature | The application's own rights | Minutes, by flag or revert | Tests, acceptance check, scope and protected-file check, code scanning | One review by a code owner | A code owner who did not ask for the change |
| 3 High | Authentication, payments, data migrations, dependencies; workflows and anything a privileged job runs; instruction files for agents such as `AGENTS.md`, `.github/copilot-instructions.md`, skills, and hooks | The product, its data, the pipeline, or what every later agent session does | Secrets, write access, or the rights of every agent that reads the file | Hours, or never | All of the above, plus dependency review and secret scanning | Two reviews, one from security or the owning team | Named owners only, no bypass |
| TODO | | | | | | | |

## Paths are a first guess

It is convenient to assign a tier by file path, and required reviewers by path are how you enforce one. Do not let the path decide alone:

- A Markdown file is documentation when people read it and an instruction when an agent does. List the instruction files of your repository by name in the high tier; a pattern such as `*.md` or `docs/**` does not know which they are.
- A test, a build script, or a configuration file is code that the pipeline runs. Look at the workflow that runs it: if that job has secrets or a token with write access, the file runs with them, and it belongs in the tier of the workflow.
- A path may raise the tier of a change and never lower it. A pull request that touches one high-tier file is a high-tier pull request.

For each row, check three things:

1. **Every deterministic gate fails visibly** when the change is wrong. If none would, write the check first.
2. **The human gate sees what it needs:** the diff, the results of the deterministic gates, and, for an agent's change, the session log.
3. **Nobody approves their own request.** For an agent's pull request, the person who asked for it is the requester.
