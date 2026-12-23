<!-- lang:start -->

**Español** · [English](GUIDE.en.md)

<!-- lang:end -->

# Guía de uso

Cómo arrancar un proyecto con esta plantilla y cómo se trabaja después.

## Para qué stack sirve

Para proyectos web con este stack:

- Next.js 16 (App Router) + React 19
- TypeScript estricto
- Node 24 (funciona desde 22.12)
- Vitest, ESLint 9, Prettier
- GitHub + GitHub Actions (opcional: Vercel)

Para otro stack (Swift/iOS, Python, .NET, Expo, etc.) no uses la plantilla tal cual. Estas partes no dependen del stack y se pueden copiar a mano a otro repo:

- `AGENTS.md` (reglas para agentes de IA; ajusta los comandos)
- `.github/ISSUE_TEMPLATE/`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/CODEOWNERS`
- `commitlint.config.mjs` (Conventional Commits) y el job `commits` de la CI
- `tools/github/` (etiquetas, tablero y configuración del repo)
- `docs/DECISIONS.md` y `docs/adr/`

## Requisitos en tu máquina

- Node 24 (ver `.nvmrc`)
- Python 3
- GitHub CLI (`gh`) con sesión iniciada: `gh auth login`

<!-- template:start -->

## Crear el proyecto

### 1. Crear el repo

En GitHub, en la plantilla: **Use this template → Create a new repository**. Ponle el nombre del proyecto y elige público o privado.

### 2. Clonar e instalar

```bash
git clone https://github.com/<usuario>/<mi-proyecto>.git
cd <mi-proyecto>
npm install
```

### 3. Elegir idioma y nombre

Según el cliente y su mercado:

```bash
npm run init -- --lang es --name mi-proyecto                 # todo en español, app en es y en
npm run init -- --lang en --name my-project                  # todo en inglés, app en en y es
npm run init -- --lang en --locales en --name my-project     # app solo en inglés
```

| Opción      | Qué hace                                                                                                                                                       |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--lang`    | Idioma del proyecto: README, esta guía, plantillas de issue y PR, etiquetas, tablero y descripción de los commits. También es el idioma por defecto de la app. |
| `--locales` | Idiomas de la app (por defecto `es,en`). El primero es `--lang`.                                                                                               |
| `--name`    | Nombre del paquete y título de la app.                                                                                                                         |

El script deja solo el idioma elegido y se borra a sí mismo. El código (nombres y comentarios) va siempre en inglés.

### 4. Verificar y primer commit

```bash
npm run check
git add -A
git commit -m "chore: inicia el proyecto"
git push
```

<!-- template:end -->

## Configurar el repo en GitHub

### Etiquetas y fusión

1. Ajusta los módulos del proyecto en `tools/github/labels.json` (etiquetas `módulo:...`).
2. Aplica la configuración (etiquetas, fusión solo con _squash_, borrar ramas al fusionar):

   ```bash
   python tools/github/configure_repo.py          # muestra qué cambiaría
   python tools/github/configure_repo.py --apply
   ```

Sin esto, Dependabot avisa que falta la etiqueta de dependencias.

### Tablero kanban (una vez)

```bash
gh auth refresh -s project
python tools/github/board.py --apply
```

### Proteger `main`

Gratis en repos públicos; en privados necesitas GitHub Pro.

1. **Settings → Rules → New ruleset** (o el aviso _Protect this branch_).
2. Nombre: `main`. Enforcement status: **Active**.
3. Target branches: **Include default branch**.
4. Marca **Restrict deletions**, **Block force pushes** y **Require a pull request before merging**.
5. Aprobaciones requeridas: **0** si trabajas solo; si no, no podrás fusionar tus propios PR.
6. Marca **Require status checks to pass → Add checks** y agrega estos dos (se llaman igual en proyectos en español y en inglés):
   - `Formato, lint, tipos, pruebas y build`
   - `Conventional Commits`
7. Deja sin marcar _Security & Quality_ y _signed commits_. **Create**.

Los checks solo aparecen en la lista después de que la CI corrió al menos una vez.

### Despliegue (opcional)

Si va a Vercel: importa el repo y copia las variables de `.env.example` en la configuración del proyecto.

## Cómo se trabaja después

Issue → rama corta (`feat/<n>-<tema>`, `fix/<n>-<tema>`) → Conventional Commits → PR con `Closes #<n>` → CI en verde → fusión con _squash_. El detalle está en [CONTRIBUTING.md](../CONTRIBUTING.md).

- Antes de abrir un PR: `npm run check`.
- Textos visibles de la app: en `src/i18n/dictionaries/*.json`, con la misma clave en cada idioma.
- Decisiones: una fila nueva en `docs/DECISIONS.md`.
- Los agentes de IA siguen `AGENTS.md` (nunca _push_ a `main` ni fusionar PR).

## Dependabot

- Abre PR una vez al mes (npm y Actions); las versiones menores van agrupadas y las mayores se hacen a mano.
- Si un PR suyo falla por algo que ya arreglaste en `main`, comenta `@dependabot rebase` en el PR.
- Si `main` no cambió, el _rebase_ no hace nada: primero fusiona el arreglo.

## Comandos útiles

| Comando                 | Qué hace                          |
| ----------------------- | --------------------------------- |
| `npm run dev`           | App en local                      |
| `npm run check`         | Lo mismo que corre la CI          |
| `npm run lint`          | ESLint                            |
| `npm run format`        | Prettier                          |
| `npm run typecheck`     | Tipos                             |
| `npm test`              | Pruebas                           |
| `npm run test:coverage` | Pruebas con cobertura (mín. 80 %) |
