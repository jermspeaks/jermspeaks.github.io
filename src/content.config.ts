import { defineCollection, reference } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
// import { rssSchema } from "@astrojs/rss";

const writing = defineCollection({
  loader: glob({ pattern: "**/*.(md|mdx)", base: "./src/content/writing" }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z.object({
      author: z.string().default("Jeremy Wong"),
      categories: z.array(z.string()).optional(),
      description: z.string(),
      draft: z.boolean().optional(),
      coverImage: image().optional(),
      heroImage: z.string().optional(),
      heroImageAlt: z.string().default("Cover image for blog post"),
      // Magazine-style typography: drop cap and small-caps opening line
      magazine: z.boolean().default(false),
      // Bluesky post that shares this article (bsky.app URL), for the replies prompt
      bluesky: z.string().url().optional(),
      minutesRead: z.string().optional(),
      pubDate: z
        .string()
        .or(z.date())
        .transform((val) => new Date(val)),
      tags: z.array(z.string()).default([]),
      title: z.string(),
      updatedDate: z
        .string()
        .optional()
        .transform((str) => (str ? new Date(str) : undefined)),
      kind: z.string().default("writing"),
    }),
});

const log = defineCollection({
  loader: glob({ pattern: "**/*.(md|mdx)", base: "./src/content/log" }),
  // Type-check frontmatter using a schema
  schema: z.object({
    previousEntry: reference("log").optional(),
    nextEntry: reference("log").optional(),
    // previousEntry: z.string().optional(),
    // nextEntry: z.string().optional(),
    description: z.string(),
    draft: z.boolean().optional(),
    heroImage: z
      .string()
      .default(
        "https://images.unsplash.com/photo-1623265300797-4a3541e29a60?q=80&w=2370&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      ),
    heroImageAlt: z
      .string()
      .default(
        "Written list on a legal pad, photographed by Torbjørn Helgesen"
      ),
    blurb: z.string().optional(),
    creator: z.string().default("Jeremy Wong"),
    // Transform string to Date object
    pubDate: z
      .string()
      .or(z.date())
      .transform((val) => new Date(val)),
    title: z.string(),
    updatedDate: z
      .string()
      .optional()
      .transform((str) => (str ? new Date(str) : undefined)),
    kind: z.string().default("log"),
  }),
});

const project = defineCollection({
  loader: glob({ pattern: "**/*.(md|mdx)", base: "./src/content/project" }),
  schema: ({ image }) =>
    z.object({
      // Transform string to Date object
      pubDate: z
        .string()
        .or(z.date())
        .transform((val) => new Date(val)),
      createdDate: z
        .string()
        .or(z.date())
        .transform((val) => new Date(val)),
      updatedDate: z
        .string()
        .optional()
        .transform((str) => (str ? new Date(str) : undefined)),
      coverImage: image().optional(),
      description: z.string(),
      image: z.string().optional(),
      imageAlt: z.string().optional(),
      title: z.string(),
      kind: z.string().default("project"),
      // Projects that are no longer maintained or were one-offs.
      status: z.enum(["active", "inactive"]).default("active"),
      // Languages, frameworks and services the project is built with.
      stack: z.array(z.string()).optional(),
    }),
});

const series = defineCollection({
  loader: glob({ pattern: "**/*.(md|mdx)", base: "./src/content/series" }),
  schema: ({ image }) =>
    z.object({
      // Transform string to Date object
      createdDate: z
        .string()
        .or(z.date())
        .transform((val) => new Date(val)),
      description: z.string(),
      endDate: z
        .string()
        .or(z.date())
        .transform((val) => new Date(val))
        .or(z.null()),
      coverImage: image().optional(),
      heroImage: z.string().optional(),
      heroImageAlt: z.string().optional(),
      tag: z.string(),
      title: z.string(),
      blurb: z.string().optional(),
      kind: z.string().default("series"),
    }),
});

const book = defineCollection({
  loader: glob({ pattern: "**/*.(md|mdx)", base: "./src/content/book" }),
  schema: z.object({
    author: z.string().default("Jeremy Wong"),
    creator: z.string().default("Anonymous"),
    bookAuthor: z.string(),
    categories: z.array(z.string()).optional(),
    customData: z.string().optional(),
    description: z.string().optional(),
    // Transform string to Date object
    dateConsumed: z
      .string()
      .or(z.date())
      .transform((val) => new Date(val)),
    heroImage: z.string().optional(),
    heroImageAlt: z.string().default("book cover"),
    link: z.string(),
    pubDate: z
      .string()
      .or(z.date())
      .transform((val) => new Date(val)),
    updatedDate: z
      .string()
      .optional()
      .transform((str) => (str ? new Date(str) : undefined)),
    title: z.string(),
    blurb: z.string().optional(),
    kind: z.string().default("books"),
  }),
});

const antiLibrary = defineCollection({
  loader: glob({ pattern: "**/*.(md|mdx)", base: "./src/content/antiLibrary" }),
  schema: z.object({
    author: z.string().default("Jeremy Wong"),
    creator: z.string().default("Anonymous"),
    bookAuthor: z.string(),
    categories: z.array(z.string()).optional(),
    customData: z.string().optional(),
    description: z.string().optional(),
    // Transform string to Date object
    dateAdded: z
      .string()
      .or(z.date())
      .transform((val) => new Date(val)),
    heroImage: z.string().optional(),
    heroImageAlt: z.string().default("book cover"),
    link: z.string(),
    pubDate: z
      .string()
      .or(z.date())
      .transform((val) => new Date(val)),
    updatedDate: z
      .string()
      .optional()
      .transform((str) => (str ? new Date(str) : undefined)),
    title: z.string(),
    blurb: z.string().optional(),
    kind: z.string().default("antibooks"),
  }),
});

const filmLibrary = defineCollection({
  loader: glob({ pattern: "**/*.(md|mdx)", base: "./src/content/filmLibrary" }),
  schema: z.object({
    blurb: z.string().optional(),
    country: z.string().optional(),
    // Transform string to Date object
    dateConsumed: z
      .string()
      .or(z.date())
      .transform((val) => new Date(val)),
    creator: z.string().default("Anonymous"),
    director: z.string(),
    heroImage: z.string().optional(),
    heroImageAlt: z.string().default("Film Poster"),
    language: z.string().optional(),
    link: z.string(),
    pubDate: z
      .string()
      .or(z.date())
      .transform((val) => new Date(val)),
    updatedDate: z
      .string()
      .optional()
      .transform((str) => (str ? new Date(str) : undefined)),
    releaseYear: z
      .string()
      .or(z.number())
      .or(z.date().transform((val) => new Date(val))),
    runtime: z.string().optional(),
    title: z.string(),
    kind: z.string().default("films"),
  }),
});

const lindy = defineCollection({
  loader: glob({ pattern: "**/*.(md|mdx)", base: "./src/content/lindy" }),
  schema: z.object({
    creator: z.string().default("Anonymous"),
    author: z.string(),
    heroImage: z.string().optional(),
    heroImageAlt: z.string().optional(),
    link: z.string(),
    title: z.string(),
    dateConsumed: z
      .string()
      .or(z.date())
      .transform((val) => new Date(val)),
    pubDate: z
      .string()
      .or(z.date())
      .transform((val) => new Date(val)),
    updatedDate: z
      .string()
      .optional()
      .transform((str) => (str ? new Date(str) : undefined)),
    blurb: z.string().optional(),
    kind: z.string().default("lindy"),
  }),
});

const creator = defineCollection({
  loader: glob({ pattern: "**/*.(md|mdx)", base: "./src/content/creator" }),
  schema: z.object({
    blurb: z.string().optional(),
    creator: z.string(),
    heroImage: z.string().optional(),
    heroImageAlt: z.string().optional(),
    link: z.string(),
    pubDate: z
      .string()
      .or(z.date())
      .transform((val) => new Date(val)),
    updatedDate: z
      .string()
      .optional()
      .transform((str) => (str ? new Date(str) : undefined)),
    title: z.string(),
    kind: z.string().default("creators"),
  }),
});

const about = defineCollection({
  loader: glob({ pattern: "**/*.(md|mdx)", base: "./src/content/about" }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    lastUpdated: z
      .string()
      .or(z.date())
      .transform((val) => new Date(val)),
    kind: z.string().default("about"),
  }),
});

const resume = defineCollection({
  loader: glob({ pattern: "**/*.(md|mdx)", base: "./src/content/resume" }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    printVersion: z.boolean(),
    kind: z.string().default("resume"),
  }),
});

const now = defineCollection({
  loader: glob({ pattern: "**/*.(md|mdx)", base: "./src/content/now" }),
  schema: z.object({
    title: z.string(),
    pubDate: z
      .string()
      .or(z.date())
      .transform((val) => new Date(val)),
    draft: z.boolean().optional(),
    kind: z.string().default("now"),
  }),
});

const curation = defineCollection({
  loader: glob({ pattern: "**/*.(md|mdx)", base: "./src/content/curation" }),
  schema: z.object({
    draft: z.boolean().optional(),
    heroImage: z.string().optional(),
    heroImageAlt: z.string().optional(),
    link: z.string(),
    title: z.string(),
    tags: z.array(z.string()).optional(),
    kind: z.string().default("curation"),
  }),
});

const classified = defineCollection({
  loader: glob({ pattern: "**/*.(md|mdx)", base: "./src/content/classified" }),
  schema: z.object({
    draft: z.boolean().optional(),
    expired: z.boolean().optional(),
    referrer: z.string(),
    link: z.string(),
    location: z.string().optional(),
    pubDate: z
      .string()
      .or(z.date())
      .transform((val) => new Date(val)),
    tags: z.array(z.string()).optional(),
    title: z.string(),
    kind: z.string().default("classified"),
  }),
});

const inspiration = defineCollection({
  loader: glob({ pattern: "**/*.(md|mdx)", base: "./src/content/inspiration" }),
  schema: z.object({
    draft: z.boolean().optional(),
    pubDate: z
      .string()
      .or(z.date())
      .transform((val) => new Date(val)),
    updatedDate: z
      .string()
      .optional()
      .transform((str) => (str ? new Date(str) : undefined)),
    title: z.string(),
    description: z.string().optional(),
    kind: z.string().default("inspiration"),
  }),
});

const stream = defineCollection({
  loader: glob({ pattern: "**/*.(md|mdx)", base: "./src/content/stream" }),
  schema: z.object({
    draft: z.boolean().optional(),
    title: z.string(),
    pubDate: z
      .string()
      .or(z.date())
      .transform((val) => new Date(val)),
    tags: z.array(z.string()).optional(),
    kind: z.string().default("stream"),
  }),
});

export const collections = {
  about,
  antiLibrary,
  book,
  classified,
  creator,
  curation,
  filmLibrary,
  inspiration,
  lindy,
  log,
  now,
  project,
  resume,
  series,
  stream,
  writing,
};
