# Responsive image adoption

## Goal and scope

Use the framework's implemented responsive card/gallery previews in the
HomeSmartMesh static publication. Adopt the dated planning conventions from
`MicroWebStacks/astro-huge-doc` in this content workspace.

Framework handoff:
`C:/dev/MicroWebStacks/astro-huge-doc/plans/2026-11/18/responsive-image-previews/handoff-response.md`.
Framework implementation commit: `4005092c48eec8c8ad6ef8efc5ba2ff70a1ec988`.

The initial checkout was at `7ee076a`; remote `main` at `b9cbb18` already
migrates content identities and publishing to the framework. Reconcile the
clean checkout by fast-forward before making consumer changes.

## Phases

1. Confirm publication provenance and engine availability; preserve source content.
2. Add AGENTS/WORKFLOW, plan indexes, and the plan consistency command.
3. Integrate a reproducible renderer version into publishing; keep the existing
   main-only deployment gate and preserve artifact upload.
4. Build actual content and verify the 3D Printing previews and original links;
   record results and remaining release/publication work.

## Decisions and dependencies

- OP-001 resolved: HomeSmartMesh's current workflow uses the framework Action
  with npm engine `0.0.24`. npm latest `0.0.26` has gitHead `0de5d318...`,
  which precedes the preview implementation. Merely changing the Action SHA
  cannot enable previews in the old installed npm package.
- Use a SHA-pinned framework source checkout with its frozen pnpm lockfile
  until a released engine contains the change. Install optional/native build
  dependencies. Invoke the public CLI against this workspace's manifest;
  never fetch the renderer's example content.
- Keep CI inputs reproducible and isolate renderer files from consumer content.
- Framework source builds write generated files in the engine checkout; local
  verification uses the existing source checkout and temporary output here.

## Non-goals and risks

No renderer algorithm changes, image-source edits, npm publication, framework
release, or removal of the legacy Astro source tree. Existing local `astro`
scripts are legacy and must not be presented as the new publication path.
This task leaves changes for maintainer review; it does not commit, push or
publish the site. Source installations are larger than registry installs;
returning to a tested released engine can be a later consumer-only change.

## Exit criteria

- Workflow uses the exact implementation revision with dependencies installed
  from its lockfile and renders full/json/static output through the CLI.
- The actual 3D Printing artifact uses image-previews, responsive candidates,
  dimensions, one eager card and lazy remaining previews; gallery anchors
  still resolve to original blobs.
- Artifact validation catches a silent fallback to originals on this fixture.
- Planning files and indexes are consistent; implementation and validation
  notes distinguish local evidence from CI and deployed-site evidence.
