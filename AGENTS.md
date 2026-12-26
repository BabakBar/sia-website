# babakbarghi.com

Personal site: React, TypeScript, Vite, Tailwind, MDX posts in `src/content/posts`.

## Commands
- Develop: `bun run dev`
- Before a commit: `bun run build && bun run test`. The build also type-checks,
  prerenders the pages and verifies the static output.

## Limits
- A push to `master` deploys to the public site, unless it only touches `docs/`,
  `README.md` or `Resume/`. Push there only with Sia's approval.
- This repository is public.

`Resume/` is a separate Typst project with its own `claude.md` and `README.md`.
