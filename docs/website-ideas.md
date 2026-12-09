# Website Ideas

Parked ideas for craftbyzen.com, roughly prioritized. Move items up or down as interest changes; delete them when shipped.

**Priority key:** P1 = quick win (an evening or less) · P2 = worthwhile feature (a weekend-ish) · P3 = larger project or needs more thinking.

## P1 — Quick wins

- **Copy-to-clipboard button on code blocks.**
- **Placeholder hero image.** Use `src/images/placeholder-hero.png` (already in the repo, currently unused) for posts without a `heroImage`, including in OG/social previews.
- **Relative dates on Writing.** Show "2 days ago" style dates in the writing list (keep the absolute date on hover/`<time>`).
- **Lighter YouTube embeds.** Swap heavy iframes for a facade: [@astro-community/astro-embed-youtube](https://www.npmjs.com/package/@astro-community/astro-embed-youtube) (wraps [lite-youtube-embed](https://github.com/paulirish/lite-youtube-embed)).
- **More playful link hovers.** Small animations on link hover/focus (respect `prefers-reduced-motion`).
- **Check OG/social cards.** Run key pages through [opengraph.xyz](https://www.opengraph.xyz/) and fix anything missing.

## P2 — Worthwhile features

### Reading experience

- **Better footnotes.** Markdown footnotes work today but aren't used yet. Pick a style and make the links go both ways (text ↔ note) clearly:
  - Endnotes, like [Ethan Marcotte](https://ethanmarcotte.com/wrote/eleventy/#fnref3)
  - Sidenotes / popups, like [Gwern](https://gwern.net/rubiks-cube-claude#fnref1)
  - Inline notes that expand underneath when clicked
  - Overview of the options: [Footnotes, Endnotes, Sidenotes and Popup Notes](https://www.publisha.org/pages/footnotes/)
- **Magazine-style prose for select posts.** Serif body, stylized drop cap (CSS `initial-letter`), New Yorker feel. Jen Simmons' talks are good inspiration. (CSS Regions never shipped in browsers, so stick to grid/`initial-letter`.)
- **Related posts.** Show "related posts" at the end of a post, based on shared tags.

### Navigation & discovery

- **Expand ⌘ search into a command palette.** Search already opens with ⌘/. Extend it to jump to headings on the current page and to site pages, with fuzzy matching.
- **Backlinks + wiki links.** Show "links to this page" at the bottom of a post (like [Maggie Appleton](https://maggieappleton.com/still-cant-draw)), and support `[[wiki links]]` in content via [remark-wiki-link](https://github.com/landakram/remark-wiki-link). Pairs well with writing in Obsidian.
- **Webmentions.** Show replies/likes from elsewhere on the web; natural follow-up to backlinks.
- **Blogroll widget**, like [Kottke's](https://kottke.org/).

### About / Me

- **Colophon: behind the code & costs.** Extend `/about/colophon` with the tech stack behind micro-projects and a cost breakdown of running the site (like [Buttondown's](https://buttondown.email/stack)).
- **Press page: add interim talks** that were planned but not given.
- **Support page** for people who want to support the work.
- **Testimonials** from people I know and follow.
- **Audio bio**, like [Debra Frasier's](https://www.debrafrasier.com/about-debra/), using the `<audio>` element.

### Media / curation

- **Movie posters in media logs.** Pull posters from `https://images.metahub.space/poster/small/{imdbId}/img`.
- **Preferred links per media type** for the link cards (favorite source for books, movies, podcasts, etc.).
- **Podcast player / mixtape.** A page of favorite podcast episodes with an inline audio player.

## P3 — Larger projects

- **Restructure the site navigation.** Proposed:
  - **Home:** all posts
  - **Original works:** things I'm proud of publishing, including projects past v1.0, and strong opinion pieces
  - **Ideas:** stream, digital garden / wiki, classifieds, newsletter, rants, short posts
  - **Consumption:** media, inspiration, anti-library, reviews, wish lists, recently bought, tools I use, reading lists, memorable podcast episodes
  - **Me:** appearance, bio, resume, hire me, support
- **Slides on the site.** Build talk slides inside the website (e.g. conference recaps like Strange Loop), so they live alongside the writing.
- **Watched list sourced from Obsidian.** Make Obsidian the source of truth for movies watched and generate pages from it at build time. Reach parity with what's on the site first, then switch over.
- **Media catalogue with editing.** Add/rate items and save them back to Markdown. Options: a Git-based CMS like [Sveltia CMS](https://github.com/sveltia/sveltia-cms), or a small database (e.g. Supabase) with images cached to a CDN. Could later grow into a home inventory (DVDs, holiday items, QR codes).
- **Templates area.** A section for my own templates (text expander snippets, etc.) with setup guides; possibly part of the playground.
- **Multiple newsletters.** One for personal essays, one for opinionated tech writing.
- **tldraw drawings.** Embed tldraw files on the site ([docs](https://tldraw.dev/installation)). Needs React, so weigh the cost.
- **Developer nice-to-haves:** Mermaid diagrams in Markdown ([example plugin](https://github.com/JuanM04/portfolio/blob/b312b44e08558bc72b5c8cb15f2ee32c3349d277/src/plugins/mermaid.ts)); fluid typography with `clamp()`; Astro's Fonts API instead of hand-written `@font-face`.

## Post ideas

- **Building this site with Astro.** A series on how the site was built, including the failed attempts and restarts.
- **Guides series.** E.g. cognitive distortions, laws of UX, and themed collections ("notes that excite", "notes about traveling").
- **Visualizing the blog's history.** Inspired by [Visual Cinnamon's Norway map](https://www.visualcinnamon.com/2023/04/personal-map-norway-with-javascript/).
- **Answers to my own technical questions,** with highlighted excerpts pointing to the exact answer.
- **Eisenhower matrix, illustrated.** Drawn examples of what it's for and how to use it; same for Anki, with a shared deck.
- **Language learning for vocabulary building.**
- **Premortems and postmortems.** Tie in incident response ([Changelog #478](https://changelog.com/podcast/478)).
- **RSS feeds worth following.**
- **Rating systems.** Inspired by [the SF Chronicle's Little Man](https://projects.sfchronicle.com/2020/visuals/littleman/) and [Erika's Catalogue](https://erika.florist/catalogue/).
- **Cooking curation.**

## Already done / dropped

Removed from the list because the site already has them or they no longer apply:

- Tag pages with post counts, tags on posts, image captions from alt text (`rehype-figure`), import aliases (`$lib`, `$components`), `tailwind-variants`, a frontmatter generator (`npm run create:writing`), link-preview cards (`LinkPreview`), minified output (Astro does it by default), Svelte components, and the Astro image integration (built into Astro now).
- A Netlify server/database: the site is now static with no adapter, so this is folded into the media catalogue item.
- Unclear or unfinished notes: "90s quote style (unknown ref)", "AI has helped in…", the self-contradictory "short feed" (the stream covers this), the MDX table of components, and the media calendar (moved to Slowtube).
