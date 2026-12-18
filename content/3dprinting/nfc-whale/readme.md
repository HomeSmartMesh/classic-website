---
title: Whale Enclosure
description: A two-part printed whale that holds an NFC reader, an ESP32 and a battery
order: 1
date: 2026-12-18T00:00:00+00:00
image: ../../projects/nfc-whale/gallery/23-whale-closed.jpg
tags: [toy, electronics]
features:
- Two parts, three screws
- Designed in code
- 110 x 72 x 44 mm
---

# Whale Enclosure

The case of the [NFC Whale](/projects/nfc-whale/), a music toy that plays a song when a figurine stands on its back. It had to look like a whale, hold a battery and three boards, and stay easy to print.

:image[]{src="../../projects/nfc-whale/gallery/23-whale-closed.jpg" alt="The closed whale with its blue top and white belly" width="640"}

The parts are modelled in code rather than drawn by hand, so a new tail or a moved screw is a changed number and a new render. The cad-context workbench collects the tools for working this way.

:button[]{label="cad-context, the CAD workbench" link="https://github.com/VectorMind/cad-context" icon="github"}

# Finding the shape

It started with sketches of friendly shapes that fit in a hand. The sleepy whale won.

:image[]{src="./concept-sketches.webp" alt="Four concept sketches: sleepy whale, little bus, river turtle and cloud pebble" width="720"}

The tail took the most attempts. Size, thickness and width were compared side by side, and in the end the best one was copied straight from the sketch.

:image[]{src="./tail-sizes.webp" alt="Three tail sizes on the same whale body" width="720"}

:image[]{src="./tail-from-sketch.webp" alt="The sketch next to the whale with the tail copied from it and an earlier tail" width="720"}

The back is flat, about 53 x 40 mm, so that a figurine can stand on it right above the reader.

# Two parts

The blue top includes the tail and prints with its rim on the bed. The outside stays smooth. Almost all supports are hidden inside, with only a little under the tail. The white belly prints on its floor without supports.

:image[]{src="./two-parts.webp" alt="The whale assembled, exploded, cut open with its supports, and the top seen from below" width="720"}

# Fitting everything inside

The belly carries every component: the charger in the nose, the battery in the middle, the ESP32 standing upright near the tail, and the reader on top, close to the figurine.

:image[]{src="./sections.webp" alt="Sections through the whale showing the charger, battery, ESP32 and reader" width="720"}

The first belly held the reader on thin guides, and the print failed there every time. One solid tower joined to the wall replaced them.

:image[]{src="./belly-holders.webp" alt="The belly with its holders, from below, with the battery and boards, and with the reader on its tower" width="720"}

# Closing it

Three M3 screws go in from below into brass inserts pressed into the top. The switch and the screws stay out of sight under the belly.

```yaml gallery
- ../../projects/nfc-whale/gallery/20-whale-top-with-inserts.jpg
- ../../projects/nfc-whale/gallery/21-threaded-insert.jpg
- ../../projects/nfc-whale/gallery/22-whale-open.jpg
- ../../projects/nfc-whale/gallery/25-whale-belly-and-switch.jpg
```

# See also

* [NFC Whale](/projects/nfc-whale/), the full project with the photo gallery
* [NFC Reader](/microcontrollers/esp32/nfc-reader/), the electronics and firmware
