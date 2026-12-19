---
title: Retro Light
description: Eight filament bulbs on a wooden beam, each with its own brightness. An STM32 cuts the mains wave, an ESP32 brings it into the home network.
order: 2
date: 2026-12-19T00:00:00+00:00
image: ./switched-on.webp
tags: [Active, STM32, ESP32, 3D Printing]
features:
- Eight bulbs, each dimmed on its own
- Works from the wall switch, without a server
- Brightness drawn as a curve in the app
---
# Retro Light

**Eight filament bulbs on a wooden beam, and each one has its own brightness.** I built it at the end of 2017. It is still in use, with its third generation of electronics.

:image[]{src="./switched-on.webp" alt="Eight glowing filament bulbs hanging at different heights from a dark wooden beam next to a bookshelf" width="720"}

A filament bulb is at its best when it is dim: you see the wire glow. So the light needs a good dimmer more than it needs power.

# How it works

:image[]{src="./chain.svg" alt="App, Home API, ESP32, STM32 and two dimmer boards in a row. The dimmer boards send the zero crossing back to the STM32 and drive eight bulbs" width="900"}

* The **STM32** (Blue Pill) does the timing. This must be exact, a hundred times per second for eight bulbs.
* The **ESP32** (M5 Atom Lite) knows Wi-Fi and MQTT and nothing about light. It passes text lines to the STM32 and back.
* Two ready-made **dimmer boards** with four channels each separate the electronics from the mains.

## Cutting the wave

:image[]{src="./phase.svg" alt="Three half waves of the mains. Dim: only the last 1.5 milliseconds are used. Half the time: the last 5 milliseconds. Bright: almost all of it" width="860"}

The dimmer board reports each zero crossing of the mains. From there the STM32 waits, then switches the bulb on. The mains itself switches it off at the next crossing. Waiting longer makes it dimmer.

All eight waits run in the timers of the chip, not in a software loop. That keeps the light steady when a message arrives.

:image[]{src="./mains-and-sync.webp" alt="Oscilloscope picture with the sine wave of the mains in green and the square sync signal of the dimmer board in yellow" width="720"}

Measured in 2017: the mains in green and the sync signal in yellow. The signal has some jitter. Close to the limits of the wave this can make a bulb flash, so the firmware stays away from both ends.

## Dim first, then bright

After the wall switch, the STM32 starts all bulbs dim on its own. When the server sees the light, it makes it brighter. If the server is down, there is still light, only less.

# One curve for eight bulbs

:image[]{src="../home-automation/app/retro-curve.webp" alt="Brightness curve in the app with three yellow points for left edge, center and right edge, and a preview strip below" width="380"}

Eight sliders would be a mixing desk, not a lamp. In the [Android app](/projects/home-automation/android-app/) I drag the left and the right end, and a point in the middle if I want one. The server calculates the eight values between them. A single slider dims the whole shape.

The lamp was off when I made this screenshot, so the curve is an example.

# How it was built

:image[]{src="./first-test.webp" alt="Test setup on a desk with four clear bulbs, a yellow dimmer board and an STM32 on a green board" width="640"}

December 2017, the first light on the desk. The first version had no Wi-Fi. It used my own radio network, [Simple Mesh](/archive/simple-mesh/), and a small board of mine that carries the STM32 and the radio.

:image[]{src="./electronics.webp" alt="All boards in one long row: two dimmer boards, the relay, the radio board and the STM32" width="640"}

Everything has to disappear on top of the beam, so the boards are in one long row.

:image[]{src="./mobile-flasher.webp" alt="Raspberry Pi with a touch screen, a power bank and a programmer for the STM32" width="640"}

The beam hangs high, and the lamp had no update over the air. So the computer went to the lamp: a Raspberry Pi with a touch screen, a power bank and a programmer.

:image[]{src="./cables.webp" alt="Twisted brown cables with printed holders on a metal rail" width="640"}

Printed holders keep the cable of each bulb and its connector on the rail.

# Three generations

* **2017:** STM32 with a radio of my own network, controlled by the wall switch, a small beacon or MQTT
* **2020 to 2021:** new firmware with text commands, and an ESP32 for Wi-Fi instead of the radio
* **2026:** the curve in the app, and a check that the STM32 really has the new values

One lesson from 2026: the address of the server was fixed in the ESP32. When the server moved, the light could not follow, and I had to take the ESP32 down and program it by USB. Now it has a name instead of a number.

# Pictures

```yaml gallery
- switched-on.webp
- first-evening.webp
- first-test.webp
- electronics.webp
- mains-and-sync.webp
- mobile-flasher.webp
- cables.webp
- printed-holders.webp
- holder-model.webp
```

:::note{title="Mains voltage"}
Half of this project is connected to the mains. It has a fuse, a relay and a real switch. Do not copy it unless you know how to work with that, and never measure it with a grounded oscilloscope without an isolated probe.
:::

:button[]{label="STM32 dimmer" link="https://github.com/STM32Libs/f103_serial_dimmer" icon="github"}
:button[]{label="ESP32 bridge" link="https://github.com/ESP32Home/mqtt_serial" icon="github"}
:button[]{label="Project log of 2017" link="https://hackaday.io/project/28678-stm32-bluepill-x8-edison-bulbs-with-nrf-and-mqtt" icon="new"}
