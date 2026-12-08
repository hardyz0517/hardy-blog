---
paths:
  - 'blog/**/*.mdx'
  - 'docs/**/*.mdx'
  - 'i18n/**/docusaurus-plugin-content-blog/**/*.mdx'
  - 'i18n/**/docusaurus-plugin-content-docs/**/*.mdx'
---

# Site authoring rules

This site stores posts and notes as Markdown or MDX. Keep content in Simplified Chinese by default. English overrides, when present, live under i18n/en/.

## Front matter

- Blog posts use title, description, date, authors, and tags. Use authors: author and tags defined in blog/tags.yml. The optional summary appears on the post page.
- Use an unquoted ISO timestamp with an explicit timezone for Blog dates, such as `date: 2026-12-07T12:00:00+08:00`. The Blog plugin expects a YAML timestamp when the date includes an offset.
- Doc pages use a title and short description. Add a summary when it helps a reader decide whether to open a substantial note.
- Files under docs/contest/\_problems/ are Problem partials. They do not create routes or need front matter.

## Content and links

- Use `npm run new:post` or copy `templates/blog-post.mdx` for a new post. Put the MDX truncate marker after the opening paragraph to control the listing excerpt.
- Use `npm run new:note` or create a file under `docs/contest/`, `docs/note/`, or `docs/project/`. Add directories when content needs grouping.
- Use dollar delimiters for inline and display math. Use cpp for C++ code fences. Keep heading levels in order and start body sections at H2.
- Use site routes such as /blog/welcome and /docs/note for internal links. Docusaurus applies the project base URL.
- Put images under static/img/, normally in blog/, moments/, site/, or gallery/. Reference them with paths such as /img/blog/diagram.png and give meaningful images useful alt text.
- Keep library attribution when explaining retained components. Keep personal stories, contacts, and social links limited to information the site owner has provided.

## Problem partials

- A Problem component with ID Example resolves to docs/contest/\_problems/Example/index.mdx.
- Keep the title and optional source link in the partial's exported problem object. Put statement content in that file and optional code files beside it.
- Run node .github/scripts/check-problem-imports.mjs after changing the widget or remark integration.
