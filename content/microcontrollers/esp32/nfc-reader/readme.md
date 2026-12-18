---
title: NFC Reader
description: ESP32-C3 with a PN532 reader that sends tag IDs over USB and Bluetooth
order: 2
date: 2026-12-18T00:00:00+00:00
image: ../../../projects/nfc-whale/gallery/06-first-tag-scan.jpg
tags: [ESP32-C3, NFC, Bluetooth]
features:
- PN532 over I2C
- NTAG215 and Topaz tags
- USB and Bluetooth LE
---

# NFC Reader

An ESP32-C3 reads NFC tags through a PN532 module and reports each tag that arrives or leaves. It is the electronics inside the [NFC Whale](/projects/nfc-whale/), a music toy that plays a song for each figurine.

:image[]{src="../../../projects/nfc-whale/gallery/06-first-tag-scan.jpg" alt="A tag held over the red PN532 board, with its ID on the small display of the ESP32-C3" width="640"}

:button[]{label="Reader firmware" link="https://github.com/ESP32Home/nfc-reader" icon="github"}
:button[]{label="Android app" link="https://github.com/ESP32Home/nfc-reader-android" icon="github"}

# Two versions

| Part | Manta, with display | Whale, with battery |
| --- | --- | --- |
| Board | ESP32-C3 0.42 OLED | ESP32-C3 SuperMini |
| Reader | PN532 NFC Module V3 | PN532 NFC Module V3 |
| Phone connection | USB | Bluetooth LE |
| Power | Phone, over USB | 2000 mAh LiPo with a USB-C charger and 5 V boost board |
| Firmware build | `esp32c3` | `esp32c3_supermini` |

# Wiring

Four wires connect the reader. Set the small switch on the PN532 to I2C, **1 ON and 2 OFF**, while the power is off.

| PN532 | Manta | Whale |
| --- | --- | --- |
| `GND` | `GND` | `GND` |
| `VCC` | `5V` | `3V3` |
| `SDA` | `GPIO0` | `GPIO4` |
| `SCL` | `GPIO1` | `GPIO3` |

:::Caution
PN532 modules differ. Before connecting SDA and SCL, check that both lines idle at 3.3 V. The ESP32-C3 pins are not made for 5 V.
:::

```yaml gallery
- ../../../projects/nfc-whale/gallery/02-first-wiring.jpg
- ../../../projects/nfc-whale/gallery/03-reader-i2c-switch.jpg
- ../../../projects/nfc-whale/gallery/17-battery-version-layout.jpg
```

The last photo is the first battery prototype. Its switch wiring was changed later, so please don't copy it.

# Tags

**NTAG215** is the tag to use, and the firmware scans for it by default. Topaz tags work too. The type is one command on the USB serial console at 115200 baud, and the reader remembers it.

| Command | Scans for |
| --- | --- |
| `mode typea` | NTAG215 and other Type A tags, the default |
| `mode jewel` | Topaz |
| `mode mixed` | Both |

Scanning for a single type skips the extra check in each cycle, so keep `mixed` for when both types are really in use.

# Build

```bash
pio run -e esp32c3_supermini -t upload
```

Open the serial console and send `status`. It answers with the scan mode and whether the reader is ready.

# See also

* [NFC Whale](/projects/nfc-whale/), the full project with the photo gallery
* [Whale enclosure](/3dprinting/nfc-whale/), the 3D printed case
* [ESP32-C3 0.42 OLED](/microcontrollers/esp32/c3-oled42/), the board of the manta
