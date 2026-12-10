---
title: "Manor Inventory"
description: "A house inventory with QR labels and a drawn floor plan."
createdDate: "2026-11-30T00:00:00.000Z"
pubDate: "2026-11-30T00:00:00.000Z"
coverImage: "../../images/manor-inventory.webp"
imageAlt: "Screenshot of Manor Inventory showing the first floor plan, with each room labeled and its item count"
status: active
stack: ["TypeScript", "Hono", "Cloudflare Workers", "Cloudflare D1", "Vitest", "Playwright"]
---
Keeps track of what's where at the Meremy Manor, with QR code labels and a floor plan. Runs on the Cloudflare free tier.

The manor view is a floor plan for each level (basement, first floor and second floor), with every room showing how many items it holds. You can switch between where things are right now and where they're stored, and browse items by category or by holiday, for decorations that only come out once a year.

There's no public link: it's a private inventory for our house.

## Links

- [GitHub repository](https://github.com/jermspeaks/manor-inventory)
