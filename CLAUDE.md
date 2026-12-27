# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static portfolio site for Nguyen Tam Thanh, a Senior Software Engineer, deployed by GitHub Pages from `master`. Plain HTML, CSS and vanilla ES modules: no build step, no runtime dependencies, no third-party requests.

## Commands

- Serve locally: `python -m http.server 8000` (content is loaded with `fetch`, so `file://` does not work)
- Validate content and asset paths: `node scripts/validate.mjs`

## Architecture

- `data/*.json` holds all page content. Do not hardcode content in renderers.
- `js/main.js` loads the data and renders `js/sections/*` in the order of its `SECTIONS` list. A renderer returns `null` to omit its section; the menu (`data/navigation.json`) then skips it.
- `js/lib/dom.js` builds elements with text nodes only; keep it that way (no `innerHTML`).
- `css/base.css` holds design tokens (light, and dark via `:root[data-theme="dark"]`), `components.css` shared UI, `sections.css` section styles.
- `index.html` holds the shell and SEO metadata, which repeats a few profile facts.

## Conventions

- Mobile-first; breakpoints at 46rem, 56rem, 60rem and 64rem.
- Keep touch targets at least 44px, visible focus, and `prefers-reduced-motion` support.
- Never invent credentials, projects or statistics. See `README.md` for data schemas.
