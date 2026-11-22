# Workflow

This content workspace follows the planning conventions of
`MicroWebStacks/astro-huge-doc`. Workflow files coordinate work and evidence;
they never store runtime data, images, build output or caches.

## Specification reserve

Use `specification/<slug>/spec.md` only when the maintainer asks for a
specification or a durable requirement emerges. Describe stable public
behavior, content contracts, routing, compatibility and accepted limits.
Implementation history belongs in dated plans, not specifications.

## Planning packets

Use `plans/YYYY-MM/DD/<slug>/` with ISO month/day and a lowercase hyphenated
slug. Start with `plan.md`, covering scope, milestones, dependencies, risks
and exit criteria. Track unresolved questions with stable IDs when helpful.
Do not turn unreviewed discovery into committed scope.

Create `implementation.md` after changes have actually happened. Maintain a
running account of changes, decisions, deviations and follow-up risks, starting
with a Progress section whose marker is a standalone line:

```text
[#---] Phase 1/4 - initial changes implemented.
```

Close the packet when implementation is complete. In the same edit, write
`[####] Done - ...` (all positions filled) and move the row from `plans/open.md`
to `plans/closed.md`. Testing may happen before or after closure and does not
determine implementation completion. External release/deployment dependencies
must remain explicit in the notes.

Create `test.md` only when commands, results, fixtures, environment limits or
validation gaps are useful to preserve. Create `survey.md` only on an explicit
maintainer request. Planning-only packets can close once their decisions are
settled, without an implementation stub.

Keep `plans/README.md` as the layout guide and the open/closed indexes as concise
tables. Index link labels use `YYYY-MM-DD-slug`, matching the packet path.
Run `npm run check:plans` after any index or implementation-progress edit; fix
inconsistencies immediately. The check is adapted from the framework repository.

## Work areas and rendering

- `content/`: authored documentation and original assets.
- `public/`: public static files and downloads.
- `manifest.yaml`: content-root and rendering configuration.
- `.github/workflows/deploy.yml`: renderer revision/dependencies, static build,
  artifact verification/upload and main-only Pages deployment.
- `scripts/`: consumer automation, including plan/artifact checks.
- `plans/` and `specification/`: coordination and durable requirements.
- `.tmp/`: ignored disposable scratch files, local renderer checkouts and builds.
- `dist/`: ignored generated site output.

The root Astro project and its package commands remain historical scaffolding.
They do not reproduce the published site. Use the current renderer CLI with
this content workspace and manifest. Do not fetch the framework's sample
content. Keep full-resolution originals available independently of generated
responsive previews; never commit generated previews or collected stores.

## Validation

Use `npm run check:plans` for planning changes. For publishing changes, build
with the pinned renderer, then run `node scripts/check-image-previews.js <out-dir>`
against the static artifact. Record build revision and dependency conditions.
Browser inspection and live deployment measurements are distinct evidence;
do not claim a production improvement based only on a local build.

## Git ownership

Leave git commits, pushes, branch changes and publication to the maintainer
unless explicitly requested. Preserve unrelated local changes. Updating a clean
stale checkout as part of an authorized integration must be a fast-forward;
never reset or discard local work to reconcile it.
