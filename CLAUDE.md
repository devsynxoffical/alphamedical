# Repository rules

## Git
- Owner instruction (30 Nov 2026): every change goes live directly. Do not ask before deploying; build, commit to `main`, push, and confirm the change on the live site.
- Always commit and push directly to `main` (`git push origin main`). Push right after every commit; never leave a commit unpushed. Do not create feature branches or pull requests unless asked.
- Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the site and deploys it via FTP. Only push work that builds (`cd frontend && npm run build`).
- Commit author must be **ranarehan77736-hash** (owner instruction, 30 Nov 2026; earlier commits are by devsynx and stay as they are):
  - `git config user.name "ranarehan77736-hash"`
  - `git config user.email "ranarehan77736-hash@users.noreply.github.com"`
- Optional auto-push: `git config core.hooksPath .githooks` makes every commit on `main` push to `origin main` automatically.
- Do not add AI attribution lines (`Co-Authored-By`, session links, etc.) to commit messages.

## Project
- Site source: `frontend/` (Vite + React + TypeScript).
- SEO / AEO / GEO setup and roadmap: `frontend/SEO-AEO-GEO.md`.
- New pages must also be added to `frontend/src/seo/routes.ts` (sitemap, prerender, llms.txt).
