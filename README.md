# pw-week6 (learner)

Week 6: take the "pile" and split it into clean files. Behaviour stays the same.

## Setup

```bash
node -v                  # 20.12 or higher
npm install
cp .env.example .env     # then edit .env (token goes here, never in code)
npm run check:setup      # must pass
```

## What to do

1. Read `tests/lab04-pile.spec.ts`. It works. Do not edit it. Run `npm run test:pile`.
2. **Lab 4** fill `src/constants`, `src/schemas`, `src/helpers`. Check: `npm run test:lab4`
3. **Lab 5** fill `src/types/api.types.ts` and `src/plugins/httpClient.ts`. Check: `npm run test:lab5`
4. **Lab 6** fill `src/api/tasks/TasksService.ts`. Check: `npm run test:lab6`, then `npm run report` and find your `@step` names
5. **Homework** `tests/homework.spec.ts`: your own tests, rewritten with `TasksService`

A test that fails with `TODO Lab N: ...` is telling you what to write next. Read it before asking.

## Commands

| Command | What it runs |
|---|---|
| `npm run test:pile` | the pile (must stay green) |
| `npm run test:lab4` / `test:lab5` / `test:lab6` | the check for each lab |
| `npm run test:homework` | your homework tests |
| `npm run mock` | practice server on http://localhost:4010/ (token `mock-token`) |
| `npm run typecheck` | TypeScript check |

Practice server: in `.env` set `BASE_URL=http://localhost:4010/` and `GOREST_TOKEN=mock-token`.

## Rules
No token in code or in a commit. No ternary (`? :`), use `if` / `else`. Unique test data, clean up what you create. Read `GIT-CHEATSHEET.md` before your PR.
# pw-week6
