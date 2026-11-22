# Implementation

## Progress

[####] Done - source-pinned publishing, planning conventions and consumer artifact verification implemented; local validation recorded separately.

## Changes made

- Fetched remote HomeSmartMesh `main` and fast-forwarded the initially clean
  checkout from `7ee076a` to `b9cbb18`. This brought in the already-published
  content migration and framework Action workflow. No source edits were lost.
- Added AGENTS/WORKFLOW, dated plans, indexes and the framework's existing
  dependency-free `scripts/check-plans.js` with an npm script. Added `.tmp/`
  to ignored paths. Kept specification capture reserved rather than writing
  a speculative specification.
- Replaced the old npm-engine Action invocation with an isolated checkout of
  framework commit `4005092c48eec8c8ad6ef8efc5ba2ff70a1ec988`, pnpm 10.20.0,
  Node 24 and frozen-lockfile installation including optional dependencies.
  The public CLI still reads the consumer workspace, builds static output and
  exposes the same artifact path to upload. Main-only deployment is preserved.
- Added CI plan and real 3D Printing artifact checks. The latter validates
  responsive candidates/WebP files, loading priorities, dimensions, original
  lightbox links and a 1 MB aggregate gallery budget at up to 640px.
- Updated the README to describe the actual renderer and local CLI commands;
  legacy Astro source/package commands remain untouched except check:plans.

## Decisions and limitations

- npm latest `0.0.26` points to framework gitHead `0de5d318...`, before preview
  support. A fixed source revision adopts the available implementation without
  inventing an npm release or requiring publication credentials. Return to the
  composite Action when a tested package release contains the change.
- Automatic approval review rejected the initial local build because the
  configured public Kroki endpoint might receive diagram source. Verification
  uses the supported `MICROWEBSTACKS_KROKI_SERVER=http://127.0.0.1:1` override
  with telemetry disabled. This prevents public diagram submission. The build
  succeeded without requiring a local diagram service. Production manifest
  and diagram routing are unchanged.
- Scratch outputs/logs stay in `.tmp/image-preview-adoption/`. The framework
  build may update its ignored Astro cache; no framework tracked files are edited.
- Changes remain uncommitted; no CI dispatch or Pages publication performed.

## Validation outcome

- Local full/json/static build emitted 115 pages; 876 WebP files were generated
  from 373 source images, with 58 skipped sources and zero failed sources.
- The real 3D Printing artifact has 52 responsive images, 155 valid WebP
  candidates and 44 working original lightbox links. Gallery previews at up
  to 640px total 569,220 bytes versus 41,522,152 original bytes (98.63% less).
- Desktop/mobile headless Edge checks pass for image loading, aspect ratio,
  original fetching only after lightbox interaction, and lightbox open/close.
  An early Close timeout was an automation race: waiting for PhotoSwipe's
  `opener.isOpen` state before clicking resolves it at both viewports.
- All 155 candidate width descriptors match decoded WebP dimensions. Workflow
  YAML, negative artifact validation and plan consistency checks pass.
- Source pin confirmed on framework remote `main`. No tracked framework
  changes were introduced. CI/Linux installation and production delivery have
  not been exercised; these require the maintainer's normal publication flow.
