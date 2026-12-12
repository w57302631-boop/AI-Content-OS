# DraftFlow MVP

A zero-cost, browser-only prototype for turning one content brief into a multi-platform content pack.

## Run
Open `index.html` in a modern browser. No build step, package manager, API key, or server is required.

## Included
- Responsive dashboard
- Content brief form
- Channel selection: YouTube Shorts, TikTok, Telegram, Instagram
- Local template-based draft generation
- Copy-to-clipboard
- Save/delete/open content packs
- Content planner and local library
- Local data deletion

## Important limitations
This is a functional UI and workflow prototype, **not an AI-powered production SaaS**. Drafts are generated with local deterministic templates. Data stays in the current browser's `localStorage`; there is no account system, cloud sync, backend, payment processing, or AI provider connection.

## Planned production architecture
- Next.js / TypeScript frontend
- Server-side API layer
- PostgreSQL database
- Authentication and per-user workspaces
- Provider adapter for model APIs (keys stored server-side)
- Usage quotas, rate limiting, audit logs, billing, and observability

## Zero-budget development principle
Validate the workflow and user demand before paying for model inference, hosting, or payment infrastructure. Add a real model provider only after selecting a sustainable free/local or user-provided-key strategy.
