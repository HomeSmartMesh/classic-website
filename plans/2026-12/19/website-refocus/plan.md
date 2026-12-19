# Website refocus

## Goal

Show the projects first, remove what is no longer true, and keep only notes that say something other sites do not. Layout and media follow from that.

The evidence for every page is in [survey.md](survey.md).

## What is wrong today

| Weight | Finding |
| --- | --- |
| Critical | The contact button on seven pages opens a page that no longer exists |
| Critical | The largest current project, the home automation system, has no page. The site shows its state of 2021 |
| Critical | 11 internal addresses and 33 external ones lead nowhere |
| High | 9 of 13 home page cards show protocols, boards or pages with a 2021 state. They hide the current projects |
| High | Zigbee, Thread, Matter, Zephyr and Home Assistant repeat public documentation from 2020 and 2021 |
| High | 85 files over 1 MB make up 71% of the 297 MB of media |
| Nice to have | Menu pages without content, empty space on wide screens, cards of unequal weight, no introduction |

## New structure

![Nine menu entries become six. Projects from four sections meet in one, protocol pages shrink to notes with own results, and retired work gets an archive.](structure.svg)

| Menu | Rule for a page |
| --- | --- |
| Home | A few sentences on what connects the projects, then the seven projects |
| Projects | Something that was built and used. Shows its years and whether it is active or finished |
| Notes | Contains an own measurement, a fault that was found, or a working setup. Says when it was last checked |
| Boards | One table of all boards used. A board gets its own page only with own code or results |
| 3D Printing | Unchanged |
| Archive | No longer in use, but worth showing. Starts with a notice that says so |

### Three places for a page

| Place | For |
| --- | --- |
| `content/`, outside `archive` | In use, or finished and still worth building |
| `content/archive/` | Published archive: history, marked as such |
| `archive/` | Not on the website, kept for memory. Readable on GitHub, because the repository is public |

Before a big rewrite the old version of the page goes to `archive/`. Nothing is deleted. Every moved address is listed in `forwards.json`, and the build writes a small forwarding page for it.

## Projects to show

Stars were read from GitHub on 2026-12-19.

| Order | Project | Why | Work |
| --- | --- | --- | --- |
| 1 | Home automation | Runs daily: Android app, shared API, web page, 3D view, access for AI agents. It gives the site its name | New page. Sources exist in `electro-context`, `home-automation` and `home-console` |
| 2 | Rovi | Active. Navigates and maps by itself | Add the web dashboard, the LCD monitor and the simulation |
| 3 | NFC Whale | Complete and recent | None. It is the model for the other pages |
| 4 | Home 3D | 91 stars, reworked in December 2026 | Rewrite the 2021 text, repair the demo link, join it with `web_three_interface` (53 stars) |
| 5 | Voronoi editor | 275 stars, the most popular repository | Lead with the live editor, shorten the theory, reduce 12 MB of pictures |
| 6 | Battery sensor tags | 96, 41 and 32 stars in three repositories | Join Simple Mesh tag and Thread tag into one story about own boards and their power use |
| 7 | UWB positioning | 22 stars, finished in 2022 | Keep the framework and the results, drop the software survey |

## Phases

1. **Repair.** Contact button, internal links, photo metadata, spelling. Add a check to CI that fails on a broken internal link, on a photo with metadata, and on an image over 1 MB.
2. **Home automation, home page, archive.** New page for the home automation system, short home page, retired pages moved to one of the two archives, forwarding for old addresses.
3. **Projects.** Join the sensor tags, update Rovi and Home 3D, shorten Voronoi and UWB.
4. **Notes and boards.** Zigbee field notes first. Thread becomes "how I integrated Thread at home". Then Zephyr, ESP-NOW and the Boards table.
5. **Media.** Smaller copies and the import step below.
6. **Layout.** Hand over to `astro-huge-doc`.

Each phase is reviewed on the local preview and published alone.

## Zigbee as field notes

The page stops explaining the standard. It answers questions that cost real time, with own captures and numbers:

- Why a battery valve ignores commands: it polls every 20 s, the coordinator keeps a frame for about 3 s, so one command arrives in about 15% of cases. Repeating every 3 s solved it.
- How to capture traffic with an nRF52840 dongle, and which filters find joins, polls and reports.
- Why a sensor goes silent: binding, reporting and rejoin, each with its trace.
- How a reading travels from the device to the chart.

The sources are in `electro-context/projects/home-automation`. Remove device addresses, network keys and host names before publishing.

## Media

GitHub Pages allows 1 GB for a published site. The last local build has 388 MB and contains every image several times: the original, the previews and a copy of `public/`. The repository history has 254 MB.

| Step | Measured effect |
| --- | --- |
| Still images as WebP, at most 2048 px | 247 MB to 31 MB |
| Animated GIF as animated WebP | 39 MB to 25 MB. A short video is smaller but needs engine support |
| Files without a reference found by name | 119 files, 25 MB. Check before removal |

Rules for new pictures:

1. **The original stays private** in Google Photos or Drive. The site never links to Google Photos, because those image addresses expire.
2. **An import step makes the web copy:** choose and download the photos, then one command turns them the right way up, removes location and camera data, resizes, converts and names them. The CI check is the safety net.
3. **About 10 to 15 pictures per project.** Each one shows a step or a result.
4. **Videos go to YouTube** and are embedded, as Rovi does.
5. **Move media out of Git only when needed.** When the built site passes 600 MB, use an object store with its own address. The smaller copies postpone that for years.

The import command needs one owner. Proposal: a small module in this repository with Sharp, so that a clone is enough to work.

## Layout

For `astro-huge-doc`:

- Fill the page width. At 1440 px the right quarter is empty, on a phone the cards leave a wide margin.
- Make the whole card a link. Remove the "Details..." button and the empty space above it.
- Keep long bullets inside the card.
- Show year and state on a card.
- Support short videos and forwarding addresses.

For this repository: photos instead of logos on cards, one sentence instead of feature bullets, no menu page without content.

## Open points

- **OP-1:** Show the documentation engine and the agent workbenches (`electro-context`, `cad-context`) as projects? `astro-examples` has 232 stars and `astro-big-doc` 66, but the site never mentions them. Proposal: one page "How this is made", after phase 2.
- **OP-2:** Rewrite the Git history after phase 5? It shrinks the clone, but every existing clone has to be replaced. Proposal: yes, once.
- **OP-3, decided 2026-12-19:** Roborock, Simple Mesh and Sound are history and go to the published archive. Matter, Home Assistant and MicroPython leave the website. Thread stays in a shorter form.
- **OP-4:** For `astro-huge-doc`: links inside a table are not counted, so every later link on that page shows the text of another link. Until it is fixed, use a list when a table would hold links.

## Exit checks

- The crawl finds no broken internal link, and every removed address forwards.
- The home page shows only the projects, and each has a photo, years and a state.
- No page presents retired work as current.
- No page only summarizes public documentation.
- No published photo has location data. The media are below 80 MB.
