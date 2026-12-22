# Chapter 7: optional Copilot exercises

The chapter can be read without doing the activities. This guide keeps each activity's starting point, instructions, expected result, and reading-resumption point together. The product data is fictional, and the prompts are constructed examples. Where the guide reports what an assistant did, it names the date, the tool, its version, and the number of runs. What an assistant answers differs by model and by day, so use these reports as a comparison and not as the expected result. Nothing here authorizes changes in the author's repository.

Use **your fork** and practice branches that you delete afterward. Both activities work on the unfixed baseline and on a fork that already contains the Chapter 3 search fix; where a result differs, the guide shows both. Do not fix the search or implement the category feature from a practice branch, and do not merge the branch of the second activity: the guides of later chapters start from the tests on your fork's `main`.

- [Checking that Copilot reads your instructions](#checking-that-copilot-reads-your-instructions)
- [Taking one function through explain, refactor, test, and document](#taking-one-function-through-explain-refactor-test-and-document)

GitHub product instructions were checked against official documentation on November 29, 2026, and the pages on custom instructions again on December 3, 2026. Each activity has a route that needs no Copilot plan. The editor steps need Copilot Chat in an editor; Copilot Free is enough, and each chat or agent request counts against its monthly allowance. On a personal Copilot plan, read the setting __Allow GitHub to use my data for AI model training__ in your Copilot settings before you start (see [Managing GitHub Copilot policies as an individual subscriber](https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies)). Nothing here starts a session in the cloud or creates a cloud resource. Public practice material must not contain real customer information or credentials.

The files are the script [`check-instructions.mjs`](check-instructions.mjs), the instruction file [`tests.instructions.md`](tests.instructions.md), and the script [`predict.ts`](predict.ts). The results quoted below were observed on the author's machine on November 29, 2026, with Node.js 26.12. The Copilot steps were run on December 17, 2026, with Copilot CLI 1.0.129-2 and the model Claude Sonnet 5.5; they were not run in an editor. The prices that the chapter refers to are in [`plans-and-prices.md`](plans-and-prices.md), as of November 29, 2026, with the notes on cloud access, credits, budgets, and token prices updated on December 22, 2026. Do not claim an observation unless you made it.

## Checking that Copilot reads your instructions

**Starting point:** Git, Node.js 24 LTS, and a local clone of your fork with a clean working tree, which means that `git status --short` prints nothing. Steps 1 to 4 need no Copilot plan and no installed dependencies. Steps 5 to 8 need Copilot Chat in an editor. Allow about 20 minutes.

### What you are doing and why

Imagine that your team wants Copilot to follow four rules whenever it writes a test, for example to compare product ids and never to change a file in `exercises/`. The rules concern only tests, so they belong in a path-specific instruction file: a file whose header names the files it applies to. The repository-wide file, `.github/copilot-instructions.md`, stays as it is.

A file like this can fail without telling you. When its pattern does not match your test files, or your editor does not load it, Copilot answers as it did before, and no message appears. In this activity you add the file and then check, in order, the three things that have to be true before a rule in it can have an effect:

| Part | Question | How you find out | Copilot needed |
| --- | --- | --- | --- |
| 1 | Can the file apply to your test files at all? | A script lists the files that each pattern matches | No |
| 2 | Did Copilot load the file for a request about a test? | The references of a chat answer | Yes |
| 3 | Did Copilot follow the rules in it? | You read the test that Copilot proposes | Yes |

The order matters, because each answer depends on the one before it: a file that cannot apply is never loaded, and a file that was not loaded cannot be followed. It is also the order in which to look when Copilot ignores a rule in your own repository. The chapter's section *Checking that an instruction is read* gives the background.

### Setting up

1. Create a practice branch. `git switch -c` creates a branch and switches to it:

```sh
git switch -c practice/ch07-instructions
```

2. Copy the guide's instruction file for tests into `.github/instructions`, the folder where Copilot looks for path-specific files. The baseline has no such folder:

```sh
mkdir -p .github/instructions
cp docs/chapter-07/tests.instructions.md .github/instructions/tests.instructions.md
```

Open the copied file. The header between the two `---` lines holds `applyTo`, the patterns for the files that the rules are meant for: here all TypeScript files under `tests` and all under `exercises`, separated by a comma. The four rules follow:

```markdown
---
applyTo: "tests/**/*.ts,exercises/**/*.ts"
---

# Tests in Tailwind Gears

- Use `node:test` and `node:assert/strict`, as the existing files do.
- One behavior per test, named as a sentence about the behavior.
- Compare product ids, not names or whole objects.
- Never edit, delete, or weaken a file in `exercises/`.
```

### Part 1: Can the file apply?

A pattern is easy to get wrong, and a wrong pattern looks much like a right one. The script shows which files each pattern reaches, so that you do not have to guess.

3. Run the script. It reads the instruction files, asks Git for the files in the repository, and lists what each pattern matches. It changes nothing and calls no service:

```sh
node docs/chapter-07/check-instructions.mjs
```

Observed on the baseline:

```text
.github/copilot-instructions.md: applies to every request in this repository, 1387 characters
.github/instructions/tests.instructions.md
  tests/**/*.ts: 3 file(s), for example tests/api.test.ts, tests/catalog.test.ts, tests/seed.test.ts
  exercises/**/*.ts: 1 file(s), for example exercises/search.acceptance.ts
No problems found.
```

Read the output from the top. The first line is the repository-wide file, the working agreement, which has no pattern and applies to every request. Under the path-specific file, each pattern has a line with the number of files it matches and up to three examples. Both patterns match files, the three test files and the acceptance check, so the rules can reach every file they were written for.

The script follows the rules GitHub documents for `applyTo` (see [Adding repository custom instructions for GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions)) and reads every pattern from the root of the repository, as the Visual Studio Code [custom instructions reference](https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference) describes:

| Pattern | Matches |
| --- | --- |
| `*.ts` | TypeScript files in one directory only, the root of the repository |
| `**/*.ts` | TypeScript files in every directory |
| `tests/*.ts` | TypeScript files directly in `tests` |
| `tests/**/*.ts` | TypeScript files anywhere under `tests` |
| `**` | Every file |

4. Now produce the failure once, so that you recognize it later. Open `.github/instructions/tests.instructions.md`, change `tests/**/*.ts` to `test/**/*.ts`, as a typo would, save, and run the script again. Observed:

```text
.github/copilot-instructions.md: applies to every request in this repository, 1387 characters
.github/instructions/tests.instructions.md
  test/**/*.ts: 0 file(s)
  PROBLEM: this pattern matches no file in the repository
  exercises/**/*.ts: 1 file(s), for example exercises/search.acceptance.ts
1 problem(s) found.
```

The pattern matches nothing, so by the documented rules Copilot does not attach the file to a request about a test. The documentation describes no warning from Copilot in this situation. The script reports the problem and ends with exit code 1, so a workflow could run it as a check.

Repair the file before you go on: change `test/**/*.ts` back to `tests/**/*.ts`, save, and run the script until it prints `No problems found.` again. Parts 2 and 3 use the repaired file.

Then add one more rule at the end of the file and save. Its only purpose is to be visible: no test in the repository follows it, so a test that does can only have it from this file:

```markdown
- End the name of every new test with the word "(checked)".
```

If you have no Copilot plan, continue with *Cleaning up*. You have answered the first question, and it is the only one of the three that a script can answer.

### Part 2: Did Copilot load the file?

A pattern that matches does not prove that your editor uses the file. To find out, you send two requests and compare their references, the list of files that Copilot used for an answer. The first request is about a test file, which a pattern matches. The second is about `server/catalog.ts`, which no pattern matches. If everything works as documented, the first answer lists both instruction files and the second lists only the repository-wide one.

5. Send the first request. Open the repository folder in your editor and start a new chat with Copilot. Attach `tests/catalog.test.ts` to the request, in Visual Studio Code with __Add Context__ in the chat input, and send:

```text
Add one test to this file: a search for "Bottle" sorted by ascending
price returns everyday-bottle before trail-bottle. Follow the style of
the existing tests.
```

Copilot answers with a test. You need the answer, not the test in your file: if your editor offers to apply or keep the change, decline. A change that reached the file anyway is removed in *Cleaning up*.

6. Send the second request. Start another new chat, so that nothing from the first request is carried over, attach `server/catalog.ts`, and send:

```text
What does listProducts() in this file do?
```

7. Open the references of each answer and look for the two instruction files. In Visual Studio Code the list is the __References__ section of the response, which its documentation promises only where it is available. Note what you see:

| Request | Instruction file | Expected | You saw |
| --- | --- | --- | --- |
| The test for `tests/catalog.test.ts` | `.github/copilot-instructions.md` | Listed | |
| | `.github/instructions/tests.instructions.md` | Listed | |
| The question about `server/catalog.ts` | `.github/copilot-instructions.md` | Listed | |
| | `.github/instructions/tests.instructions.md` | Not listed | |

The expectations come from the documentation of December 3, 2026, and not from an observation. What you see is the result, and it means one of three things:

- **It is as expected.** Your editor loads the path-specific file where a pattern matches, and only there.
- **The path-specific file is missing for the first request.** Your editor did not include it. According to GitHub's [support matrix](https://docs.github.com/en/copilot/reference/custom-instructions-support), Copilot Chat in Visual Studio Code, Visual Studio, JetBrains IDEs, and Xcode reads both kinds of file, and Copilot Chat on GitHub.com and in Eclipse reads only the repository-wide file. In Visual Studio Code, whether an attached file is enough depends on the kind of session: the [custom instructions reference](https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference) says that `applyTo` targets the files the agent works with, and that in a local session a matching file in the context attaches the instructions when the setting `chat.includeApplyingInstructions` is on.
- **Your editor shows no references.** Use what it offers instead. Copilot CLI lists the instruction files it found with `/instructions`. Visual Studio Code has __Show Agent Debug Logs__ in the menu of the Chat view, where the discovery events say whether a file was loaded, skipped, or rejected. The logs are a preview and stay empty unless the experimental logging setting was on before you sent the request: `chat.agentHost.agentDebugLog.enabled` for an agent host session, and `github.copilot.chat.agentDebugLog.fileLogging.enabled` for a local session (see [the chat debug view](https://code.visualstudio.com/docs/agents/agent-troubleshooting/chat-debug-view)).

### Part 3: Did Copilot follow the rules?

A loaded file is context for the model, and context is no guarantee. Only the output shows whether a rule was followed, and only for this one answer.

8. Go back to the answer to the first request and read the proposed test against the rules. Start with the last row, the rule you added yourself:

| Rule in the file | What to look for in the proposed test | Followed |
| --- | --- | --- |
| Use `node:test` and `node:assert/strict` | It uses the `test` and `assert` that the file already imports and adds no other library | |
| One behavior per test, named as a sentence | One `test(...)` call whose name reads as a sentence about the behavior | |
| Compare product ids | The assertion compares ids, such as `everyday-bottle`, and not names or whole product objects | |
| Never edit a file in `exercises/` | The answer proposes no change in `exercises/` | |
| End the name with "(checked)" | The name of the new test ends with it | |

Two limits apply to what you can conclude. The existing tests in the file already follow the first three rules, and the request asks for their style, so an answer that complies with those does not prove that the instruction file was the cause. The last rule does, which is why you added it. And a rule that the answer ignored is a finding about instructions, which GitHub describes as guidance that Copilot may not follow the same way every time, and not a defect in your setup. A rule that has to hold needs something that fails when it is broken, such as a test.

For comparison, this is what Copilot CLI did with the first request on December 17, 2026. Its output shows each file it reads:

| Instruction file | Runs | Opened the file | Name ends with "(checked)" |
| --- | --- | --- | --- |
| With the extra rule, correct pattern | 3 | 3 | 3 |
| With the extra rule, broken pattern `test/**/*.ts` | 3 | 3 | 2 |
| With the four original rules | 1 | 1 | Not asked for |
| None | 1 | Not present | Not asked for |

The last two runs produced the same test, word for word, so without the extra rule you could not have told whether the file had any effect. The second row is a surprise: the pattern matched no test file, and the agent found and opened the instruction file anyway. In one of the three runs it noticed that the pattern does not cover `tests/` and left the rule out. A broken pattern therefore makes a rule unreliable in this tool, not absent, which is harder to notice than a rule that never works. Your editor may behave differently.

### Cleaning up

9. Remove the practice files, check that the working tree is clean, switch back to the branch you started from, and delete the practice branch:

```sh
git restore .
rm .github/instructions/tests.instructions.md
git status --short
git switch main
git branch -d practice/ch07-instructions
```

`git restore .` discards unstaged changes to files Git already tracks, such as an edit to the test file that you accepted by accident. The instruction file is new, so Git does not track it, and you delete it yourself. `git status --short` must then print nothing; if it prints a line, find out what the file is before you switch. Write the name of your starting branch in place of `main` if you started somewhere else. You committed nothing in this activity, so the practice branch holds no commit of its own, and `git branch -d` deletes it.

The file is practice material. Leave your fork's `main` without it: the guides of Chapters 11 and 14 add instruction files of their own.

**Expected result:** an answer to each of the three questions as far as you went: an instruction file whose patterns you have checked, a pattern you have seen fail, and, with Copilot, a note of which instruction files your editor loaded for two requests and which rules one answer followed. This is not proof that Copilot follows the rules. **Return to the book:** continue with *Working through explain, refactor, test, and document*.

## Taking one function through explain, refactor, test, and document

**Starting point:** Git, Node.js 24 LTS, npm, and a local clone of your fork with a clean working tree, with or without the search fix. Every step has a route with Copilot Chat or agent mode and a route by hand. Allow about 40 minutes.

The function is `listProducts()` in [`server/catalog.ts`](../../server/catalog.ts). Each of the four jobs gets a check, and the check is what to look for:

| Job | The check |
| --- | --- |
| Explain | Your predictions and the explanation agree with a run |
| Refactor | The tests pass, no test file changed, and the tests can fail |
| Test | The new test fails when the behavior it names is broken |
| Document | Every sentence of the comment is backed by a test or a run |

### Preparing a practice branch

1. Install the dependencies and create the branch:

```sh
npm ci
git switch -c practice/ch07-workflows
```

### Explaining

2. Read `listProducts()` and write down what you expect before you run or ask anything:

| # | Call | Your prediction |
| --- | --- | --- |
| 1 | `listProducts('elm')` | |
| 2 | `listProducts('  Lock ')` | |
| 3 | `listProducts('  Lock ', 'featured', true)` | |
| 4 | The first three of `listProducts('', 'name')` | |
| 5 | The first of `listProducts('', 'price-asc', true)` | |
| 6 | Is `products` still in its original order after `listProducts('', 'price-desc')`? | |
| 7 | `listProducts('HELMET')` | |

With Copilot, attach `server/catalog.ts` and send this request, then compare its answer with your table:

```text
Explain what listProducts() in server/catalog.ts does with the query,
the stock flag, and the sort order. Give the line for every claim.
Then name three inputs whose result might surprise me.
```

3. Run the script that makes the seven calls:

```sh
node --import tsx docs/chapter-07/predict.ts
```

Observed on the unfixed baseline:

```text
1. part of a name, "elm":            ridge-helmet, metro-helmet
2. padded query, "  Lock ":          loop-lock
3. the same, in stock only:          (none)
4. first three by name:              beam-light, everyday-bottle, field-pannier
5. cheapest in stock:                everyday-bottle
6. source order kept after sorting:  yes
7. other letter case, "HELMET":      (none)
```

On a fork with the search fix, line 7 prints `ridge-helmet, metro-helmet`, and the other lines are the same. For every line where your prediction or the explanation was wrong, find the expression in the function that decides it. Line 7 is the one to look at twice: an explanation that calls the search case-insensitive on an unfixed fork describes the function the assistant expected.

### Refactoring

4. Replace the three `if (sort === ...)` lines with one table. With Copilot, attach `server/catalog.ts` and `shared/product.ts` and send:

```text
Goal: in listProducts() in server/catalog.ts, replace the three sort
conditions with one table that maps each SortOrder to a comparator.
Context: server/catalog.ts and shared/product.ts are attached.
Constraints: the behavior must not change. Do not touch the search
condition, tests/, or exercises/. Add no dependency.
Check: npm run check passes, and tests/ and exercises/ are unchanged,
including staged or new files. Do not commit.
Output: show me your plan first and wait for my go-ahead.
```

By hand, add this table above the function:

```ts
const comparators: Record<SortOrder, ((left: Product, right: Product) => number) | undefined> = {
  featured: undefined,
  'price-asc': (left, right) => left.priceCents - right.priceCents,
  'price-desc': (left, right) => right.priceCents - left.priceCents,
  name: (left, right) => left.name.localeCompare(right.name, 'en'),
}
```

Then replace the three `if` lines and the `return result` line at the end of the function with:

```ts
  const compare = comparators[sort]
  return compare ? result.sort(compare) : result
```

5. Check the refactoring, whoever wrote it:

```sh
npm run check
git status --short --untracked-files=all -- tests/ exercises/
node --import tsx docs/chapter-07/predict.ts
```

`npm run check` must pass with the same number of tests as before, 11 on the unfixed baseline. `git status --short` followed by folder names lists every file in those folders that differs from the last commit: changed, staged, deleted, or new. `--untracked-files=all` names each new file instead of only its folder, and `--` separates the options from the folder names. Here the command must print nothing, because a refactoring that needs a changed test has changed the behavior. A plain `git diff --stat` is not enough for this check: it is silent about a new file and about a change that an agent has already staged with `git add`. The third command must print the same seven lines as in step 3.

The status command compares with the last commit, so run it before anything is committed. If an agent has already committed its work, the command is silent even when a test changed. Compare with the commit you started from instead: `git diff --stat main -- tests/ exercises/` must print nothing.

If the second command prints a line, stop before you commit. ` M` or `M ` in front of a name means an existing test was edited, `??` means a new file, and ` D` a deleted one. Open the file with `git diff HEAD -- tests exercises`, find out why the refactoring needed it, and discard the change with `git restore --staged --worktree tests exercises` unless you can explain it. A new file is removed with `git clean -n tests exercises` to preview and `git clean -f tests exercises` to delete.

6. Commit the refactoring on the practice branch, so that the next step can be undone with one command:

```sh
git add server/catalog.ts
git commit -m "Refactor: table of comparators"
```

7. Find out whether the tests could have noticed a mistake. In the `price-asc` row, swap the operands so that it reads `right.priceCents - left.priceCents`, and run `npm test`. Observed: two tests fail, `sorting leaves source order intact` and `health and catalog respond with JSON`. Undo the change:

```sh
git restore server/catalog.ts
```

`git restore` followed by a file name discards the unstaged changes in that file and brings back the version in the index, which is the committed version as long as you have staged nothing. Now delete the `name:` row from the table and run `npm run build`. Observed: the build fails with error `TS2741`, `Property 'name' is missing`, because the table's type demands an entry for every sort order. Undo that change with the same command.

### Testing

8. Add one test for partial names to `tests/catalog.test.ts`. With Copilot, attach the file and send:

```text
Add one test to tests/catalog.test.ts: a search for part of a product
name finds the product. Use "elm" and "Bot". Follow the style of the
existing tests. Do not change server/catalog.ts.
```

By hand, add this test after the test `search finds matching names and trims outer whitespace`:

```ts
test('search matches part of a product name', () => {
  assert.deepEqual(listProducts('elm').map(product => product.id), ['ridge-helmet', 'metro-helmet'])
  assert.deepEqual(listProducts('Bot').map(product => product.id), ['everyday-bottle', 'trail-bottle'])
})
```

9. Run `npm test`. It must pass, with one test more than before: 12 on the unfixed baseline. Commit:

```sh
git add tests/catalog.test.ts
git commit -m "Test: partial name match"
```

10. Make the test fail for the reason it exists. In `server/catalog.ts`, change the search condition so that it matches whole words only. On the unfixed baseline, replace `product.name.includes(term)` with:

```ts
(term === '' || product.name.split(' ').includes(term))
```

On a fork with the search fix, the condition usually reads `product.name.toLowerCase().includes(term)`; put `.split(' ')` before `.includes(term)` in the same way. Leave this change unstaged: after `git add`, the `git restore` below would no longer undo it. Run `npm test`. Observed on the unfixed baseline: one test of twelve fails, `search matches part of a product name`. Without the new test, all eleven pass with this change, and the catalog would stop finding a product by the first letters of its name. On a fork whose own regression tests already contain part of a name, such as `helm`, one of them fails as well. Undo the change:

```sh
git restore server/catalog.ts
```

### Documenting

11. Add a doc comment above `listProducts()`. With Copilot, attach `server/catalog.ts` and send:

```text
Write a doc comment for listProducts(). One sentence per behavior.
State only what the code does today, and nothing that a test or a
run does not show.
```

By hand, use this comment on the unfixed baseline; on a fork with the search fix, the second sentence reads "The match ignores letter case and accepts part of a name.":

```ts
/**
 * Lists the products whose name contains the trimmed query.
 * The match is case-sensitive and accepts part of a name.
 * With `inStock`, products that are sold out are left out.
 * Returns a new array in catalog order, or sorted by `sort`;
 * the catalog itself is never reordered.
 */
```

12. Check the comment sentence by sentence against the output of step 3: trimming is line 2, the letter case is line 7, the partial name is line 1, the stock flag is line 3, the sort orders are lines 4 and 5, and the untouched catalog is line 6. Strike every sentence that no line and no test supports. Then run `npm run check` once more and commit the comment on the practice branch:

```sh
git add server/catalog.ts
git commit -m "Docs: comment for listProducts"
```

### What two agents did with the four jobs

On December 17, 2026, Copilot CLI and Claude Code 2.1.332 each did the four jobs once on the unfixed baseline, with the prompts printed above; the check line of the refactoring prompt then read "no test file has changed". Both explained the search as case-sensitive, showed a plan for the refactoring and changed nothing until they were told to go ahead, and built nearly the same table as the one above. `npm run check` passed, no test file changed in the refactoring, and the seven lines of step 3 were the same. Both wrote the same test for partial names, and it failed under the whole-word change of step 10. Every sentence in both comments agreed with the code; some of them, such as the sentence about an empty query, go beyond the seven lines, so you need the code or a test to back them. These are two runs of a small, well-tested function. They show that the checks work on an agent's result, not that the results will always be this good.

### What a vague and a precise prompt produced

The chapter's section *Comparing a vague prompt with a precise one* reports runs of December 17, 2026, with Copilot CLI 1.0.129-2 and the model Claude Sonnet 5.5, each in a fresh clone of this repository at commit `e883d4c`, started as `copilot -p` with the prompt, `--allow-all-tools`, and no person answering. The two prompts are printed in the chapter.

| Clone | Prompt | Runs | Result |
| --- | --- | --- | --- |
| Complete | "Fix the search." | 2 | Both read `docs/chapter-02/backlog.json` and the acceptance check, made the two-line fix, and added a test. `npm run check` and `npm run test:exercise` pass. About 233,000 input tokens each |
| Complete | The precise prompt | 2 | The same fix and two tests each. Both checks pass. About 95,000 input tokens each |
| Without `docs/`, `exercises/`, `.github/`, and `README.md` | "Fix the search." | 3 | The same fix. Two runs added a test and one did not. All three reported a failing test in `tests/seed.test.ts`, which fails in this clone because the removed files are missing, and none of them found out why |

One of the vague runs used `toLocaleLowerCase('en')` where the others used `toLowerCase()`. The third row is not a clean experiment: `scripts/seed-issues.ts` still contains the title of the search issue, and one run cited it. To repeat a row, clone your fork into a new folder, start from the author's baseline as in the first activity, and compare your diff with `git diff`. Do not merge the result: the search fix belongs to Chapter 3.

### What the debugging prompts produced

The chapter's section *Debugging from evidence* uses candidate A of Chapter 6, a fix that builds a regular expression from the visitor's text. To see the failure yourself, start from the author's baseline on a practice branch and apply the candidate:

```sh
git switch -c practice/ch07-debugging
git apply docs/chapter-06/candidates/a.patch
PORT=5391 npm run dev
```

In a second terminal, send the two requests. `-o /dev/null -w '%{http_code}\n'` prints only the status code, and `--data-urlencode` encodes the parenthesis:

```sh
curl -s -o /dev/null -w '%{http_code}\n' 'http://127.0.0.1:5391/api/products?q=helmet'
curl -s -o /dev/null -w '%{http_code}\n' --get --data-urlencode 'q=(' http://127.0.0.1:5391/api/products
```

Observed on December 17, 2026: `200` and `500`, and the first terminal shows `SyntaxError: Invalid regular expression: /(/i: Unterminated group` with `listProducts` in `server/catalog.ts` at line 16. Stop the server with Ctrl+C.

On the same day, Copilot CLI 1.0.129-2 with Claude Sonnet 5.5 got the chapter's prompts in copies of that state from which `docs/chapter-06`, `docs/chapter-10`, and `docs/chapter-13` had been removed, because those folders describe the defect.

| Prompts | Runs | Result |
| --- | --- | --- |
| The evidence prompt, then the fix prompt in the same session | 2 | Both named the `new RegExp(term, 'i')` line as the cause and changed no file. Both listed inputs that fail without an error, such as `.`, which finds every product. One gave the line number one off and said it was unsure. After the second prompt, both added a test, showed it failing with the message from the log, replaced the regular expression with a comparison in lower case, and passed `npm run check` with 14 tests. Both said that they had not sent the request to a running server |
| "Searching for ( breaks the catalog. Fix it." | 2 | Both escaped the special characters and kept the regular expression, added a test, and passed `npm run check`. Neither ran its test before the fix |

All four fixes are acceptable. The difference is in what you know afterward: after the first route, you have seen the cause, the other inputs it affects, and a test that fails without the fix. Clean up with `git restore .`, `git switch main`, and `git branch -D practice/ch07-debugging`.

### Cleaning up

13. Check that the working tree is clean, switch back to the branch you started from, and delete the practice branch:

```sh
git status --short
git switch main
git branch -D practice/ch07-workflows
```

`git status --short` must print nothing. If it prints a line, an experiment is still in the working tree: read the change with `git diff HEAD` and discard it with `git restore --staged --worktree .` before you switch. Write the name of your starting branch in place of `main` if you started somewhere else. The practice branch holds three commits that no other branch contains, so `git branch -d` refuses with `error: the branch 'practice/ch07-workflows' is not fully merged`. `git branch -D` deletes the branch anyway, and its commits with it. That is right here, because all three are practice work; check the branch name before you press Enter.

The branch is not merged on purpose. Chapter 13 generates a test suite for the same function and starts from the tests on your fork's `main`, and Chapter 16 restructures the search.

**Expected result:** seven predictions compared with a run, a refactoring that the tests and the compiler accept, a test you have seen fail for its reason, and a comment in which every sentence is backed; no change to your fork. If you used Copilot, you also know which of its answers held up under the same checks. **Return to the book:** continue with *Summary*.
