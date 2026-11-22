# Validation

Date: 2026-11-18. Consumer base `b9cbb18`; renderer
`4005092c48eec8c8ad6ef8efc5ba2ff70a1ec988` (confirmed as remote framework main).
Node v24.11.1. Renderer dependencies were already installed; tracked framework
working tree stayed clean. Temporary evidence is under
`.tmp/image-preview-adoption/`, never committed.

## Static build

From HomeSmartMesh in PowerShell:

```powershell
$env:MICROWEBSTACKS_KROKI_SERVER = 'http://127.0.0.1:1'
$env:ASTRO_TELEMETRY_DISABLED = '1'
node C:/dev/MicroWebStacks/astro-huge-doc/bin/md-render.js build --workspace . --out-dir .tmp/image-preview-adoption/dist --site https://homesmartmesh.github.io/
node scripts/check-image-previews.js .tmp/image-preview-adoption/dist
```

TEMP/TMP were also scoped to `.tmp/image-preview-adoption/` for the command.
The loopback override was a safer alternative after automatic approval review
rejected potential public Kroki disclosure. The supported override prevents
public diagram submissions; the complete build succeeded without a diagram
server. The production manifest was not altered. Public-service diagram
rendering is not verified by this local test.

Results:

- 115 static pages emitted. 373 source images processed; 876 previews generated,
  zero regenerated/reused in the fresh temporary store, 58 skipped sources,
  zero failed sources. Total current site preview files: 18,259,124 bytes.
- 3D Printing: all 52 images responsive; 155 WebP candidates present and valid;
  44 lightbox links retain accessible originals; intrinsic dimensions, sizes,
  async decoding, first-card eager and remaining lazy attributes pass.
- Gallery candidates at up to 640px: 569,220 bytes; originals: 41,522,152 bytes;
  98.63% reduction. This counts one selected candidate per gallery image,
  deduplicated by file, not all widths or initial browser traffic.
- Negative test removed the first card's srcset in an isolated HTML copy;
  the new artifact check exited 1 with `Missing responsive candidates`.
- Existing Astro large-bundle warning remains; it did not fail the build.

## Browser checks

Headless installed Edge 157.0.4341.60, loopback static server. All nonlocal
browser requests were blocked. Actual candidate dimensions independently
decoded with Sharp match all 155 declared width descriptors.

| Viewport | Initial preview requests | Original requests before interaction | PhotoSwipe |
| --- | ---: | ---: | --- |
| 1440 x 1000, DPR 1 | 27 | 0 | Opens original and closes with Close |
| 390 x 844, DPR 1 | 5 | 0 | Opens original and closes with Close |

Card aspect ratios and desktop/mobile screenshots inspected; gallery masonry
previews render correctly. Scrolling to the gallery does not request originals.
Opening PhotoSwipe requests original blobs. No page JavaScript errors.

The first automation attempt clicked Close while PhotoSwipe was still opening;
Close is ignored in that state. Waiting for `window.pswp.opener.isOpen` before
clicking fixes the check; no product-code change was necessary.

## Workflow and planning

- Parsed `.github/workflows/deploy.yml` with js-yaml: exact source SHA,
  frozen-lockfile install, artifact verification and main-only deploy gate pass.
- `npm run check:plans`: one packet checked, indexes consistent.
- `git diff --check`: passed.
- npm registry latest `0.0.26` has gitHead `0de5d318...`, preceding this change;
  source checkout is used instead of assuming an unpublished release exists.

## Remaining external validation

No commits, push, branch CI execution, npm publication or Pages deployment.
The actual new Ubuntu frozen install has not run; the local build uses the
existing framework dependency installation. No controlled before/after network
throttling, LCP benchmark or high-DPI browser test. No claim that the currently
live site has changed. Run the workflow after maintainer publication and inspect
its artifact and real page. The workflow now validates image artifacts before
upload, so a missing-Sharp original fallback cannot silently pass on this page.
