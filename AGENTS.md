# AGENTS.md

Guide for AI coding agents (Claude Code, Codex, etc.) working on **Craft By Zen** (craftbyzen.com), Jeremy Wong's personal site. Built with Astro, Svelte 5, MDX, and Tailwind CSS v4. Deployed to Cloudflare Workers (static assets, `wrangler.jsonc`) by Workers Builds on push to `main`; response headers live in `public/_headers`.

## Commands

```sh
npm run dev        # dev server at localhost:4321
npm run build      # production build to ./dist (run before opening a PR)
npm run preview    # serve ./dist locally
npm run create:writing -- "Post Title" [tags...]   # new blog post (creates draft: true)
npm run create:stream -- "Stream Title" [tags...]  # new stream entry
npm run create:now                                 # new "now" entry
npm run metadata:extract [url]                     # print cached LinkPreview metadata
```

There is no test suite. Verify changes with `npm run build`, and for UI changes check the page in a browser (light and dark mode, mobile width).

## Writing content

Content lives in `src/content/<collection>/`; schemas are in `src/content.config.ts`.

### Blog posts (`writing`)

File: `src/content/writing/YYYY-MM-DD-kebab-title.md` (or `.mdx` to use components). Served at `/blog/<filename-without-extension>/`.

```yaml
---
description: ""            # short summary; if empty, an excerpt of the body is used for meta tags
draft: false               # true hides it everywhere
pubDate: "2026-12-09T19:05:43.000Z"
tags: []                   # e.g. ["weeknote"]; tags get pages at /blog/tag/<tag>
title: "Post Title"
# optional:
# heroImage: https://...   # remote image URL
# heroImageAlt: "..."
# coverImage: ../../images/foo.webp   # local image (optimized by Astro)
# magazine: true           # drop cap + small-caps opening line
# bluesky: https://bsky.app/profile/…/post/…  # thread where the post was shared; shows a reply prompt
# updatedDate: "..."       # only set when the post is actually revised
---
```

### Stream (`stream`)

Short link posts. File: `src/content/stream/<ISO timestamp>.md(x)`, frontmatter `draft`, `pubDate`, `tags`, `title`. Shown on the home page and `/curation/stream`.

### Projects (`project`)

`src/content/project/YYYY-MM-DD-name.md(x)` with `title`, `description`, `pubDate`, `createdDate`, optional `updatedDate`, `coverImage` (local) or `image` (URL), `imageAlt`, `status: active | inactive` (default `active`), and `stack` (a list such as `["Astro", "Tailwind CSS"]`, shown as a "Built with" row on the project page).

### Markdown features

- `:::note` / `:::tip` / `:::caution` / `:::danger` blocks become `<Aside>` callouts (`integrations/astro-asides.ts`).
- Headings get anchor links; external links get an icon; images get `<figure>` captions from alt text (`plugins/`).
- In `.mdx`, import components explicitly, e.g. `import LinkPreview from "../../components/LinkPreview.astro";`. `LinkPreview` takes `url` plus optional `title`, `description`, `image`, `size` (`sm` | `md` | `lg`); pass these overrides for sites that block scraping (YouTube etc.).
- YouTube: use `<lite-youtube videoid="ID" videotitle="Title"></lite-youtube>` (works in `.md` and `.mdx`), not an `<iframe>`.

### Images

Put local images in `src/images/` as **WebP** and reference them with relative paths (`../../images/foo.webp`) so Astro optimizes them. Don't use `/images/...` paths; `public/images` doesn't exist.

## Code layout

- `src/pages/` routes; `src/layouts/` page shells (`BlogPost.astro`, `ProjectPage.astro`, …); `src/components/` Astro and Svelte components.
- `src/components/BaseHead.astro` handles meta and Open Graph tags (always absolute image URLs, description fallback).
- `src/components/ProseArticle.astro` wraps rendered Markdown (also adds code copy buttons and loads lite-youtube).
- `src/components/Webmentions.astro` shows likes/reposts/replies from webmention.io (Bluesky responses arrive via Bridgy backfeed), fetched in the browser.
- `src/components/RelativeDate.astro` shows "x days ago" in the browser with the absolute date on hover; use it for list dates.
- `astro.config.mjs`: the Markdown pipeline uses `unified()` from `@astrojs/markdown-remark` (remark/rehype plugins live there; MDX inherits them). `astro-auto-import` must stay listed before `mdx()`.

## Styling gotchas

- Article typography is custom CSS in `src/styles/global.css` (`.prose …`). It is **unlayered**, so it overrides Tailwind utility classes on elements inside `.prose`. To opt something out (e.g. a card link inside a post), add a more specific rule in `global.css` rather than relying on utilities like `no-underline`.
- Tailwind v4: `@apply` in component `<style>` blocks can't use theme utilities (e.g. `top-2`, `bg-slate-700`) without `@reference`; write plain CSS there instead.
- Dark mode follows `prefers-color-scheme` (`dark:` variants). Respect `prefers-reduced-motion` for animations.
- Body font is Brother 1816 (self-hosted in `public/fonts`, declared in `global.css`).

## Workflow

- Branch off an up-to-date `main` for each change; open a PR into `main`.
- Keep `docs/website-ideas.md` (the prioritized ideas backlog) in sync when shipping an item from it.
- Don't commit `dist/`, `.astro/`, or `.env` files.
