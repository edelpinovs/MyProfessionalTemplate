<!-- lang:start -->

[Español](GUIDE.md) · **English**

<!-- lang:end -->

# Usage guide

How to start a project from this template and how to work afterwards.

## Which stack it's for

Web projects with this stack:

- Next.js 16 (App Router) + React 19
- Strict TypeScript
- Node 24 (works from 22.12)
- Vitest, ESLint 9, Prettier
- GitHub + GitHub Actions (optional: Vercel)

For another stack (Swift/iOS, Python, .NET, Expo, etc.) don't use the template as is. These parts don't depend on the stack and can be copied by hand into another repo:

- `AGENTS.md` (rules for AI agents; adjust the commands)
- `.github/ISSUE_TEMPLATE/`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/CODEOWNERS`
- `commitlint.config.mjs` (Conventional Commits) and the CI `commits` job
- `tools/github/` (labels, board and repo settings)
- `docs/DECISIONS.md` and `docs/adr/`

## Requirements on your machine

- Node 24 (see `.nvmrc`)
- Python 3
- GitHub CLI (`gh`) signed in: `gh auth login`

<!-- template:start -->

## Create the project

### 1. Create the repo

On GitHub, in the template: **Use this template → Create a new repository**. Give it the project's name and choose public or private.

### 2. Clone and install

```bash
git clone https://github.com/<user>/<my-project>.git
cd <my-project>
npm install
```

### 3. Choose language and name

Depending on the client and their market:

```bash
npm run init -- --lang es --name mi-proyecto                 # everything in Spanish, app in es and en
npm run init -- --lang en --name my-project                  # everything in English, app in en and es
npm run init -- --lang en --locales en --name my-project     # app only in English
```

| Option      | What it does                                                                                                                          |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `--lang`    | Project language: README, this guide, issue and PR templates, labels, board and commit descriptions. Also the app's default language. |
| `--locales` | App languages (default `es,en`). The first one is `--lang`.                                                                           |
| `--name`    | Package name and app title.                                                                                                           |

The script keeps only the chosen language and deletes itself. Code (names and comments) is always in English.

### 4. Check and first commit

```bash
npm run check
git add -A
git commit -m "chore: initialize the project"
git push
```

<!-- template:end -->

## Set up the repo on GitHub

### Labels and merging

1. Adjust the project's modules in `tools/github/labels.json` (`module:...` labels).
2. Apply the settings (labels, squash-only merges, delete branches on merge):

   ```bash
   python tools/github/configure_repo.py          # shows what would change
   python tools/github/configure_repo.py --apply
   ```

Without this, Dependabot warns that the dependencies label is missing.

### Kanban board (once)

```bash
gh auth refresh -s project
python tools/github/board.py --apply
```

### Protect `main`

Free on public repos; private repos need GitHub Pro.

1. **Settings → Rules → New ruleset** (or the _Protect this branch_ prompt).
2. Name: `main`. Enforcement status: **Active**.
3. Target branches: **Include default branch**.
4. Tick **Restrict deletions**, **Block force pushes** and **Require a pull request before merging**.
5. Required approvals: **0** if you work alone; otherwise you can't merge your own PRs.
6. Tick **Require status checks to pass → Add checks** and add these two (their names are the same in Spanish and English projects):
   - `Formato, lint, tipos, pruebas y build`
   - `Conventional Commits`
7. Leave _Security & Quality_ and _signed commits_ unticked. **Create**.

Checks only show up in the list after CI has run at least once.

### Deployment (optional)

If it goes to Vercel: import the repo and copy the variables from `.env.example` into the project settings.

## How to work afterwards

Issue → short branch (`feat/<n>-<topic>`, `fix/<n>-<topic>`) → Conventional Commits → PR with `Closes #<n>` → green CI → squash merge. Details are in [CONTRIBUTING.md](../CONTRIBUTING.md).

- Before opening a PR: `npm run check`.
- Visible app texts: in `src/i18n/dictionaries/*.json`, with the same key in every language.
- Decisions: a new row in `docs/DECISIONS.md`.
- AI agents follow `AGENTS.md` (never push to `main` or merge PRs).

## Dependabot

- Opens PRs once a month (npm and Actions); minor updates are grouped and majors are done by hand.
- If one of its PRs fails because of something you already fixed on `main`, comment `@dependabot rebase` on the PR.
- If `main` hasn't changed, the rebase does nothing: merge the fix first.

## Useful commands

| Command                 | What it does                   |
| ----------------------- | ------------------------------ |
| `npm run dev`           | App locally                    |
| `npm run check`         | The same checks CI runs        |
| `npm run lint`          | ESLint                         |
| `npm run format`        | Prettier                       |
| `npm run typecheck`     | Types                          |
| `npm test`              | Tests                          |
| `npm run test:coverage` | Tests with coverage (min. 80%) |
