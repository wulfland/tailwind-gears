# Growth plan: an apprenticeship path and a ladder rubric

A worksheet from the Chapter 6 companion guide for the section *Rebuilding career ladders and the junior on-ramp*. It holds the four steps of the chapter's apprenticeship path with an exit condition for each, and a rubric to set against your current career ladder.

The path and the rubric are the chapter's recommendation, not a research finding. The order of the steps follows a split inside the assisted group of one small randomized trial: the participants who used an assistant to explain scored higher on the quiz that followed the task than the ones who delegated it. The split itself was not randomized, and the authors draw no causal conclusion from it (Shen and Tamkin, [How AI assistance impacts the formation of coding skills](https://www.anthropic.com/research/AI-assistance-coding-skills), 2026; 52 participants). Adapt both to your organization, and agree them with the people they apply to.

Keep names and assessments of real people out of a public fork. Copy the sheet into your own document system before you fill it in.

## The apprenticeship path

A step ends when its exit condition is met, not after a fixed time. A person can be at different steps for different kinds of work.

| Step | What the person does | What the senior does | Exit condition | Where to practice in the book |
| --- | --- | --- | --- | --- |
| 1. Do it by hand | Small, bounded tasks without delegating them; the assistant explains, the person decides and types | Pairs; asks for a prediction before each run | Fixes a bug that has a failing test, alone, and can explain why the fix is right | The search fix of Chapters 2 and 3 |
| 2. Explain a change you did not write | Reviews agent pull requests and writes down what each will do before running the checks | Compares the prediction with the result, and asks what the person would read first next time | Predictions hold for the kind of change the team delegates | The judging exercise in this guide |
| 3. Delegate under review | Writes the issue, the acceptance check, and the limits for an agent | Reviews the brief before the agent starts, and the pull request after | Briefs for one kind of task need no correction | The readiness questions of Chapter 2; Chapter 8 |
| 4. Own a gate | Is the named reviewer for one kind of agent change, and adds a check when a defect gets past the existing ones | Samples the reviews instead of repeating them | Has found a defect the checks missed, added the check, and told the team | Dependency updates in Chapter 15; documentation in Chapter 16 |

The exit conditions name evidence. Behind them stand five things a person on this path must be able to do without an assistant and without a colleague at their side. Check them from time to time, on real work:

- Read code they have never seen and say what it does.
- Find the cause of a failure from a log and a stack trace.
- Design a test that fails for the right reason.
- Reason about data: say what a migration does to the rows that already exist.
- Explain why the system behaved as it did in production.

For each person on the path, write down:

- The kind of work and the current step: _(for example: API changes, step 2)_
- The evidence for the last exit condition: _(a pull request, a review, a brief)_
- What they will do by hand this month, and why that task: _(one task)_
- Who pairs with them, and when: _(a name and a recurring time)_

## The ladder rubric

Set each line of your current ladder against the right-hand column. A line that asks for volume or speed describes what an assistant now supplies. Rewrite it so that it asks for a judgment someone can look at.

| If the ladder asks for this | Ask for this instead | Look at this, do not count it |
| --- | --- | --- |
| Delivers many changes | Directs changes that are accepted without rework | A sample of the person's issues with the pull requests they led to |
| Writes complex code | Reduces what has to be verified: smaller changes, clearer boundaries | Two or three changes where the design made the review short |
| Works fast | Finds the defect the checks miss | Review comments that changed an outcome |
| Owns a component | Answers for what merges in it, from people and from agents | How incidents and near misses in that component were handled |
| Knows the code base | Writes down what the team knows, where people and agents can read it | Instruction files, architecture notes, and decisions the person recorded |
| Mentors others | Has brought people to the point where they review on their own | Who moved a step on the path above |

Two cautions:

- Do not replace the old counts with new ones. Briefs written, agent sessions started, or credits used are counts of activity, and Chapter 1 explains why they must not rank people.
- Change the ladder together with the people it applies to, and keep the current one in force until the new one is agreed.
