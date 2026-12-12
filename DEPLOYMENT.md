# Deployment

The static DraftFlow prototype is configured for deployment with GitHub Actions to GitHub Pages. It is not live until the workflow completes successfully.

Workflow: `.github/workflows/pages.yml`

A successful workflow run publishes the repository root. The site URL is shown in the `github-pages` deployment environment and in the workflow run summary.

Note: the current app is a browser-only prototype. AI generation is template-based and saved content stays in the current browser's local storage. No API keys or secrets are required for this static deployment.
