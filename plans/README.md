# Plans

Use `plans/YYYY-MM/DD/<slug>/` for dated work packets. Each packet starts
with `plan.md`; add `implementation.md` after changes have been made and
`test.md` when validation evidence is useful. Create `survey.md` only when
the maintainer explicitly requests a survey.

Keep active packets in [open.md](open.md) and implementation-finished or
settled planning-only packets in [closed.md](closed.md). The index link label
is the date and slug, for example `2026-11-18-responsive-image-adoption`.
Write a packet's Done progress marker and move its index row together.
Validation can precede or follow closure.

See [WORKFLOW.md](../WORKFLOW.md) for the complete workflow. Run
`npm run check:plans` after editing indexes or implementation progress.
