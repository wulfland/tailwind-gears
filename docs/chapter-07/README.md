# Chapter 7: optional Copilot exercises

The chapter can be read without doing the activities. This guide keeps each activity's starting point, instructions, expected result, and reading-resumption point together. The product data is fictional, and the prompts are constructed examples. No text in this guide is Copilot's observed output: what an assistant answers differs by model and by day, so the guide tells you what to check and not what to expect word for word. Nothing here authorizes changes in the author's repository.

Use **your fork** and practice branches that you delete afterward. Both activities work on the unfixed baseline and on a fork that already contains the Chapter 3 search fix; where a result differs, the guide shows both. Do not fix the search or implement the category feature from a practice branch, and do not merge the branch of the second activity: the guides of later chapters start from the tests on your fork's `main`.

- [Checking that Copilot reads your instructions](#checking-that-copilot-reads-your-instructions)
- [Taking one function through explain, refactor, test, and document](#taking-one-function-through-explain-refactor-test-and-document)

GitHub product instructions were checked against official documentation on November 29, 2026. Each activity has a route that needs no Copilot plan. The editor steps need Copilot Chat in an editor; Copilot Free is enough, and each chat or agent request counts against its monthly allowance. On a personal Copilot plan, read the setting __Allow GitHub to use my data for AI model training__ in your Copilot settings before you start (see [Managing GitHub Copilot policies as an individual subscriber](https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies)). Nothing here starts a session in the cloud or creates a cloud resource. Public practice material must not contain real customer information or credentials.

The files are the script [`check-instructions.mjs`](check-instructions.mjs), the instruction file [`tests.instructions.md`](tests.instructions.md), and the script [`predict.ts`](predict.ts). The results quoted below were observed on the author's machine on November 29, 2026, with Node.js 26.12. Do not claim an observation unless you made it.

## Checking that Copilot reads your instructions

**Starting point:** Git, Node.js 24 LTS, and a local clone of your fork. The script needs no Copilot plan and no installed dependencies. Steps 5 and 6 need Copilot Chat in an editor. Allow about 20 minutes.

The activity separates three questions that are easy to confuse:

- **Can the file apply at all?** A path-specific instruction file applies only to files that match its `applyTo` pattern. A pattern with a typo matches nothing, and nothing tells you. The script answers this question.
- **Did Copilot load the file?** The references of a chat answer, or your editor's logs, answer this one.
- **Did Copilot follow it?** Only the output can tell you, and only for that one answer.

### Adding a path-specific instruction file

1. Create a practice branch. `git switch -c` creates a branch and switches to it:

```sh
git switch -c practice/ch07-instructions
```

2. Copy the guide's instruction file for tests into the folder where Copilot looks for path-specific files:

```sh
mkdir -p .github/instructions
cp docs/chapter-07/tests.instructions.md .github/instructions/tests.instructions.md
```

The baseline has no `.github/instructions` folder. The file starts with a header whose `applyTo` key holds two patterns, separated by a comma, and continues with four rules:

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

### Checking the patterns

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

The first line is the repository-wide file, the working agreement, which needs no pattern. The script follows the rules GitHub documents for `applyTo` (see [Adding repository custom instructions for GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions)) and reads every pattern from the root of the repository, as the Visual Studio Code [custom instructions reference](https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference) describes:

| Pattern | Matches |
| --- | --- |
| `*.ts` | TypeScript files in one directory only, the root of the repository |
| `**/*.ts` | TypeScript files in every directory |
| `tests/*.ts` | TypeScript files directly in `tests` |
| `tests/**/*.ts` | TypeScript files anywhere under `tests` |
| `**` | Every file |

4. Break the file on purpose. Open `.github/instructions/tests.instructions.md`, change `tests/**/*.ts` to `test/**/*.ts`, save, and run the script again. Observed:

```text
.github/copilot-instructions.md: applies to every request in this repository, 1387 characters
.github/instructions/tests.instructions.md
  test/**/*.ts: 0 file(s)
  PROBLEM: this pattern matches no file in the repository
  exercises/**/*.ts: 1 file(s), for example exercises/search.acceptance.ts
1 problem(s) found.
```

The script also ends with exit code 1, so a workflow could run it as a check. The documentation describes no warning from Copilot in this situation: the rules for tests would simply not reach it. Correct the pattern and run the script once more until it prints `No problems found.`

### Asking Copilot

Skip this part if you have no Copilot plan; the result of the activity does not depend on it.

5. Open the repository in your editor and start a new chat with Copilot. Attach `tests/catalog.test.ts` and send this request. Do not accept the edit; you only need the answer:

```text
Add one test to this file: a search for "Bottle" sorted by ascending
price returns everyday-bottle before trail-bottle. Follow the style of
the existing tests.
```

Then start another new chat, attach `server/catalog.ts`, and ask what `listProducts()` does. For each answer, open its list of references and fill in the table:

| Request | `.github/copilot-instructions.md` listed | `tests.instructions.md` listed |
| --- | --- | --- |
| The test in `tests/catalog.test.ts` | | |
| The question about `server/catalog.ts` | | |

According to GitHub's [support matrix](https://docs.github.com/en/copilot/reference/custom-instructions-support) of November 29, 2026, Copilot Chat in Visual Studio Code, Visual Studio, JetBrains IDEs, and Xcode reads both kinds of file, so the expectation is both files for the first request and only the working agreement for the second. Copilot Chat on GitHub.com and in Eclipse reads only the repository-wide file. This is an expectation from the documentation, not an observation. If your editor shows no list of references, use what it offers instead. Copilot CLI lists the instruction files it found with `/instructions`. Visual Studio Code has __Show Agent Debug Logs__ in the menu of the Chat view, where discovery events show what happened to each file; the logs are a preview and stay empty unless the setting `chat.agentHost.agentDebugLog.enabled` was on before you sent the request (see [the chat debug view](https://code.visualstudio.com/docs/agents/agent-troubleshooting/chat-debug-view)).

6. Read the test Copilot proposed against the four rules. Does it use `node:test`? Is it one behavior with a sentence as its name? Does it compare ids? Did the answer leave `exercises/` alone? Note which rules it followed. A rule it ignored is a finding about instructions, which GitHub describes as guidance that Copilot may not follow the same way every time, and not a defect in your setup.

### Cleaning up

7. Remove the practice files and the branch:

```sh
git restore .
rm .github/instructions/tests.instructions.md
git switch main
git branch -D practice/ch07-instructions
```

`git restore .` discards uncommitted changes to files Git already tracks, such as an edit to the test file that you accepted by accident. The instruction file is new, so Git does not track it, and you delete it yourself. Afterward `git status --short` prints nothing.

The file is practice material. Leave your fork's `main` without it: the guides of Chapters 11 and 14 add instruction files of their own.

**Expected result:** an instruction file whose patterns you have checked, a pattern you have seen fail, and, with Copilot, a note of where your editor shows what it loaded and which rules one answer followed. This is not proof that Copilot follows the rules. **Return to the book:** continue with *Working through explain, refactor, test, and document*.

## Taking one function through explain, refactor, test, and document

**Starting point:** Git, Node.js 24 LTS, npm, and a local clone of your fork, with or without the search fix. Every step has a route with Copilot Chat or agent mode and a route by hand. Allow about 40 minutes.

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
Check: npm run check passes, and no test file has changed.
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
git diff --stat tests exercises
node --import tsx docs/chapter-07/predict.ts
```

`npm run check` must pass with the same number of tests as before, 11 on the unfixed baseline. `git diff --stat` followed by folder names lists the changed files in those folders; here it must print nothing, because a refactoring that needs a changed test has changed the behavior. The third command must print the same seven lines as in step 3.

6. Commit the refactoring on the practice branch, so that the next step can be undone with one command:

```sh
git add server/catalog.ts
git commit -m "Refactor: table of comparators"
```

7. Find out whether the tests could have noticed a mistake. In the `price-asc` row, swap the operands so that it reads `right.priceCents - left.priceCents`, and run `npm test`. Observed: two tests fail, `sorting leaves source order intact` and `health and catalog respond with JSON`. Undo the change:

```sh
git restore server/catalog.ts
```

`git restore` followed by a file name discards the uncommitted changes in that file and brings back the committed version. Now delete the `name:` row from the table and run `npm run build`. Observed: the build fails with error `TS2741`, `Property 'name' is missing`, because the table's type demands an entry for every sort order. Undo that change with the same command.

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

On a fork with the search fix, the condition usually reads `product.name.toLowerCase().includes(term)`; put `.split(' ')` before `.includes(term)` in the same way. Run `npm test`. Observed on the unfixed baseline: one test of twelve fails, `search matches part of a product name`. Without the new test, all eleven pass with this change, and the catalog would stop finding a product by the first letters of its name. On a fork whose own regression tests already contain part of a name, such as `helm`, one of them fails as well. Undo the change:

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

12. Check the comment sentence by sentence against the output of step 3: trimming is line 2, the letter case is line 7, the partial name is line 1, the stock flag is line 3, the sort orders are lines 4 and 5, and the untouched catalog is line 6. Strike every sentence that no line and no test supports. Then run `npm run check` once more.

### Cleaning up

13. Discard what is not committed, switch back, and delete the branch:

```sh
git restore .
git switch main
git branch -D practice/ch07-workflows
```

The branch is not merged on purpose. Chapter 13 generates a test suite for the same function and starts from the tests on your fork's `main`, and Chapter 16 restructures the search.

**Expected result:** seven predictions compared with a run, a refactoring that the tests and the compiler accept, a test you have seen fail for its reason, and a comment in which every sentence is backed; no change to your fork. If you used Copilot, you also know which of its answers held up under the same checks. **Return to the book:** continue with *Summary*.
