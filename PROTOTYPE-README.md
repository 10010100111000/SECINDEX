# SECINDEX Fumadocs Desktop Prototype

This branch contains the first runnable Fumadocs prototype. It is deliberately separate from main while the information architecture and desktop UX are validated.

## Stack

- Next.js 16.5.1
- React 19.3.1
- Fumadocs Core / UI 16.20.6
- Fumadocs MDX 16.1.3 (Macro API)
- Tailwind CSS 4.3.5
- File-based MDX content; no database

Versions were checked against the current Fumadocs changelog and npm package listings on 2026-12-16. Keep the Fumadocs Core and UI versions aligned; Fumadocs UI has an exact peer dependency on Core.

## Run locally

Requires Node.js 22.15 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The root route redirects to the Services & Ports homepage.

## Prototype layout

- Fumadocs DocsLayout is used for the left sidebar, right TOC, search and theme support.
- Fumadocs root-folder tabs provide the top-level domain navigation.
- Each top-level domain is a root folder under `content/docs`.
- `meta.json` controls root tabs and nested sidebar ordering.
- Domain landing pages are MDX and use direct indexes before browse-by-task links.
- Services homepage has a searchable port/service index with TCP/UDP filters.
- Tools homepage has a searchable tool-name index first, then task-oriented browsing.
- Representative article pages demonstrate service, Web, host, AD, internal-network and tool content.

## Current scope

This is a desktop information-architecture prototype, not a complete content release. Some planned topics are not authored yet. The prototype should be judged on:
- whether top-level domains are immediately understandable;
- whether the left sidebar is predictable and has useful depth;
- whether each homepage uses its space for fast lookup;
- whether article headings make the right TOC useful;
- whether Fumadocs conventions remain intact.

## Current limitations

- The port index and tool index contain prototype data, not the final verified inventory.
- Search uses the built-in Fumadocs search endpoint.
- Some secondary topic links are placeholders until their canonical pages are authored.
- No mobile-specific redesign, database, custom CMS or advanced metadata filter has been added.


## Current design priority

The current design priority is **Services & Ports**, not Tools. Read [AGENTS.md](AGENTS.md) and [Services & Ports Homepage Spec](docs/SERVICE-HOMEPAGE-SPEC.md) before changing the UI.

The Services & Ports landing page is a full-width index page with no left sidebar and no right TOC. Its primary content is a compact searchable port / transport / service index; its secondary content is a compact browse-by-service-family index. Only after clicking a service does the user enter a Fumadocs article layout with the service-family sidebar and article TOC.

Other top-level sections must not inherit this homepage design automatically. Each requires its own separately reviewed information architecture.
