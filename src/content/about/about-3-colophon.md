---
title: "🧑🏽‍💻 / Colophon"
order: 3
lastUpdated: "2026-12-09T08:00:00.000Z"
---

In printmaking, this is a brief statement at the end of a book or manuscript, typically used to describe the details of its production. For this website, it is how the site is made.

### Tech Stack

This website is built with [Astro](https://astro.build/) and written in Markdown and [MDX](https://mdxjs.com/). Interactive pieces, like the tools in [projects](/project), are [Svelte](https://svelte.dev/) components, and styling is [Tailwind CSS](https://tailwindcss.com/) plus a hand-written stylesheet for long-form text. A few small [remark and rehype](https://unifiedjs.com/) plugins add heading anchors, figure captions, external link icons and callouts.

The source is [on GitHub](https://github.com/jermspeaks/jermspeaks.github.io). Every push to `main` is built and hosted by [Cloudflare Workers](https://workers.cloudflare.com/), which serves the site as static assets. Search is built at deploy time with [Pagefind](https://pagefind.app/).

The code editors in the playground tools use [CodeMirror](https://codemirror.net/), with code highlighting from [Shiki](https://shiki.style/).

Analytics are captured in [Umami](https://umami.is/), which is an alternative to Google Analytics, is [open source](https://github.com/umami-software/umami), and [privacy-focused](https://umami.is/privacy).

The previous site was built using Jekyll, Sass, Bourbon, Neat, and Netlify. I wrote a short blog post about this [here](/blog/2023-05-02-website-rewrite/).

The [newsletter](/curation/newsletter) is powered by [Buttondown](https://buttondown.email/).

The domain is registered with [Hover](https://www.hover.com/), and its DNS is managed by [Cloudflare](https://www.cloudflare.com/).

### Costs

Running this site costs about $20 every two years, which is the domain renewal. Hosting on Cloudflare Workers, and the free tiers of Umami and Buttondown, cover the rest.

### Conversations

Some posts are shared on [Bluesky](https://bsky.app/profile/jermspeaks.bsky.social). Likes, reposts and replies there come back to the post through [Bridgy](https://brid.gy/) and [webmention.io](https://webmention.io/), and show up at the bottom of the article.

### Typography

Body text uses “Brother 1816”, a font by Ignacio Corbo and Fernando Díaz of [TipoType](https://tipotype.com/). Titles and headings are set in [Newsreader](https://fonts.google.com/specimen/Newsreader), a serif by Production Type, loaded through Astro's Fonts API. The previous font we used for decorating the newsletter was Festivo LC Basic Dots by [Ahmet Altun](https://www.fontspring.com/foundry/ahmet-altun).

I love using Futura when I have time to go to the letterpress shop at [San Francisco Center for the Book](https://sfcb.org/).

<!-- https://www.happyhues.co/palettes/11 -->

### Timestamps

All timestamps are in `America/Los_Angeles` timezone. This is because I am predominantly U.S. West coast-based, so PST/PDT is where all of my posts are central to. There are some exceptions when it comes to content I've written in other parts of the world. I've been flip-flopping, deciding whether or not showcasing the time things were posted are important, but for now, we will leave this as a footnote.

### Design system

This section documents the tokens and layout conventions used on the site. Long-form markdown is styled with the `.prose` classes in [`src/styles/global.css`](https://github.com/jermspeaks/jermspeaks.github.io/blob/main/src/styles/global.css) instead of the Tailwind Typography plugin.

**Type.** Body copy uses Brother 1816 and headings use Newsreader (see above). A modular scale is defined as CSS custom properties on `:root`:

| Token | Default (mobile) | Wide (≥800px) |
| ----- | ---------------- | ------------- |
| `--font-size-1` | 1rem | 1rem |
| `--font-size-2` | 1.2rem | 1.333rem |
| `--font-size-3` | 1.44rem | 1.777rem |
| `--font-size-4` | 1.728rem | 2.369rem |
| `--font-size-5` | 2.074rem | 3.157rem |
| `--font-size-6` | 2.488rem | 4.209rem |

The ratio is **1.2** by default and **1.33** from 800px up. Article headings inside `.prose` map to these steps where it makes sense; feed titles on the homepage use explicit Tailwind sizes so they stay larger than excerpts.

**Color.** Base palette variables (also in `:root`):

- `--color-page-bg` — page background (`#f9f4ef` light; dark mode uses `#1c1b1a`)
- `--color-content` — primary text on the older variable-based flow (`#444`)
- `--color-header` — `#222`
- `--color-link` — `#3273dc`
- `--color-code-bg` — `#f2f2f2`
- `--color-blockquote-border` / `--color-blockquote-content` — blockquote chrome

Many screens also use Tailwind’s slate/gray scales and **interaction** accents that are not yet variables: hover links often shift to purple (`text-purple-500` / `dark:text-purple-400`), visited links to amber/purple depending on context.

**Layout.** The main feed column is `max-w-xl` with `md:max-w-2xl`, centered (`mx-auto`), matching [`HomePagePosts.astro`](https://github.com/jermspeaks/jermspeaks.github.io/blob/main/src/components/HomePagePosts.astro).

**Source of truth.** Global font faces, page background, and the type scale live in `global.css`. Shared UI colors and radii extend the Tailwind theme in `tailwind.config.js`, which `global.css` loads with `@config`. Light and dark mode follow the system setting (`prefers-color-scheme`). The colophon is the human-readable contract for those files; if they drift, update this section.
