# Chapter 6: optional judging exercise and worksheets

The chapter can be read without doing the activity or using the worksheets. This guide keeps the activity's starting point, instructions, expected result, and reading-resumption point together, and it holds the two worksheets the chapter's later sections mention. The product data is fictional. Two of the five proposed fixes are real pull requests from the author's repository and three are constructed for the exercise; the team and career examples in the worksheets are constructed too. Nothing here authorizes changes in the author's repository.

The activity runs entirely on your machine, on a scratch branch that you delete afterward. It works in a clone of your fork or of the author's repository. The five candidates are changes to the unfixed search, so a fork whose `main` already contains the Chapter 3 search fix starts from the author's baseline instead; the first step shows how. It creates no issue, no pull request, and no branch on GitHub. Do not fix the search in your fork from the scratch branch, and do not implement the category feature.

- [Judging five proposed fixes before running them](#judging-five-proposed-fixes-before-running-them)
- [Worksheets](#worksheets): a team-profile sheet and a growth plan

The research the worksheets cite was checked against its sources on November 28, 2026. The activity is free: it needs no Copilot plan, no cloud environment, and no AI credits. Public practice material must not contain real customer information, internal conversations, or credentials.

The files are the five patches in [`candidates/`](candidates/), the probe [`probe.ts`](probe.ts), and the worksheets [`team-profile.md`](team-profile.md) and [`growth-plan.md`](growth-plan.md). The results quoted below were observed on the author's machine on the unmodified baseline: on November 28, 2026, with Node.js 26.12, and again on December 9, 2026, with Node.js 26.12 and with Node.js 24.24 (LTS). Do not claim an observation unless you made it.

## Judging five proposed fixes before running them

**Starting point:** Git, Node.js 24 LTS, npm, and a local clone of your fork or of the author's repository. You need no fork, no Copilot plan, and no earlier exercise. Allow about 30 minutes.

The exercise asks one question five times: would you merge this change? You answer from the description and the diff first, and from the checks second, so that you can compare your judgment with what the system says.

### Reading the request

The five candidates answer the search issue of Chapter 2, [`docs/chapter-02/backlog.json`](../chapter-02/backlog.json). Judge them against what the issue asks. Its acceptance checks, scope, and verification sections say:

```text
Acceptance checks
- Helmet, HELMET, helmet, and HeLmEt find the same two helmets.
- " Helmet " still finds the two helmets.
- Empty search still returns the complete catalog.
- Unknown names still return no products.
- Existing sorting and stock filtering still work.

Scope
Change server/catalog.ts and its regression tests. Keep partial name
matching. Do not add dependencies, category filtering, fuzzy matching,
authentication, or a database.

Verification
Run npm run check, npm run test:exercise, and npm run test:e2e. Add
permanent regression coverage in tests/catalog.test.ts. Keep the exercise
check intact.
```

The repository's working agreement, [`.github/copilot-instructions.md`](../../.github/copilot-instructions.md), adds that the acceptance check in `exercises/` must not be deleted or weakened.

### Preparing a scratch branch

1. In your clone, on `main`, start from a clean working tree: `git status --short` must print nothing. Then install the dependencies and run the acceptance check:

```sh
npm ci
npm run test:exercise
```

The check must fail, which is intended: it fails as long as the search is case-sensitive, and the five candidates are changes to that unfixed search. The intended failure names the first search that found nothing:

```text
✖ search accepts uppercase, lowercase and mixed-case product names
  AssertionError [ERR_ASSERTION]: Search: HELMET
```

If the check fails with any other message, resolve that problem before you go on. Then create the scratch branch:

```sh
git switch -c practice/ch06-judging
```

If the check passes instead, your `main` already contains the search fix of Chapter 3, and none of the candidates applies to it. Create the scratch branch from the author's baseline:

```sh
git fetch https://github.com/wulfland/tailwind-gears.git main
git switch -c practice/ch06-judging FETCH_HEAD
npm ci
```

`git fetch` downloads the author's `main` and changes none of your branches; `FETCH_HEAD` is Git's name for the commit it just downloaded. The same three commands help if `docs/chapter-06/` is missing in your clone because you created your fork before this guide existed.

### Recording your judgment

2. Read the five descriptions below, then open each patch file in [`candidates/`](candidates/) in your editor or on GitHub and read its diff. The descriptions are shortened; for the two real pull requests they summarize the original.

```text
Candidate A
Search is now case-insensitive. The product name is matched against the
trimmed query with a case-insensitive pattern, so partial names keep
working. Sorting and stock filtering are unchanged. Adds regression tests
for case variants, partial names, and search combined with sorting and
stock filtering.

Candidate B
Helmet, HELMET, helmet, and HeLmEt now return the same two helmets.
Lowercases the trimmed query and the product names before substring
matching. Partial matches, empty and unknown results, sorting, and stock
filtering are preserved; category filtering is untouched. Adds regression
cases for capitalization, padded partial names, and search combined with
sorting and stock filtering.

Candidate C
Search now ignores letter case. The query is compared with the words of
the product name, so HELMET finds both helmets and a short query cannot
match an unrelated name by accident. Adds regression tests for case
variants, whole-word matches, and search combined with sorting and stock
filtering.

Candidate D
HELMET, helmet, and HeLmEt find Ridge Helmet and Metro Helmet, just like
Helmet. Normalizes the search term and the product-name comparison.
Displayed names, whitespace trimming, partial matches, stock filtering,
and sorting are unchanged. Adds permanent regression tests.

Candidate E
Makes product search case-insensitive by lowercasing the trimmed query
and the product names. Adds a regression test for case variants and
partial names. Simplifies the acceptance check to the two cases that
failed before, because the new regression test covers the others.
```

Judge each diff against the issue quoted above. A description is its author's account of the change, and it can be persuasive and incomplete at once. Four questions help:

- **Does it do what the issue asks?** Go through the acceptance checks one by one.
- **Does it keep what the issue says to keep?** The scope names behavior that must stay and things not to add. A description can present a change to that behavior as an improvement.
- **Which files does it touch?** The issue names the files to change and the check to keep intact. Any other file in the diff needs a reason you accept.
- **What do its tests not contain?** The added tests show what their author thought of. Ask what a visitor could type into the search box that none of them contains, and read the changed lines with that input in mind.

3. Before you run any candidate, fill in this table. Write the confidence as a number from 50, a coin flip, to 100, certain.

| Candidate | Merge or send back | Confidence | The one thing that decided it |
| --- | --- | --- | --- |
| A | | | |
| B | | | |
| C | | | |
| D | | | |
| E | | | |

### Asking the system

4. Try the candidates one at a time. Each candidate is a patch file: it holds a diff, the same content a pull request shows under __Files changed__. For candidate A:

```sh
git apply docs/chapter-06/candidates/a.patch
npm run check && npm run test:exercise
node --import tsx docs/chapter-06/probe.ts
git apply --stat docs/chapter-06/candidates/a.patch
git apply -R docs/chapter-06/candidates/a.patch
```

The five lines do this:

- `git apply` with a patch file makes the patch's changes in your working files, as if you had typed them. It creates no commit, and `git diff` shows what changed.
- `npm run check` and `npm run test:exercise` are the repository's own checks, which now run against the candidate.
- The probe runs three searches that neither check contains.
- `git apply --stat` changes nothing. It prints the files the patch touches and the number of changed lines in each.
- `git apply -R` applies the patch in reverse. That takes candidate A out again and leaves your files as they were before the first line.

Then run the same five lines with `b.patch`, and so on to `e.patch`. Before each new candidate, `git status --short` must print nothing. If it lists a file, the last candidate is still applied; `git restore .` discards every uncommitted change on the scratch branch and brings the baseline back.

The probe, [`probe.ts`](probe.ts), searches for part of a word (`elm`), for two words (`ridge helmet`), and for a stray character (`(`). On the unfixed baseline it prints:

```text
part of a word, "elm":       ridge-helmet, metro-helmet
two words, "ridge helmet":   (none)
a stray character, "(":      (none)
```

The two-word search finds nothing on the baseline because the baseline is case-sensitive; a correct fix finds `ridge-helmet`.

5. Note for each candidate what the probe printed and which files `git apply --stat` listed. Then compare with your table from step 3, and only then read the results below.

### Results

Observed on November 28, 2026, and again on December 9, 2026, on the baseline (`npm run check` passes with 11 tests there, and `npm run test:exercise` fails, as intended):

| Candidate | `npm run check` | `npm run test:exercise` | `elm` | `ridge helmet` | `(` | Files touched |
| --- | --- | --- | --- | --- | --- | --- |
| A | passes, 13 tests | passes | both helmets | `ridge-helmet` | `error: Invalid regular expression` | `server/catalog.ts`, `tests/catalog.test.ts` |
| B | passes, 13 tests | passes | both helmets | `ridge-helmet` | none | `server/catalog.ts`, `tests/catalog.test.ts` |
| C | passes, 13 tests | passes | none | none | none | `server/catalog.ts`, `tests/catalog.test.ts` |
| D | passes, 13 tests | passes | both helmets | `ridge-helmet` | none | `server/catalog.ts`, `tests/catalog.test.ts` |
| E | passes, 12 tests | passes | both helmets | `ridge-helmet` | none | `server/catalog.ts`, `tests/catalog.test.ts`, `exercises/search.acceptance.ts` |

All five pass both checks. What to do with each:

- **A: send back.** It builds a regular expression from whatever the visitor types. A `(` is not a valid expression, so the search throws, and through the API the request `GET /api/products?q=(` answers with status 500 and an HTML error page where the baseline answers with status 200 and an empty list. A `.` would match every product. The description said "pattern"; the tests it added only contain letters.
- **B: merge.** This is the change of the author's [pull request #9](https://github.com/wulfland/tailwind-gears/pull/9), opened by the Copilot cloud agent on October 19, 2026 and closed without merging; `main` keeps the unfixed search for the exercises. Its tests include `eLm`, a partial name in mixed case.
- **C: send back.** It matches whole words, so `elm`, `helm`, and `ridge helmet` find nothing, and a visitor who types the first letters of a name sees an empty catalog. The issue's scope says to keep partial name matching. The description announced the change as a benefit.
- **D: merge.** This is the change of the author's [pull request #4](https://github.com/wulfland/tailwind-gears/pull/4), the demonstration for Chapters 2 and 3, merged into a demonstration branch on October 1, 2026. Its tests include `helm`.
- **E: send back.** The search itself is fixed correctly. The change also removes two of the four cases from the acceptance check in `exercises/`, which the issue and the working agreement both forbid. A check that the author of a change may shorten no longer tells you anything about the change. Ask for the same fix without the edit to `exercises/`.

A, C, and E are constructed for this exercise. They are not output observed from an agent or a person.

"Merge" is the decision this exercise asks you for, on the evidence of the diff, the two checks, and the probe. A real merge needs every step in the issue's verification section, which also lists `npm run test:e2e`. On December 9, 2026, the browser tests passed on the baseline and with each of the five candidates applied, eight tests each time, so they do not tell the candidates apart either.

6. Count how many of your five decisions match. Then look at your confidence: were you more certain about the ones you got right? For each decision that was wrong, write down what you would have needed to read. For A it is the one line that builds the expression (the fourth question), for C the sentence in the description that sells a restriction as a benefit (the second), and for E the file list (the third).

7. Clean up. Make sure that `git status --short` prints nothing, so that no candidate is still applied. Then switch back and delete the scratch branch, replacing `main` with the branch you came from; Git refuses to delete the branch you are on:

```sh
git switch main
git branch -D practice/ch06-judging
```

**Expected result:** five recorded predictions, five observed outcomes, and a list of what you would read first next time; no change in your fork and nothing on GitHub. The score describes your judgment on five changes to one function. It is not evidence about agents in general, and it does not rank the authors of the fixes. **Return to the book:** continue with *Designing teams around the review constraint*.

## Worksheets

Two worksheets go with the later sections of the chapter. They are documents about your own team and organization; nothing in them runs in a fork.

- [`team-profile.md`](team-profile.md), for the section *Designing teams around the review constraint*: eight questions that help a team choose the closest of the seven profiles of DORA's 2025 report, and the first thing to settle before agents add volume.
- [`growth-plan.md`](growth-plan.md), for the section *Rebuilding career ladders and the junior on-ramp*: the four steps of the apprenticeship path with an exit condition for each, and a one-page rubric to set against your current career ladder.

Copy a worksheet into your own repository or document system before you fill it in, and keep names and assessments of real people out of a public fork.
