# Home Smart Mesh, classic website

Documentation and blog content for <https://homesmartmesh.github.io/classic-website/>. The
[new website](https://homesmartmesh.github.io/) has the main address since 2026-12-27.

Repository names decide the addresses on GitHub Pages: this repository is `classic-website`, and the new website took over the name
`homesmartmesh.github.io`. A clone made before that needs
`git remote set-url origin https://github.com/HomeSmartMesh/classic-website.git`. The new website forwards the old addresses
of these pages to `/classic-website/`.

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
node C:/dev/MicroWebStacks/astro-huge-doc/bin/md-render.js build --workspace . --out-dir dist --site https://homesmartmesh.github.io/ --base /classic-website/
node scripts/check-image-previews.js dist
```

`npm run preview` does the same build, serves it on <http://localhost:4330/classic-website/> by the rules of
GitHub Pages and rebuilds after each change in `content/` or `public/`. It reports broken
internal links and warns when the engine checkout differs from the deployed commit.

## Banner to the new website

Every page has a banner that links to <https://homesmartmesh.github.io/>.
The preview and the deployment add it to the finished build with `src/site-tools/new-site-banner.js`.
The text and the look are in that file.

## Archive and moved pages

- `content/archive/` is on the website. It holds retired work that is worth showing, and each page starts with a notice.
- `archive/` is not on the website. It keeps old versions and pages not worth showing, see [its README](archive/README.md). Put the old version there before a big rewrite.
- When a page moves, add its old address to `forwards.json`. The preview and the deployment write a forwarding page for it.

## Photos

Before adding photos run `npm run photos:strip`. It removes location and camera data without
changing the picture. The deployment stops when a photo still has such data.

See [WORKFLOW.md](WORKFLOW.md) and [plans](plans/README.md) for planning conventions.
Run `npm run check:plans` to validate the indexes; it needs no dependency install.
