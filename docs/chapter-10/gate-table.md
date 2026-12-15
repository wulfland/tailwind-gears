# Template: gates by risk tier

Fill in one row per kind of change in your repository. The tier comes from two questions: how much breaks if the change is wrong (blast radius), and how fast you can take it back (reversibility). The gates apply to every author, person or agent.

| Tier | Example changes | Blast radius | Reversible how fast | Deterministic gates | Human gate | Who may approve |
| --- | --- | --- | --- | --- | --- | --- |
| 1 Low | Documentation, tests that only add cases, copy text | One page or one test | Minutes, by revert | Build, tests, link check | Optional review, or approval by exception | Any maintainer |
| 2 Medium | Code behind a flag, internal tools, refactorings with tests | One feature | Minutes, by flag or revert | Tests, acceptance check, scope and protected-file check, code scanning | One review by a code owner | A code owner who did not ask for the change |
| 3 High | Authentication, payments, data migrations, workflows, dependencies | The product or its data | Hours, or never | All of the above, plus dependency review and secret scanning | Two reviews, one from security or the owning team | Named owners only, no bypass |
| TODO | | | | | | |

For each row, check three things:

1. **Every deterministic gate fails visibly** when the change is wrong. If none would, write the check first.
2. **The human gate sees what it needs:** the diff, the results of the deterministic gates, and, for an agent's change, the session log.
3. **Nobody approves their own request.** For an agent's pull request, the person who asked for it is the requester.
