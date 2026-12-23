<!-- lang:start -->

[Español](README.md) · **English**

<!-- lang:end -->

# MyProfessionalTemplate

Professional template: Next.js + TypeScript with linting, formatting, tests, CI and Conventional Commits ready from the first commit. **Bilingual:** each project starts in Spanish or English, depending on the client and the market.

<!-- template:start -->

## Create a project from the template

1. On GitHub: **Use this template → Create a new repository**.
2. Clone the new repo and install: `npm install`.
3. Choose language and name:

   ```bash
   npm run init -- --lang es --name mi-proyecto                 # everything in Spanish, app in es and en
   npm run init -- --lang en --name my-project                  # everything in English, app in en and es
   npm run init -- --lang en --locales en --name my-project     # app only in English
   ```

   | Option      | What it does                                                                                                                      |
   | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
   | `--lang`    | Project language: README, guides, issue and PR templates, labels, board and commit descriptions. Also the app's default language. |
   | `--locales` | App languages (default `es,en`). The first one is `--lang`.                                                                       |
   | `--name`    | Package name and app title.                                                                                                       |

   The script keeps only the chosen language, deletes the `i18n/` folder and then deletes itself. Then: `npm run check`, the first commit (`chore: initialize the project`) and the [getting started](#getting-started) steps.

<!-- template:end -->

## What's included

| Area         | Tool                                                                                               | Command                             |
| ------------ | -------------------------------------------------------------------------------------------------- | ----------------------------------- |
| App          | Next.js 16 (App Router) + React 19 + strict TypeScript                                             | `npm run dev`                       |
| Languages    | `/en/...` and `/es/...` routes, locale detected from the browser, texts in `src/i18n/dictionaries` | —                                   |
| Lint         | ESLint 9 with the Next.js rules (Core Web Vitals and TypeScript)                                   | `npm run lint`                      |
| Formatting   | Prettier + `.editorconfig`                                                                         | `npm run format`                    |
| Types        | `tsc --noEmit` with Next's route types                                                             | `npm run typecheck`                 |
| Tests        | Vitest, with at least 80% coverage on `src/lib` and `src/i18n`                                     | `npm test`, `npm run test:coverage` |
| All at once  | The same checks CI runs                                                                            | `npm run check`                     |
| Commits      | Husky + commitlint (Conventional Commits) and lint-staged before every commit                      | automatic                           |
| CI           | GitHub Actions: quality on every PR and on `main`; PR title and commits validated                  | automatic                           |
| Dependencies | Monthly Dependabot (npm and Actions), minor updates grouped, majors by hand                        | automatic                           |
| Planning     | Issue templates (story, task, bug) and PR template, CODEOWNERS, labels and a kanban board          | `tools/github/`                     |
| Agents       | `AGENTS.md` with the rules for Claude Code, Codex, Copilot or Cursor                               | —                                   |

Requires Node 24 (see `.nvmrc`; works from 22.12), Python 3 and the [GitHub CLI](https://cli.github.com/) for the scripts in `tools/github/`.

## Getting started

The [usage guide](docs/GUIDE.en.md) explains each step in more detail.

1. `npm install`, then `npm run dev`.
2. Adjust the modules in `tools/github/labels.json` (`module:...` labels).
3. Set up the GitHub repo (labels, squash-only merges, delete branches on merge):
   ```bash
   python tools/github/configure_repo.py          # shows what would change
   python tools/github/configure_repo.py --apply
   ```
4. Create the kanban board (once: `gh auth refresh -s project`):
   ```bash
   python tools/github/board.py --apply
   ```
5. If it deploys to Vercel, import the repo and copy the variables from `.env.example` into the project settings.

> Protecting `main` (require a PR and green CI) is only available on public repos or with GitHub Pro. If it applies, turn it on in **Settings → Rules → Rulesets** and mark the CI checks as required.

## Structure

```
src/app/[lang]/   Pages, with the locale as the first URL segment
src/app/api/      API routes (includes GET /api/health for monitoring)
src/i18n/         App languages, locale detection and dictionaries
src/lib/          Reusable logic, with its *.test.ts tests next to it
src/proxy.ts      Redirects / to the browser's language
tools/github/     Repo and board setup scripts
docs/             Usage guide, decisions and ADRs
.github/          CI, Dependabot, issue and PR templates, CODEOWNERS
```

## How we work

Issue → short branch → Conventional Commits → PR with `Closes #n` → green CI → squash merge. Details, including which language goes where, are in [CONTRIBUTING.md](CONTRIBUTING.md).
