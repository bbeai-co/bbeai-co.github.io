# Big Brain Elephant AI

A lightweight Eleventy site with Markdown, Nunjucks templates, plain CSS, and an optional theme script. No external fonts or browser framework.

## Development

Use Node.js 24 (`.nvmrc`). Run `npm ci`, then `npm run dev` and open the local URL printed by Eleventy. `npm run build` writes `_site/`. `npm test` builds and checks links, anchors, metadata, theme behavior, and palette contrast.

## Where to edit

- `config/design.js`: light/dark colors, font stacks, sizes, widths, spacing, line heights, radius, and default theme.
- `src/_data/site.js`: company name, description, contact, canonical origin, and navigation.
- `src/_includes/layouts/`: base, general page, and project templates.
- `src/index.njk`: homepage.
- `src/projects/`: project index and case studies.
- `src/resources/`: resource index and guides.
- `src/about.md` and `src/contact.njk`: company and contact pages.
- `src/assets/`: CSS, theme script, favicon, and future media.
- `templates/`: unpublished Markdown starters.

The first case study describes this website as internal infrastructure. It makes no client, research, or measured performance claims. Review the introductory copy and add real portfolio entries as they become ready.

## Add content

Copy `templates/project.md` into `src/projects/project-slug.md`. Fill in the metadata and seven sections, preserving section IDs for the sidebar. Set `draft: false` to publish. Draft pages are excluded from output. Production builds clear previous output so unpublished or deleted pages do not linger. Restart with a clean build if you unpublish a page while the development server is running. Lower `order` numbers appear first; the homepage displays the first three projects.

Copy `templates/resource.md` into `src/resources/` to add a resource. Use descriptive links and identify reuse terms. Place optimized images in `src/assets/`, link using `/assets/...`, and provide alt text and dimensions.

## Tune the design

Edit `config/design.js` and rebuild. Restart the development server after changing JavaScript configuration if necessary.

- `themes.light` / `themes.dark`: background, surface, text, muted text, accent, border. Use six-digit hex colors for the contrast checker.
- `fonts`: body, heading, and monospace CSS font stacks. Custom fonts need licensed local files and `@font-face` rules in `src/assets/site.css`.
- `sizes`: CSS values for body, small text, lead, and headings.
- `layout`: content and reading widths, gutters, section spacing, line heights, and corner radius.
- `defaultTheme`: `system`, `light`, or `dark`.

Eleventy generates `/assets/design-tokens.css`. Visitors can select System, Light, or Dark; preferences persist when local storage is available. System mode follows OS changes. Without JavaScript, CSS follows the configured default and OS preference, and all content and navigation remain accessible. No animations are used.

Run `npm test` after color changes. Automated contrast checks cover primary text pairs, not a full accessibility audit. Also review keyboard navigation, zoom, mobile layouts, and both themes in a browser.

## GitHub Pages

`.github/workflows/pages.yml` validates pull requests and deploys pushes to `main`. Select **GitHub Actions** in repository **Settings → Pages → Build and deployment**. The deployment job uses the `github-pages` environment. Configure any desired environment protections in GitHub.

This is an organization site: links use root paths and the canonical origin is `https://bbeai-co.github.io`. Hosting under a repository subpath would require a path-prefix strategy first.

For a custom domain, configure it in GitHub Pages and update `site.url` (without a trailing slash) in `src/_data/site.js`. The generated files can also be served by another static host. GitHub resource links assume branch `main` and become available after pushing the source.
