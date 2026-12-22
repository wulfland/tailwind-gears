# Template: AI policy for code

Copy this file into the repository or the wiki where your team keeps its working agreements, and replace every `TODO`. Delete what does not apply. Keep it short enough that people read it: one page is the target.

**Owner:** TODO (a named person or role who answers questions and approves exceptions)
**Approved by:** TODO (who signed it off, for example engineering leadership with legal and security)
**Valid from:** TODO **Next review:** TODO (at most twelve months later; earlier when a tool, plan, or term changes)

## 1. Scope

This policy applies to TODO (teams, repositories, and contractors) and to every tool that generates or changes code, tests, configuration, or documentation: assistants in the editor, agents in the terminal, agents in the cloud, and AI steps in workflows.

## 2. Approved tools and plans

| Tool | Plan or account | Approved for | Settings that must stay on or off |
| --- | --- | --- | --- |
| TODO | TODO (company plan, not a personal one) | TODO | TODO (for example, training on our data off, suggestions matching public code blocked) |

Personal plans and unapproved tools are not used on company code.

## 3. Data

- Never paste credentials, keys, customer data, or personal data into a prompt or an issue an agent reads.
- Repositories marked TODO (for example, regulated or customer-specific) are excluded from AI tools, or limited to TODO.
- Personal data: TODO (who confirmed that the vendor's data processing agreement covers these tools, where the data is processed, and whether an impact assessment is needed; in the EU, ask your data protection officer).
- Employee data: TODO (which usage metrics and logs exist per person, who may see them, and that they are not used to rate individuals; where a works council exists, the agreement with it).

## 4. What AI may and may not do

| May | Only with | Never |
| --- | --- | --- |
| TODO (for example, draft code, tests, and documentation; open pull requests) | TODO (for example, change workflows, dependencies, or authentication code: review by the code owners) | TODO (for example, approve, merge, or deploy; read production secrets) |

## 5. Gates

Every change passes the same gates, whoever or whatever wrote it. The gate table in `gate-table.md` lists them by risk. A person with write access approves every pull request an agent opened, except where the gate table allows approval by exception, and that person is not the one who asked for it.

## 6. Disclosure and records

- Pull requests say which tool contributed and how, in the description or in a commit trailer (TODO: the trailer you use, for example `Assisted-by:` or `Co-authored-by:`).
- Agent session logs stay linked from the pull request.

## 7. Licenses and external contributions

- TODO: how matches with public code are handled (blocked, or allowed with a reference that a person checks).
- External contributors follow TODO (link to `CONTRIBUTING.md`): disclose AI assistance, and the contributor remains responsible for the license and the sign-off.

## 8. Incidents and exceptions

- Rollout: TODO (who was trained and when, where the approved tools are requested, and when the use of tools is asked about again).

- A suspected leak, a license problem, or an agent acting outside this policy goes to TODO within TODO hours.
- Exceptions are requested from the owner, recorded with a reason and an end date, and reviewed at the next review date.
