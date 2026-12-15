# Tailwind Gears for coding agents

Tailwind Gears is a small teaching catalog for cycling gear: an Express API in `server/`, a Vite front end in `src/`, and shared types in `shared/`. Product data is synthetic. Keep the architecture simple.

## Commands

- Install: `npm ci`
- Unit and API tests: `npm test`
- Everything a change must pass: `npm run check` (tests, type check, and build)
- Browser tests after a UI change: `npx playwright install chromium`, then `npm run test:e2e`
- `npm run test:exercise` fails on purpose until the search issue is fixed. A failure there is not your task.

## Where things are

- Search, sorting, and the product list: `server/catalog.ts`
- Query validation and the HTTP routes: `server/app.ts`
- The product type and sort orders: `shared/product.ts`
- Tests: `tests/`, in the style of `tests/catalog.test.ts`
- The acceptance check of the search exercise: `exercises/`
- The team's working agreement: `.github/copilot-instructions.md`

## Rules that a test does not enforce

- Prices are integer cents. Never use floating-point amounts.
- Validate every API query parameter and answer an invalid one with status 400.
- Do not edit, delete, or weaken any file in `exercises/`.
- Add no dependency, database, account, or external service unless the issue asks for it.
- The case-sensitive search is intentional until an issue asks to fix it. Category filtering is a separate feature.

## Done means

- `npm run check` passes, and every existing test is unchanged.
- New behavior has a test in `tests/`.
- The pull request says what you ran, what passed, and what you could not verify.
