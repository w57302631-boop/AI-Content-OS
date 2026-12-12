# Deployment

DraftFlow is a static HTML/CSS/JavaScript application intended to be hosted on Vercel while this repository remains private.

## Vercel project settings

- Import repository: `w57302631-boop/AI-Content-OS`
- Production branch: `main`
- Root directory: `.`
- Framework preset: `Other`
- Build command: leave empty (no build step)
- Output directory: `.` (repository root)
- Install command: leave empty

Vercel should serve `index.html`, `styles.css`, and `app.js` directly. Git integration can deploy subsequent commits automatically.

## Current product limitations

This is a browser-only prototype. Content generation uses deterministic local templates, and saved packs are stored in the current browser's localStorage. There is no account system, cloud database, server-side AI integration, payment processing, or cloud sync.

Do not place API keys or secrets in frontend files. A future AI integration must call a server-side endpoint that stores provider credentials securely.
