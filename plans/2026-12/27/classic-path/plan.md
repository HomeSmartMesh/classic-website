# Classic path

## Goal

The new website gets the main address <https://homesmartmesh.github.io/>. This website stays for some time at
<https://homesmartmesh.github.io/classic-website/>, with all pages, pictures and models, and both link to each other.

## How

- This repository is renamed to `classic-website`, and `smart-home-projects` to `homesmartmesh.github.io`. GitHub Pages takes the
  addresses from the names. Each website keeps its own history and deployment.
- The build uses `--base /classic-website/`. The banner, forwarding pages and checks know that path.
- The new website forwards the old addresses of these pages.

## Undo

Rename both repositories back and revert the commits of this plan here and of `changes/2026-12-27-main-address` there.

## Exit criteria

All pages answer below `/classic-website/`, no internal link is broken, and old addresses lead to their page.
