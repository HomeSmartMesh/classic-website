# Home Smart Mesh

Documentation and blog content for <https://homesmartmesh.github.io/>.

The site is rendered by [astro-huge-doc](https://github.com/MicroWebStacks/astro-huge-doc).
The exact source revision and dependency installation are in
[deploy.yml](.github/workflows/deploy.yml). CI builds a full static site from
`content/`, `public/` and `manifest.yaml`; only `main` deploys to GitHub Pages.
Generated images and site files are not committed.

The renderer source is pinned directly while responsive image previews await
an npm release. The old local Astro project and `astro` package commands remain
legacy scaffolding and do not reproduce the deployed renderer.

## Local build

Use Node 24 and a checkout of the pinned framework revision with its dependencies
installed via `pnpm install --frozen-lockfile`, including optional dependencies.
From this workspace in PowerShell:

```powershell
node C:/dev/MicroWebStacks/astro-huge-doc/bin/md-render.js build --workspace . --out-dir dist --site https://homesmartmesh.github.io/
node scripts/check-image-previews.js dist
```

For a one-shot local preview, use the same engine's
`preview . --docs-root content` command. No content fetch is needed.

See [WORKFLOW.md](WORKFLOW.md) and [plans](plans/README.md) for planning conventions.
Run `npm run check:plans` to validate the indexes; it needs no dependency install.
