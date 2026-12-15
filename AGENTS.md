# Repository Instructions

Runtime-neutral guidance for coding agents. This file is the always-loaded project map; path-specific detail lives in `.agents/rules/*.md`. Before editing a path, read every matching rule.

## Personal Style

Use the external `lailai-skill` for cross-project wording, Markdown, engineering code, and design guidance. Its canonical source is [lailai-skill](https://github.com/lailai0916/lailai-skill); the documented user installation is `~/.agents/skills/lailai-skill/`. Read its `SKILL.md`, then the relevant profile and reference files. Do not vendor it into this repository.

Repository rules below own Docusaurus behavior, content structure, localization, and component integration. They take precedence within those areas.

## Project

Hardy's Blog is a static personal website for OI solutions, algorithm writing, knowledge notes, projects, travel, and everyday posts. It uses Docusaurus 3, React 18, TypeScript, and npm. The repository is `hardyz0517/hardy-blog`; Node.js 24 is used for builds.

Simplified Chinese is the default locale at `/`. English is available at `/en/`. GitHub Pages serves the project at [hardyzheng.com](https://hardyzheng.com/). The site has no application server or database.

Production builds generate RSS, Atom, and JSON Feed files through Docusaurus. The Pagefind plugin indexes each locale's built static HTML in its `postBuild` lifecycle. The GitHub Actions workflow builds each locale in an isolated job, checks performance budgets, combines the artifacts, validates the final site, and deploys it with the official GitHub Pages Actions.

The root `postinstall` script applies a guarded React 18.3.1 UTF-8 streaming fix. Keep its version and context guards when updating React so server-rendered Chinese text and heading anchors remain intact.

## Commands

```bash
npm ci                       # Install the locked dependencies
npm start                    # Start the Simplified Chinese site
npm run start:en             # Start the English site
npm run new:post             # Create a blog post interactively
npm run new:note             # Create a knowledge note interactively
npm run new:moment           # Create a dated Moment interactively
npm run build                # Build both locales and generate Pagefind indexes
npm run serve                # Serve a production build locally
npm run clear                # Clear the Docusaurus cache
npm run i18n                 # Regenerate Simplified Chinese translation files
npm run format:check         # Check formatting strictly without changing files
npm run format               # Format supported files across the repository
npm run lint                 # Run ESLint over src/
npm run typecheck            # Run TypeScript without emitting files
npm run check                # Regenerate i18n, check formatting, lint, and typecheck
npm run check:ci             # Run check and verify that Chinese translations match HEAD
node .github/scripts/check-problem-imports.mjs  # Verify automatic Problem imports
```

`npm run format` writes formatting changes throughout the repository. Use `npm run format:check` for strict formatting validation. During `npm run check` and deployment, Markdown and MDX formatting differences produce warnings. The deployment checks files changed across the full push. It checks the latest commit on manual runs or when the previous push SHA is unavailable.

There is no general test runner. `npm run check:ci` is the local and CI quality gate. Locale builds in CI use `npm run build -- --locale <locale> --out-dir build`; Simplified Chinese writes to `build/` and English to `build/en/`. Run locale builds sequentially in one local workspace.

## Directory Map

| Path                             | Purpose                                                                                      |
| -------------------------------- | -------------------------------------------------------------------------------------------- |
| `blog/`                          | Docusaurus posts and the controlled tags in `tags.yml`                                       |
| `docs/contest/`                  | Contest records, problem organization, and the reusable `Problem` example                    |
| `docs/note/`                     | Algorithm notes                                                                              |
| `docs/project/`                  | Personal project documentation                                                               |
| `moments/`                       | One Markdown file per update; `_template.md` is excluded                                     |
| `scripts/`                       | Interactive content creation                                                                 |
| `src/data/profile.ts`            | Shared identity, bio, social links, site copy, and author metadata                           |
| `src/data/home.ts`               | Homepage typing topics, interest tags, information rows, and navigation cards                |
| `src/data/giscus.ts`             | Disabled-by-default Giscus configuration                                                     |
| `src/data/moments.tsx`           | Build-time loader for Markdown Moment files, not a content array                             |
| `src/components/PagefindSearch/` | Search dialog and search page backed by local Pagefind indexes                               |
| `src/components/GiscusComments/` | Optional comments widget                                                                     |
| `src/components/ImageZoom/`      | Keyboard-accessible image preview, mounted by the theme root                                 |
| `src/pages/`                     | Homepage and custom pages such as About, Moments, Search, Privacy, and Settings              |
| `src/pages/about/_content*.mdx`  | About bodies by language, with personal data supplied by `src/data/profile.ts`               |
| `src/theme/`                     | Docusaurus theme overrides and shared Blog / Docs chrome                                     |
| `src/plugins/`                   | Build-time Blog catalog, privacy metadata, Mermaid and Problem chunks, and Pagefind indexing |
| `static/img/site/`               | Site identity images                                                                         |
| `static/img/blog/`               | Blog images                                                                                  |
| `static/img/moments/`            | Moment images                                                                                |
| `static/img/gallery/`            | Locally managed gallery images for future use                                                |
| `.github/workflows/deploy.yml`   | GitHub Pages build, validation, and deploy workflow                                          |
| `.github/scripts/`               | Build validation, performance budgets, and Problem import check                              |
| `templates/`                     | Reusable post template                                                                       |

## Authoring Rules

- **Blog:** Run `npm run new:post` or copy `templates/blog-post.mdx` into a topic directory under `blog/`. Add each tag to `blog/tags.yml` before using it.
- **Docs:** Run `npm run new:note` or create a Markdown file under `docs/contest/`, `docs/note/`, or `docs/project/`. `sidebars.ts` generates the sidebars from the content tree.
- **Moments:** Run `npm run new:moment` or use `YYYY-MM-DD.md` or `YYYY-MM-DD-HH-mm-ss.md`. Both forms accept a numeric `-N` suffix for multiple updates with the same filename stem. The required `date` accepts a calendar date or a timestamp with an explicit timezone. Optional front matter supports `title`, `location`, `images`, and `links`. The loader sorts newest first with the filename as a tiebreaker.
- **Images:** Store images under `static/img/`. Blog and Docs Markdown use paths such as `/img/blog/example.png`. Moment image entries must use `/img/moments/` paths. The Docusaurus base URL is applied at build time.
- **Problem:** Keep the `Problem` widget, its remark plugin, the `docs/contest/_problems/<id>/` partial catalog, and `problemChunks` splitting in sync. Problem partials are rendered through the widget and do not create routes.
- **Localization:** Interface strings use `translate()` and Chinese `code.json` entries. Owner-editable profile and homepage copy keep translations in their configuration fields. The About body uses localized MDX files. Run `npm run i18n` when changing interface strings.
- **Personal profile:** Update `src/data/profile.ts`. `src/presets/profileAuthors.ts` generates the localized author table in `.docusaurus/` before Blog initializes. Posts still use `authors: author`.
- **Comments:** Giscus stays disabled until Hardy supplies a Discussions repository and category configuration. Never retain another repository's identifiers.
- **Images and links:** Use local static images by default. Internal links use absolute Docusaurus routes such as `/blog` and `/docs/note`; Docusaurus applies the configured project base URL.

## Path-Scoped Rules

Read the rules whose glob matches a file before editing it. Do not duplicate their details here.

| Rule                                                               | Scope                                | Covers                                                                     |
| ------------------------------------------------------------------ | ------------------------------------ | -------------------------------------------------------------------------- |
| [`.agents/rules/components.md`](.agents/rules/components.md)       | `src/**` TypeScript and CSS          | Shared UI package, theme integration, CSS Modules, motion, and MDX widgets |
| [`.agents/rules/i18n.md`](.agents/rules/i18n.md)                   | `src/**`, `i18n/**`                  | Translation workflow, key shapes, generated order, and stale-key cleanup   |
| [`.agents/rules/comments.md`](.agents/rules/comments.md)           | `src/**`, root `*.ts`                | Code-comment style                                                         |
| [`.agents/rules/datetime.md`](.agents/rules/datetime.md)           | `src/**`, `docusaurus.config.ts`     | Calendar dates, timestamps, timezones, and display boundaries              |
| [`.agents/rules/writing-style.md`](.agents/rules/writing-style.md) | `blog/**`, `docs/**`, translated MDX | Front matter, writing layout, images, links, and MDX components            |
| [`.agents/rules/solution-sync.md`](.agents/rules/solution-sync.md) | `blog/solutions/**`                  | Site conventions for OI solution posts                                     |

## Architecture Notes

- `docusaurus.config.ts` owns the custom domain, `/` base URL, locale paths, feed generation, math, Mermaid, and the shared Markdown pipeline. Keep the `safeGit` fallback so builds still work outside a Git checkout.
- `src/plugins/blogCatalog` exports locale-specific Blog metadata. `src/plugins/problemChunks` keeps the contest catalog out of routes that do not render `Problem`.
- `src/components/LaikitProvider` adapts the published `@lailai0916/ui` design system to Docusaurus routing, translations, and headings. Reuse its primitives and retain source attribution.
- The swizzled Blog and Docs chrome share post metadata, tables of contents, pagination, and image zoom. Use Docusaurus swizzling commands when adding a new theme override.
- The navbar links directly to `/docs/note`, `/blog`, `/blog/moments`, and `/about`. The Blog list header links to `/blog/archive`.
- Blog detail pages center the article column, with the desktop table of contents beside it. Breadcrumbs belong to Docs pages.
- Theme and accent preferences use browser storage only. There is no Umami, uptime monitor, Friends feed collector, server API, or cloud image host.
- RSS, Atom, JSON Feed, sitemap and canonical URLs use the custom HTTPS origin and their locale paths. `static/robots.txt` lists both sitemaps. Keep the expected domain and paths in build validation in sync with the site configuration.
- The public Git history includes the original project history. Preserve legal notices and attribution; do not rewrite history to remove earlier content.

## Repository Conventions

- Daily writing lives in `blog/`, `docs/`, `moments/`, and `static/img/`. UI and build work lives in `src/`, `scripts/`, `.github/`, and the root Docusaurus configuration.
- Follow [CONTRIBUTING.md](CONTRIBUTING.md) for previews, publishing to `main`, custom-domain configuration, and selective upstream updates.
- Keep Markdown, UI strings, and examples in Simplified Chinese by default; provide English UI where the locale data supports it.
- Preserve the original Bento homepage, Blog / Docs visual system, animation components, theme settings, math, code highlighting, Mermaid, and Problem components unless a task explicitly changes them.
- Keep the Git history and MIT license. Use small, focused commits with Conventional Commit subjects.
- The default branch is `main`. Follow an explicit task-specific branch instruction when one is given.
- Update this map and the matching path rule whenever a durable command, directory, content, or component convention changes.
- Do not use broad formatting or cleanup commands that rewrite unrelated repository content.
