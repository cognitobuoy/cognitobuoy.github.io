# cognitobuoy.github.io

A personal knowledge space documenting my journey through software engineering,
systems programming, computer science, and technology. Built with
[Hugo](https://gohugo.io) and a small custom theme, `buoy`, in `themes/buoy`.

## Local development

Requires Hugo **v0.158+** (CI uses the version pinned in `.github/workflows/hugo.yml`).

```sh
hugo server          # http://localhost:1313, live reload
hugo --gc --minify   # production build into ./public
```

## Writing a post

```sh
hugo new content writing/my-post-title.md
```

Posts live in `content/writing/`. Set `draft: true` to keep a post out of production
(preview drafts with `hugo server -D`).

## Layout

| Path | Purpose |
| --- | --- |
| `hugo.toml` | Site config: title, menu, social links (`[params]`) |
| `content/_index.md` | Homepage intro |
| `content/about.md` | About page |
| `content/writing/` | Blog posts |
| `themes/buoy/` | Theme: templates in `layouts/`, CSS/JS in `assets/`, fonts in `static/fonts/` |

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages via
`.github/workflows/hugo.yml`. Pull requests are built but not deployed.

One-time setup: in the repo's **Settings â†’ Pages**, set **Source** to **GitHub Actions**.

## Theme

Light mode is a clean paper look; dark mode (follows the OS setting) is a Matrix-style green-on-black
with a digital-rain background (`assets/js/matrix.js`, disabled for reduced-motion users).

Fonts (self-hosted, SIL Open Font License): [IBM Plex Sans](https://github.com/IBM/plex) for body text,
[Space Grotesk](https://github.com/floriankarsten/space-grotesk) for headings, and
[JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) for code and UI labels.
