---
title: "Spanish Star Path"
description: "A Spanish learning app with a concept graph, spaced-repetition vocabulary and exercises."
createdDate: "2026-12-03T00:00:00.000Z"
pubDate: "2026-12-03T00:00:00.000Z"
updatedDate: "2026-12-08T00:00:00.000Z"
coverImage: "../../images/spanish-star-path.webp"
imageAlt: "Screenshot of Spanish Star Path showing the star path concept graph and a list of suggested next lessons"
status: active
stack: ["React", "TypeScript", "Hono", "Cloudflare Workers", "Cloudflare D1", "ts-fsrs"]
---
A Khan Academy–style concept graph, an FSRS vocabulary dictionary, and reading and writing exercises built from what I actually know, with AI to help. Runs on Cloudflare Workers and D1.

The star path is a graph of grammar concepts, from pronunciation and gender agreement up to the subjunctive. Mastering a node unlocks the ones after it, and the app suggests what to learn next. Alongside it are a dictionary, reading and writing practice, and spaced-repetition reviews.

There's no public link: it sits behind Cloudflare Zero Trust Access and I only use it for my own practice.

## Links

- [GitHub repository](https://github.com/jermspeaks/spanish-skill-tree)
