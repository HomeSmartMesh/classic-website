# Agent guidance

Read [WORKFLOW.md](WORKFLOW.md) for the repository workflow contract.

## Planning

- Use `plans/YYYY-MM/DD/<slug>/plan.md` for dated work packets.
- Create `implementation.md` only after implementation has happened. Its
  Progress marker must be its own line, for example `[#---] Phase 1/4`.
- Add `test.md` when validation evidence is useful; `survey.md` only when
  the maintainer explicitly requests a survey.
- Keep `plans/open.md` and `plans/closed.md` synchronized. Write the fully
  filled Done marker and move the index row in the same edit.
- Run `npm run check:plans` after editing an index or implementation progress.
- Reserve `specification/<slug>/spec.md` for explicitly requested or clearly
  durable contracts; do not create a specification for every plan.
- Plan review and implementation triggers belong to the maintainer; do not
  solicit plan approval through chat or an approval-mode transition.

## Repository practices

- This is a content workspace. The published site uses the external
  `MicroWebStacks/astro-huge-doc` renderer pinned in `.github/workflows/deploy.yml`.
  Local legacy Astro scripts are not the publication path.
- Put source changes in `content/`, `public/`, or `manifest.yaml` as appropriate.
  Fix reusable rendering behavior in the framework and adopt it here.
- Keep scratch scripts, logs, screenshots and temporary builds under ignored
  `.tmp/`. Never create scratch files in the workspace root or plans folders.
- Never delete a page. Retired work worth showing goes to `content/archive/` with a
  notice, everything else to `archive/` with a row in its README. Copy a page to
  `archive/` before a big rewrite, and add moved addresses to `forwards.json`.
- Write links in lists, not in tables: the renderer mislabels every link that
  follows a table with links.
- Preserve originals and local work. Never run a content-fetch command as a
  build shortcut; the renderer CLI reads this workspace directly.
- Quote Mermaid/PlantUML identifiers containing spaces, hyphens or special
  characters.
- Run the smallest meaningful validation. Check planning consistency and
  verify the static artifact when changing the publishing pipeline.
- Leave commits, pushes and deployment to the maintainer unless explicitly
  requested. Do not modify the framework checkout as part of consumer changes.

## Knowledge stays in the repository

Merge what an agent learns into this repository's own documentation and knowledge, in the same change. Do not keep it in separate memory files of an agent. They are hard to maintain, and other computers and agents do not see them.
