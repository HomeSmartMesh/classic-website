---
title: NFC Whale
description: A wireless music toy for a small child. Put a figurine on the whale and the phone plays its song.
order: 1
date: 2026-12-18T00:00:00+00:00
image: ./gallery/26-owl-on-the-whale.jpg
tags: [ESP32, NFC, 3D Printing]
features:
- Each figurine plays its own song
- Battery powered, Bluetooth to an Android phone
- 3D printed whale, 110 mm long
---
# Related

* [Electronics and firmware](/microcontrollers/esp32/nfc-reader/): the boards, the wiring and the tag settings
* [Whale enclosure](/3dprinting/nfc-whale/): from the sketch to the printed parts

:button[]{label="Reader firmware" link="https://github.com/ESP32Home/nfc-reader" icon="github"}
:button[]{label="Android app" link="https://github.com/ESP32Home/nfc-reader-android" icon="github"}

# NFC Whale

**Put the owl on the whale and its song starts.** Take another figurine and the song changes. There are no buttons and no menus, so a small child can choose the music alone.

:image[]{src="./gallery/26-owl-on-the-whale.jpg" alt="A printed blue owl standing on the flat back of a blue whale with a white belly" width="640"}

# How it works

Each figurine has a small NFC tag, and the tag only holds an ID. The whale reads the ID and sends it to the phone, where an Android app plays the matching song. The songs are stored on the phone, so it also works offline.

:image[]{src="./how-it-works.svg" alt="The figurine's tag gives its ID to the whale, the whale sends it over Bluetooth to the phone, and the phone plays the song" width="720"}

The tags are **NTAG215** stickers, cheap and easy to find. A new song needs no change to the tag or the whale, only a new assignment for the app.

# First a manta

The first version was a flat manta ray with a small display, connected to the phone by USB. It proved the idea: a tag on its back, a sound from the phone.

:image[]{src="./gallery/10-manta-and-tags.jpg" alt="The blue manta with its display lit, next to round NFC tags" width="640"}

The cable was the weak point. A toy that moves around the floor should not be tied to a phone.

# Then a whale

The second version added a battery, a charger, a switch and Bluetooth. The parts first went into a plain box to check that everything fits, then the box became a whale.

:image[]{src="./gallery/19-box-manta-and-whale.jpg" alt="The test box with the electronics, the manta and the first whale top side by side" width="640"}

The white belly holds all the electronics. The blue top closes over it with three screws from below.

:image[]{src="./gallery/22-whale-open.jpg" alt="The open whale: battery, charger, ESP32 and red NFC reader in the white belly, with the blue top beside it" width="640"}

And the test that counts:

:image[]{src="./gallery/27-child-playing.jpg" alt="A child's hand putting a figurine on the whale, with the phone playing next to it" width="640"}


# Gallery

```yaml gallery
- ./gallery/01-parts.jpg
- ./gallery/02-first-wiring.jpg
- ./gallery/03-reader-i2c-switch.jpg
- ./gallery/04-boards-from-behind.jpg
- ./gallery/05-tag-id-on-display.jpg
- ./gallery/06-first-tag-scan.jpg
- ./gallery/07-measuring-for-the-case.jpg
- ./gallery/08-compact-arrangement.jpg
- ./gallery/09-manta-open.jpg
- ./gallery/10-manta-and-tags.jpg
- ./gallery/11-manta-from-below.jpg
- ./gallery/12-manta-with-phone.jpg
- ./gallery/13-first-figurine-on-manta.jpg
- ./gallery/14-manta-figurines-and-phone.jpg
- ./gallery/15-battery-version-parts.jpg
- ./gallery/16-battery-version-harness.jpg
- ./gallery/17-battery-version-layout.jpg
- ./gallery/18-winged-switch.jpg
- ./gallery/19-box-manta-and-whale.jpg
- ./gallery/20-whale-top-with-inserts.jpg
- ./gallery/21-threaded-insert.jpg
- ./gallery/22-whale-open.jpg
- ./gallery/23-whale-closed.jpg
- ./gallery/24-whale-usb-port.jpg
- ./gallery/25-whale-belly-and-switch.jpg
- ./gallery/26-owl-on-the-whale.jpg
- ./gallery/27-child-playing.jpg
- ./gallery/28-frog-on-the-whale.jpg
```
