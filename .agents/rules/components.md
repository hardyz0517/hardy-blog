---
paths:
  - 'src/**/*.{ts,tsx}'
  - 'src/**/*.css'
---

# Components and Design-System Rules

The site uses the published `@lailai0916/ui` package for shared controls, surfaces, page layout, and typography. Preserve its tokens and the site's established styles. Reuse an existing primitive before adding a new component.

## Shared UI

- `src/components/LaikitProvider` adapts the package to Docusaurus links, headings, locale, and translated labels. The theme root mounts it without an extra DOM wrapper.
- `src/css/custom.css` imports the package theme and styles before the local token adapter in `src/css/laikit.css`. Shared package tokens belong in the package; site-specific values belong in the local adapter.
- Use package controls such as `Button`, `IconButton`, `SearchField`, `Dialog`, `Card`, `PageHeader`, and `PageContent` where they fit the interaction.
- Use the package `Icon` for icons. Keep navigation, search, image preview, and code-block controls keyboard-accessible with visible focus styles.
- Do not recreate the package's shared control surfaces with one-off CSS.

## Site Components

- Keep the homepage's Bento Grid, avatar motion, and existing compact card layout. Card hover may adjust a small icon or link, but it must not lift the whole card.
- Blog and Docs reuse article actions, metadata, and the responsive table of contents under `src/components/Article` and `src/theme/BlogShared`. Docs place actions next to breadcrumbs. Blog details center the article column and place actions next to post metadata. Keep Blog list cards and article reading surfaces separate.
- `src/components/PagefindSearch` owns the local-index search dialog and full search page. Preserve composition handling for Chinese input, the `Ctrl/Cmd+K` shortcut, result excerpts, and base-URL-aware result links.
- `src/components/ImageZoom` is mounted by the theme root. Markdown images and images marked `data-zoomable` use the accessible preview dialog. Keep keyboard opening, Escape dismissal, focus restoration, and reduced-motion support.
- `src/components/GiscusComments` is optional. `src/data/giscus.ts` remains empty and disabled until the site owner supplies the repository and Discussions identifiers.

## Author-Facing MDX Widgets

- `<Problem id="..." />` renders a matching MDX partial from `docs/contest/_problems/<id>/`. Keep the problem statement in `index.mdx` and any code files beside it. These files are partials, not routes.
- `src/remark/remarkProblem.ts` adds the Problem component import only to MDX that uses it. Preserve this automatic import and test it with `node .github/scripts/check-problem-imports.mjs`.
- The Problem widget uses the shared `WindowPanel` for statement and code tabs. Do not build a second tab panel or import the entire problem catalog into every route.
- Other shared MDX components are registered in `src/theme/MDXComponents`. Keep examples authored as normal Markdown when a component does not add a real interaction.

## CSS Modules

- Page-local React components belong in that page's `_components/` directory when they are reused or substantial. The leading underscore prevents Docusaurus from creating a route.
- Keep component styles in a colocated `styles.module.css`. Put shared site tokens and genuine cross-page rules in `src/css/`.
- Use CSS Modules for component layout and state. Keep selectors scoped and avoid styling Docusaurus internals globally unless the change is an intentional site-wide theme override.
- Order rules as base layout, child layout, responsive layout, then states. Keep related responsive changes beside the component's existing breakpoint rules.
- Use grid, flexbox, `clamp()`, and container queries before adding JavaScript layout calculations. Respect the site's breakpoints and test narrow content widths.
- Long titles and labels must have a deliberate wrapping or truncation rule. They must not displace adjacent controls or overflow their card.
- Reuse Docusaurus and design-system variables for color, spacing, border, and shadow. Avoid new raw values when an existing token expresses the same role.

## Motion and Accessibility

- Keep motion brief and tied to a state change or an explicit interaction. Respect `prefers-reduced-motion`.
- Do not use full-card hover lifts, decorative gradients, or large translucent surfaces.
- Interactive elements need native semantics, an accessible name, keyboard access, and a visible focus state. Give meaningful images useful alt text; decorative images use an empty alt attribute.
- Check both light and dark color modes after a UI change. Preserve the user's explicit theme and accent settings.

## Theme Overrides

- Use `npm run swizzle` to inspect Docusaurus components before adding a theme override. Preserve the original component behavior and narrow the override to the site-specific change.
- Keep dynamic locale paths, query strings, and fragments intact when adapting Docusaurus navigation.
- Pagefind indexes the built `main` content. Mark search controls and other non-content surfaces with `data-pagefind-ignore`.
