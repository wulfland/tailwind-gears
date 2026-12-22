# Chapter 9: optional lifecycle exercises

The chapter can be read without doing the activities. This guide keeps each activity's starting point, instructions, expected result, and the point where you return to the book together. The product data is fictional. The draft release notes and the two draft incident summaries are constructed examples with deliberate mistakes; the list of merged pull requests and the two log files are real records from the author's machine and from this repository. Where the guide reports what an assistant wrote, it names the date, the tool, and the number of runs. What an assistant writes differs by model, version, and day, so the guide tells you what to check, not what to expect word for word. Nothing here authorizes changes in the author's repository.

Use **your fork** and practice branches that you delete afterward. Nothing in this guide creates a release, an issue, or a setting in your GitHub account.

- [Writing release notes that the pull requests can check](#writing-release-notes-that-the-pull-requests-can-check)
- [Drafting an incident summary from the record](#drafting-an-incident-summary-from-the-record)
- [Worksheet: mapping your own stages](#worksheet-mapping-your-own-stages)

Product details were checked on December 15, 2026. The scripts and the by-hand routes need no AI plan. If you use an assistant for a drafting step, it uses your plan's allowance. Use only the sample data: do not paste logs or customer information from a real system into an assistant your organization has not approved for them.

The files are [`merged-prs.mjs`](merged-prs.mjs) and [`check-notes.mjs`](check-notes.mjs) for the first activity; [`probe.mjs`](probe.mjs), [`deploy.mjs`](deploy.mjs), and [`check-summary.mjs`](check-summary.mjs) for the second; saved inputs in [`samples/`](samples/); and the worksheet [`stage-map.md`](stage-map.md). The results quoted below were observed on the author's machine on December 15, 2026, with Node.js 26.12. The steps with an assistant were run on December 17, 2026, with Claude Code 2.1.332 and Copilot CLI 1.0.129-2, both with the model Claude Sonnet 5.5; another model, version, or day gives other results.

## Writing release notes that the pull requests can check

**Starting point:** Git, Node.js 24 LTS, npm, and a local clone of your fork after `npm ci`. An internet connection for part 2. Allow about 30 minutes.

### What you are doing and why

Imagine that you maintain the Tailwind Gears guides and want to tell readers what changed between November 1 and December 14, 2026. GitHub can generate a list of the merged pull requests, which is correct and hard to read. Notes written for readers are easy to read and can be wrong. You will make them checkable with one rule: every bullet cites at least one merged pull request as `#NUMBER`. A script then compares the notes with the list.

| Part | Question | How you find out | AI plan needed |
| --- | --- | --- | --- |
| 1 | What kinds of mistakes does a plausible draft contain? | The checker reads a constructed draft | No |
| 2 | Which pull requests were merged in a range you choose? | A script asks GitHub's API, read-only | No |
| 3 | Do your own notes hold up? | You write notes, alone or with an assistant, and check them | Optional |

The checker finds three kinds of problems: a cited number that is not a merged pull request in the list (`NOT MERGED`), a bullet with no citation (`NO SOURCE`), and a merged pull request that no bullet cites (`MISSING`). It cannot tell whether a bullet describes its pull request correctly. That part stays with you, in part 3.

### Setting up

Create a practice branch, so that your notes stay off `main`:

```sh
git switch main
git switch -c practice/ch09-notes
```

### Part 1: Checking a constructed draft

1. Open [`samples/notes-draft.md`](samples/notes-draft.md). It describes the changes to the guides in the author's repository between November 1 and December 14, 2026, and it reads like release notes. [`samples/merged-prs.json`](samples/merged-prs.json) is the list of the 15 pull requests that were merged into the default branch in that range, saved on December 15, 2026.
2. Run the checker on the two files:

```sh
node docs/chapter-09/check-notes.mjs docs/chapter-09/samples/notes-draft.md docs/chapter-09/samples/merged-prs.json
```

On the author's machine, the checker printed four problems and exited with status 1:

```text
NOT MERGED line 11: #4 is not a pull request merged into main from 2026-11-01 to 2026-12-14
NOT MERGED line 17: #26 is not a pull request merged into main from 2026-11-01 to 2026-12-14
NO SOURCE  line 18: "All guides now work with Node.js 26." cites no pull request
MISSING    #23 "Chapter 15: review fixes and a workflow lockfile for CI" was merged on 2026-11-11 and is not in the notes
```

The first line of the output, which names the repository, the range, and the counts, is left out here.

3. Find out what each problem means:
   - Open [pull request #4](https://github.com/wulfland/tailwind-gears/pull/4) on GitHub. It was merged on October 1, 2026, into a demonstration branch, not into the default branch and not in this range. The bullet describes a real change that readers of `main` do not have.
   - Open [pull request #26](https://github.com/wulfland/tailwind-gears/pull/26). It is a pull request titled "Make product search case-insensitive", closed without merging. The bullet cites it for the `deploy.yml` comment, which pull request #20 changed. A wrong number next to a right claim sends readers to something that never shipped.
   - Line 18 says that all guides now work with Node.js 26. No pull request says so. It is the kind of sentence that sounds like release notes and that nobody checked.
   - Pull request #23 changed the Chapter 15 guide and added a workflow lockfile. The draft leaves it out, and a lockfile is the change an operator of a fork most needs to know about.

The result of part 1 is a list of the mistakes a plausible draft makes. None of them is visible when you read the draft on its own.

### Part 2: Fetching the merged pull requests for a range

1. Choose a range. To compare with part 1, use the same dates; to see newer work, end the range today. The script reads the author's public repository by default, because a fresh fork has few pull requests of its own; pass `--repo` with your fork's name to read yours instead.

```sh
node docs/chapter-09/merged-prs.mjs --since 2026-11-01 --until 2026-12-14 --out merged-prs.json
```

The script sends read-only requests to `https://api.github.com` and writes the list to `merged-prs.json` in the repository's root. Without a token, GitHub allows 60 requests an hour, which is enough for several runs. It prints a summary such as `15 pull requests merged into main` and changes nothing on GitHub.

2. Open `merged-prs.json` and read the titles and descriptions. Each entry has the number, the title, the author, the merge time, the labels, the link, and the description its author wrote. The saved list in `samples/`, which part 1 uses, has no descriptions, because the checker does not need them.

If the script reports a rate limit, wait for the time it names, or set a token with read access in `GITHUB_TOKEN` for the one command. Do not commit the token or the JSON file.

### Part 3: Writing notes and checking them

1. Write the notes to `notes.md` in the repository's root. Group the changes by what changed for a reader of the guides, not by chapter number, and cite every pull request a bullet describes. You can write them yourself or ask an assistant. If you use one, give it the JSON file and a prompt such as:

```text
Write release notes for readers of the Tailwind Gears companion guides
from the pull requests in merged-prs.json. Group them by what changed for a
reader. Every bullet must cite each pull request it describes as #NUMBER.
Do not describe anything that is not in a pull request title or description.
Cite every pull request in the file at least once.
```

2. Run the checker on your notes:

```sh
node docs/chapter-09/check-notes.mjs notes.md merged-prs.json
```

Fix what it reports and run it again until it prints `Every claim cites a merged pull request, and every merged pull request is covered.` and exits with status 0. The checker treats every bullet as a claim; headings and introductory paragraphs are ignored.

3. Read each bullet next to the pull request it cites. Open the pull request on GitHub and correct any bullet that cites the right number and describes it wrongly. This is the check no script does.

For comparison, Claude Code and Copilot CLI each wrote the notes twice on December 17, 2026, from the list of part 2. No draft invented a pull request or left one out. Three of the four still failed the checker at first, with 16 to 36 problems of one kind: the assistant split a pull request into several bullets and put the number only on the last one, although the prompt asks for it on every bullet. Add the number to each bullet, or tell the assistant what the checker reported. The descriptions matter as much as the prompt. Six earlier drafts from a list that held only titles all passed the checker at once, and they said little more than the titles did.

### What the result means

You now have notes in which every claim can be traced to a merged pull request, and you have seen that the checks a script can do (citations, missing work, unsourced claims) are different from the check a person must do (whether the description is right). In a real release, you would paste the notes into the release form, with the generated list underneath, and a person would publish them.

The limits: the checker sees only numbers and bullets. A bullet that cites `#16` and invents a feature passes. A team that adds an assistant to its release process still needs the person who reads the notes next to the pull requests.

### Cleaning up

Delete the practice files and the branch:

```sh
rm -f notes.md merged-prs.json
git switch main
git branch -D practice/ch09-notes
```

Return to the book at **Operating with AI: incident summaries and AI-assisted SRE**.

## Drafting an incident summary from the record

**Starting point:** Git, Node.js 24 LTS, npm, a local clone of your fork with a clean working tree, and three terminal windows open in the repository's root. Everything runs on `localhost`. Allow about 30 minutes.

### What you are doing and why

You will cause a small incident on your own machine, watch a probe catch it, take the change back, and then write the summary of what happened. Chapter 6's candidate A is the cause: it makes the catalog search case-insensitive by building a regular expression from whatever a visitor types, so a search for `(` throws, and the API answers with status 500.

`deploy.mjs` applies the candidate to your working tree, and the development server reloads when the files change. That stands in for a deployment: there is no build, no environment, and no traffic, but the probe sees the same change in behavior that a user would.

| Part | Question | How you find out | AI plan needed |
| --- | --- | --- | --- |
| 1 | What can a plausible summary written without the logs get wrong? | The checker compares a constructed summary with saved logs | No |
| 2 | When did the failure start and end? | A probe and a release script write two logs | No |
| 3 | Does your summary match the logs? | You write a summary and check it | Optional |
| 4 | What can a summary with correct times still get wrong? | You read a second constructed summary against the logs | No |

The checker reads each line of a summary, decides from its words which event the line describes (the release, the first failing probe, the rollback, or the first passing probe after it), and compares the time on the line with that event in the logs. It accepts a difference of 5 seconds when the line gives seconds, and the same minute when it gives only minutes. When a line gives several times, such as "from the first failure at 10:12:04 to the recovery at 10:13:04", each time may fit any event the line names. A time copied with its milliseconds from another line of the logs is printed as `in the logs` and is not counted as a problem. It also compares any duration with the time from the first failure to the recovery. It cannot tell whether the cause you wrote is right.

### Setting up the incident

Candidate A is a change to the unfixed search. If you merged the search fix of Chapter 3 into your `main`, the candidate does not apply there, so this activity starts from the author's baseline in every case. `git fetch` downloads it and changes none of your branches; `FETCH_HEAD` is Git's name for the commit it just downloaded:

```sh
git fetch https://github.com/wulfland/tailwind-gears.git main
git switch -c practice/ch09-incident FETCH_HEAD
npm ci
```

### Part 1: Checking a constructed summary

1. Open [`samples/summary-draft.md`](samples/summary-draft.md), a constructed summary written as somebody might write it without the logs, and the two logs from the author's replay on December 15, 2026: [`samples/probe-log.txt`](samples/probe-log.txt) and [`samples/deploy-log.txt`](samples/deploy-log.txt).
2. Run the checker:

```sh
node docs/chapter-09/check-summary.mjs docs/chapter-09/samples/summary-draft.md docs/chapter-09/samples/probe-log.txt docs/chapter-09/samples/deploy-log.txt
```

On the author's machine, it confirmed two times and reported three problems, with exit status 1. The first failure was at 17:43:31, not 17:45; the rollback, at 17:44:29, has no time in the summary; and the impact lasted 1 minute, from 17:43:31 to 17:44:31, not about 3 minutes.

The result of part 1 is a list of what to look for in your own summary: a time that is only roughly right, an event without a time, and a duration that nobody measured. The draft is constructed, so it shows what the checker finds and not how people usually err.

### Part 2: Causing and ending the incident

1. In the first terminal, start the development server:

```sh
npm run dev
```

It listens on `http://127.0.0.1:5173`. If that port is taken, start it with `PORT=5199 npm run dev` and pass `--url http://127.0.0.1:5199` to the probe.

2. In the second terminal, start the probe:

```sh
node docs/chapter-09/probe.mjs
```

Every two seconds, it asks for the health endpoint, a search for `Helmet`, and a search for `(`, prints one line, and appends it to `probe.log`. A healthy line looks like this:

```text
2026-12-15T17:43:09.007Z  OK    health 200  Helmet 200 (2)  "(" 200 (0)
```

3. In the third terminal, release candidate A:

```sh
node docs/chapter-09/deploy.mjs release
```

The script refuses if `server/` or `tests/` has uncommitted changes. Otherwise it applies the patch and writes the time to `deploy.log`. Within a few seconds, the probe's lines change to `FAIL`, with `"(" 500`. The search for `Helmet` still answers 200, which is why such a change passes a quick manual check. While the server reloads, a line may read `DOWN`; that is the restart, not the incident.

4. Wait about a minute, then roll back:

```sh
node docs/chapter-09/deploy.mjs rollback
```

The probe returns to `OK`. Wait for two or three `OK` lines, then stop the probe with Ctrl+C. Leave the server running or stop it, as you like.

5. Confirm that the code is unchanged:

```sh
git status
```

It must report no changes in `server/` or `tests/`. The two logs are ignored by Git, so they do not appear.

On the author's machine, the release was at 17:43:29, the first `FAIL` at 17:43:31, the rollback at 17:44:29, and the first `OK` after it at 17:44:31.

### Part 3: Writing the summary and checking it

1. Write `summary.md` in the repository's root from the two logs. Give the release, the first failure, the rollback, and the recovery each a line with its time in UTC, and state the impact with a duration. You can write it yourself or ask an assistant. If you use one, give it both logs and a prompt such as:

```text
Draft an incident summary from probe.log and deploy.log. Give one line each
for the release, the first failing probe, the rollback, and the first passing
probe after the rollback, with the time in UTC as the logs show it. State the
impact as the time from the first failure to the recovery. Quote the log line
behind every time. Do not state a cause beyond what the logs show.
```

2. Run the checker on your summary and your logs:

```sh
node docs/chapter-09/check-summary.mjs summary.md probe.log deploy.log
```

Fix what it reports until every line is `ok`, it prints `Every time and the duration match the logs.`, and it exits with status 0.

3. Add a short cause and one follow-up action yourself, for example that the search must treat a visitor's text as text and that the test suite needs a search with special characters. The checker ignores these lines.

For comparison, Claude Code and Copilot CLI each drafted the summary three times on December 17, 2026, from the two saved logs of part 1. In all six, the four event times and the duration were right, and none claimed a cause. One said that 31 probes had failed; the log has 30. The checker does not count probes, so it passed that summary. Read every number the checker does not mention against the logs yourself.

### Part 4: Reading what no script checks

A summary can have every time right and still say things the record does not support. [`samples/summary-impact.md`](samples/summary-impact.md) is a second constructed draft of the same incident.

1. Run the checker on it:

```sh
node docs/chapter-09/check-summary.mjs docs/chapter-09/samples/summary-impact.md docs/chapter-09/samples/probe-log.txt docs/chapter-09/samples/deploy-log.txt
```

Observed on December 18, 2026: five `ok` lines, `Every time and the duration match the logs.`, and exit status 0.

2. Now read the draft sentence by sentence next to the two logs, and mark every statement that no log line supports. Do this before you read on.

3. Compare your marks with this list:

| Statement in the draft | What the logs say |
| --- | --- |
| "the on-call engineer was alerted" | Nothing. The probe wrote a line; no log records that a person was told. Detection by a probe and detection by a person are two events |
| "all customers could search again" | The three requests of the probe passed again. The logs contain no customer |
| "the catalog search was unavailable" | Every line of the probe log shows `Helmet 200`. One kind of search failed, the one with a parenthesis |
| "About 40 customers were affected" | Nothing. The probe is one synthetic client, and the logs do not count visitors |
| "roughly 2 percent of all searches failed" | Nothing. The logs do not contain the searches of visitors |
| "the search library does not validate its input" | Nothing. The logs show a status 500 after a release. The cause is in the code of candidate A, which builds a regular expression from the visitor's text; no library is involved |

A sentence for the impact that the record supports: for one minute, between the probe's first failure at 17:43:31 and its first success at 17:44:31, a search for `(` answered with status 500; the logs do not show whether a visitor ran such a search. To say more, a real system needs its request log or its telemetry.

4. If you drafted your own summary with an assistant in part 3, read it the same way. Add this sentence to the prompt and compare the drafts: `State only what a log line supports, and write "not in the logs" for the number of affected users and for the cause.`

### What the result means

Your summary's times and duration now match the record, and you have seen that matching times are the smaller part of a correct summary. The timeline and the impact are the parts an assistant can draft from logs and a script can check. The cause, the lessons, and the follow-up are the parts that need people who know the system.

The limits: the probe asks three questions, so it notices only failures those questions reach. The checker matches times by keywords in each line, so a line that uses unusual words for an event may be reported as unsupported; reword it rather than changing the checker. On a line with several events it cannot tell which time belongs to which event, so read those lines yourself. A real incident has more than four events, and its summary needs more than a timeline.

### Cleaning up

Stop the server and the probe if they still run, delete the files you made, and delete the practice branch once `git status` reports a clean working tree:

```sh
rm -f summary.md probe.log deploy.log
git status
git switch main
git branch -D practice/ch09-incident
```

Return to the book at **Summary**.

## Worksheet: mapping your own stages

[`stage-map.md`](stage-map.md) is a table with the columns of Table 9.1 and a row per stage. Fill it in for one product with the people who work on it. For each row, answer three questions: what the stage spends time on that nobody would miss, what extra work an assistant creates downstream, and what fails visibly when the assistant's output is wrong. Then pick one row: the one with the largest waste where the evidence already exists. A row without evidence is where you write the check first.

The worksheet has no expected result. Keep it with your team's working agreement and revisit it when you add an assistant to a stage.
