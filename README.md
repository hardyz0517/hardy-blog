<div align="center">
  <h1>Hardy's Blog</h1>
  <p><strong>English</strong> · <a href="README.zh-Hans.md">简体中文</a></p>
  <p>
    <a href="https://github.com/hardyz0517/hardy-blog/actions/workflows/deploy.yml"><img alt="GitHub Pages deployment" src="https://img.shields.io/github/actions/workflow/status/hardyz0517/hardy-blog/deploy.yml?branch=main&style=flat-square" /></a>
    <img alt="Last commit" src="https://img.shields.io/github/last-commit/hardyz0517/hardy-blog?style=flat-square" />
    <img alt="Top language" src="https://img.shields.io/github/languages/top/hardyz0517/hardy-blog?style=flat-square" />
    <img alt="Repository size" src="https://img.shields.io/github/repo-size/hardyz0517/hardy-blog?style=flat-square" />
    <img alt="Code style: Prettier" src="https://img.shields.io/badge/code_style-prettier-ff69b4?style=flat-square" />
    <img alt="MIT License" src="https://img.shields.io/github/license/hardyz0517/hardy-blog?style=flat-square" />
  </p>
</div>

## Website Introduction

Hardy's Blog is a Simplified-Chinese-first personal site for OI solutions, algorithm notes, project documentation, travel, and everyday writing. The published site is [Hardy's Blog on GitHub Pages](https://hardyz0517.github.io/hardy-blog/).

This project continues [lailai0916's Docusaurus site](https://github.com/lailai0916/lailai0916.github.io), with its MIT license and source history preserved.

## Website Features

📝 **File-Based Publishing** — Blog posts, knowledge notes, and Moments are written as Markdown or MDX files.

🔎 **Local Search** — Pagefind builds a static search index for blog posts and documentation, with no search service account.

📚 **Knowledge Library** — Contest records, algorithm notes, and project documents use Docusaurus Docs.

🖼️ **Local Images** — Blog, Moments, and gallery assets live under `static/img/` and publish with the site.

🌗 **Theme Settings** — The site retains its dark mode and appearance preferences.

💬 **Optional Comments** — Giscus support is present and disabled until a Discussions repository is configured.

📦 **GitHub Pages** — GitHub Actions builds both locales with Node.js 24 and deploys the static output on pushes to `main`.

🎨 **Reusable Interface** — The site retains the original Docusaurus layout and uses the published [@lailai0916/ui](https://github.com/lailai0916/ui) component library.

## Getting Started

```bash
git clone https://github.com/hardyz0517/hardy-blog.git
cd hardy-blog
npm ci
npm start
```

Use Node.js 24. The development server opens the Simplified Chinese site. Run `npm run start:en` for English or `npm run build` to build both locales and generate Pagefind indexes. Serve the production build with `npm run serve` to test search locally.

Run `npm run new:post`, `npm run new:note`, or `npm run new:moment` to create a file interactively. You can also create Markdown files by hand. Push to `main` to publish via GitHub Actions. [The maintenance guide](CONTRIBUTING.md) covers writing, images, profile updates, custom domains, and selective upstream updates.

## Project Structure

```bash
hardy-blog/
├── .github/                        # Build and deployment automation
│   ├── scripts/                    # Build and content checks
│   └── workflows/                  # GitHub Pages deployment
├── blog/                           # Long-form posts
├── docs/                           # Contest, note, and project documents
├── moments/                        # One Markdown file per update
├── scripts/                        # Authoring commands and profile sync
├── src/                            # Docusaurus pages, components, and themes
├── static/                         # Local images and static files
├── templates/                      # Writing templates
├── docusaurus.config.ts            # Site and locale configuration
├── package-lock.json               # Reproducible npm dependencies
├── package.json                    # Scripts and dependencies
└── sidebars.ts                     # Docs navigation
```

Edit `src/data/profile.ts` to update the site identity, then run `npm run sync:profile` to regenerate the Docusaurus author tables.

See the [dependency audit](DEPENDENCY-AUDIT.md) for applied fixes and remaining compatibility constraints.

## License

This project's code is licensed under [MIT License](LICENSE), and this website's content is licensed under [CC BY 4.0](LICENSE-docs).
