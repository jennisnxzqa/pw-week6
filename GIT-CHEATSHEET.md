# Git cheat sheet (week 6)

Order of one change: **branch -> edit -> check -> add -> commit -> push -> pull request -> fix comments**

| Step | Command | What it does |
|---|---|---|
| 1 | `git switch main` then `git pull` | Start from the latest main |
| 2 | `git switch -c week6/<nickname>` | Make your own branch (your own copy of the notebook) |
| 3 | edit files, run `npm test` | Do the work and check it |
| 4 | `git status` | Which files changed? Is `.env` listed? (it must NOT be) |
| 5 | `git diff` | What exactly changed? Read every line |
| 6 | `git add src tests/homework.spec.ts` | Choose the files for the save point. Prefer file names, not `git add .` |
| 7 | `git commit -m "refactor(tasks): split constants, schemas and helpers"` | Make the save point, with a good message |
| 8 | `git push -u origin week6/<nickname>` | Upload your branch (first time) |
| 9 | open the link Git prints, or the Pull Request page | Open the Pull Request |
| 10 | edit, `git add`, `git commit`, `git push` | Fix review comments. The same PR updates by itself |

## Commit message: `type(scope): short description`

| type | use for |
|---|---|
| `test` | new or changed tests |
| `fix` | a broken test or locator |
| `feat` | new helper, schema, fixture |
| `refactor` | same behaviour, cleaner code |
| `docs` | README, comments |
| `chore` | config, dependencies |

Good: `refactor(tasks): move task calls into TasksService`
Bad: `fix stuff`, `update`, `final final`

## Never
- `git add .env` or any file with a token. If it ever happens: revoke the token first, then tell the trainer.
- `git push --force` (it can erase other people's work).
- Work on `main` directly. Always make a branch.

## Stuck?
- Pushed to the wrong branch, or a command error you do not understand: stop, do not try random commands. Send the error text (no token) to the trainer.

## Answer a review comment (start of week 6, 15 minutes)

Order: **read -> fix -> check -> commit -> push -> reply**

1. Read every comment on your week 5 PR. Say it in your own words: what is the reviewer asking for?
2. `git switch week5/<nickname>` (the same branch as the PR).
3. Fix it. Run `npm test`, then `git status` and `git diff`.
4. `git add <files>` and `git commit -m "fix(tasks): <what you changed>"`.
5. `git push`. The same PR updates by itself. Do not open a second PR for the same work.
6. Reply under each comment: what you changed, or why you did not.

The week 6 refactor goes in a **new** branch and a **new** PR: `git switch main`, `git pull`, `git switch -c week6/<nickname>`.
