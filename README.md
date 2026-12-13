# Website for Craft By Zen

- [Website](https://craftbyzen.com)

## Tech Stack

- Astro, MDX, Svelte, and Tailwind CSS, with search by Pagefind
- Hosted on Cloudflare Workers (static assets)
- Previously used Jekyll, Sass, and Bourbon, and Neat, and was hosted on Netlify and GitHub Pages

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                                                             | Action                                           |
| :------------------------------------------------------------------ | :----------------------------------------------- |
| `npm install`                                                       | Installs dependencies                            |
| `npm run dev`                                                       | Starts local dev server at `localhost:4321`      |
| `npm run build`                                                     | Build your production site to `./dist/`          |
| `npm run preview`                                                   | Preview your build locally, before deploying     |
| `npm run astro ...`                                                 | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help`                                           | Get help using the Astro CLI                     |
| `npm run create:writing -- "Your Post Title" [...tags (optional)]`  | Creates a new writing file                       |
| `npm run create:stream -- "Your Stream Title" [...tags (optional)]` | Creates a new stream file                        |
| `npm run metadata:extract`                                            | Extract cached link metadata for manual overrides |
| `npm run metadata:extract "url"`                                      | Extract metadata for specific URL                 |

## Link Metadata Caching

The site uses a caching system for link metadata to handle sites that block requests during build time (like YouTube). Here's the workflow:

### 1. Development Mode
Run `npm run dev` and visit pages with `LinkPreview` components. This populates the cache with metadata.

### 2. Extract Metadata
Run `npm run metadata:extract` to see all cached metadata formatted as ready-to-copy Astro components:

```bash
# View all cached metadata
npm run metadata:extract

# Search for specific URL
npm run metadata:extract "youtube.com/watch?v=ABC123"
```

### 3. Update MDX Files
Copy the formatted components and paste them into your MDX files with manual overrides:

```astro
<!-- Before -->
<LinkPreview url="https://www.youtube.com/watch?v=ABC123" />

<!-- After -->
<LinkPreview 
  url="https://www.youtube.com/watch?v=ABC123"
  title="Video Title"
  image="https://i.ytimg.com/vi/ABC123/maxresdefault.jpg"
  description="Video description"
/>
```

### 4. Commit and Deploy
Commit your updated MDX files (not the cache). Cloudflare Workers Builds will use the manual overrides for reliable builds.

## Deployment

Every push to `main` is built and deployed by Cloudflare Workers Builds (`npm run build`, then `npx wrangler deploy`). The Worker config is in `wrangler.jsonc`, and response headers are in `public/_headers`.

To deploy by hand, log in with `npx wrangler login` and run:

```sh
npm run deploy
```

See `docs/cloudflare-migration.md` for how the domain, DNS and email are set up.
