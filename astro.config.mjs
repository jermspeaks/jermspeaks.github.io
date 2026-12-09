import { defineConfig, fontProviders } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import AutoImport from "astro-auto-import";
import mdx from "@astrojs/mdx";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeExternalLinks from "rehype-external-links";
import rehypeSlug from "rehype-slug";
import sitemap from "@astrojs/sitemap";
import svelte from "@astrojs/svelte";
import tailwindcss from "@tailwindcss/vite";
// import netlify from "@astrojs/netlify/static"; // run `npm install @astrojs/netlify` before re-enabling

import { asideAutoImport, asidesRemarkPlugins } from "./integrations/astro-asides";

import rehypeAutolinkConfig from "./plugins/rehype-autolink-heading-config";
import rehypeExternalLinkConfig from "./plugins/rehype-external-link-config";
import rehypeFigure from "./plugins/rehype-figure";
import remarkReadingTime from "./plugins/remark-reading-time";

// https://astro.build/config
export default defineConfig({
  site: "https://craftbyzen.com",
  // Serif for titles and headings; body text stays in Brother 1816 (sans-serif).
  fonts: [
    {
      name: "Newsreader",
      cssVariable: "--font-heading",
      provider: fontProviders.fontsource(),
      weights: ["400 700"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["Georgia", "serif"],
    },
  ],
  markdown: {
    processor: unified({
      rehypePlugins: [
        rehypeSlug,
        [rehypeAutolinkHeadings, rehypeAutolinkConfig],
        [rehypeExternalLinks, rehypeExternalLinkConfig],
        rehypeFigure,
      ],
      remarkPlugins: [remarkReadingTime, ...asidesRemarkPlugins()],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    ssr: {
      noExternal: ["bits-ui", "@lucide/svelte", "lucide-svelte", "svelte-toolbelt"],
    },
    resolve: {
      noExternal: ["bits-ui", "@lucide/svelte", "lucide-svelte", "svelte-toolbelt"],
    },
  },
  integrations: [
    AutoImport({
      imports: [asideAutoImport],
    }),
    sitemap(),
    svelte(),
    mdx(),
  ],
  // NOTE: Once we need redirects, we can use the adaptor
  // adapter: netlify(),
});
