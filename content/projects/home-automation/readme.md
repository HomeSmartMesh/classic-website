---
title: Home Automation
description: The system that runs my home. An Android app, a web page, a 3D view and AI agents share one API on a server at home.
order: 1
date: 2026-12-19T00:00:00+00:00
image: ./app/home-top.webp
tags: [Active, Android, Zigbee, MQTT]
features:
- Runs my home since 2018
- App, web page, 3D view and AI agents on one API
- Zigbee, Hue and Wi-Fi devices, no cloud needed
---
# Home Automation

**Open a window and the heating in that room stops. Close it and the heating comes back.** Most of the system works like that, without anyone touching a screen. When I do want to change something, there is an app.

# What it does

* **Heating:** pauses while a window is open, and can set the whole home to Away.
* **Light:** wall switches and buttons control the Hue lamps, also dimmed and in groups.
* **Bathroom fan:** follows the light and the humidity.
* **Standby power:** a button switches the PC socket on. After seven minutes below 10 W it switches itself off.
* **Health:** shows batteries to replace, sensors that went silent and radiators that are warm for no reason.

# The Android app

:image[]{src="./app/home-top.webp" alt="Home tab of the app: weather, Away and All lights off, balcony and living room, with the living room opened to show its humidity over 24 hours" width="340"}

Every room has one line. Opening it shows the last 24 hours: humidity, temperature, when the valve was open and when a window was open.

The app has the rooms, heating, lights and sockets. It also tells me which battery is empty and which sensor went silent.

:button[]{label="All screens of the app" link="/projects/home-automation/android-app/"}

# The web app

:image[]{src="./home-webapp.webp" alt="Web page with four rooms, each with humidity, temperature, a slider for the target and a ring for the heating demand" width="480"}

The web app is older and runs in any browser. Each room is a slider for the target temperature, and the ring shows how hard the radiator works.

:image[]{src="./web-temperatures.webp" alt="Web app with temperature charts of balcony, hallway and living room" width="640"}

It also shows the charts that Grafana draws from the stored measurements.

# How it fits together

:image[]{src="./how-it-fits.svg" alt="App, web page, 3D view and AI agents use the API on the server, which also runs the rules and the history and talks to Zigbee, Hue and Wi-Fi devices" width="860"}

The app, the web page and the agents see the same state. A command counts as done when the device confirms it, not when it was sent.

:image[]{src="./home-3d.webp" alt="3D model of the rooms with lamps and radiators" width="600"}

The [3D view](/web/home3d/) shows the lamps where they really are.

# What goes wrong

A smart home sounds easy until the devices have a bad day. Some things I did not expect:

* **A radiator valve heats on its own.** The Eurotronic Spirit can report "closed" while the radiator is hot, also when nobody is home.
* **A valve disappears without notice.** Its display looks normal, but its radio is off. Only taking out the batteries helped.
* **A sensor changes its parent.** You pair it next to a good socket, and later it talks through a weak one in another room.
* **A sent command may never arrive.** The new Shelly valve sleeps and listens only every 20 seconds. A single command got through in about 15% of the tries.

The living room now has the Shelly, the other rooms still have the Spirit. What I measured and what helped is on its own page, and it keeps growing.

## Batteries, a story in five steps

1. **The coin cell says 100%.** Many Aqara sensors show 100% until they almost die. My PC button reported 100% on every single day of a year.
2. **The LED still blinks.** A window contact can blink at "100%" while the cell is too weak for the radio. It starts to join the network and never finishes. It looks like a broken sensor.
3. **So you buy a pack of coin cells.** A cell lasts for years, and so does the pack in the drawer. When you need one, the new and unopened cell is already weak.
4. **So you choose devices with AA or AAA and use rechargeable ones.** Classic NiMH cells have 1.2 V. The device expects 1.5 V and warns about a low battery from the first day.
5. **So you buy lithium cells with regulated 1.5 V.** Now the voltage is perfect, until the cell is empty. Nobody can read the remaining charge from it any more, and we are back at 100%.

What I do now: write down the day of each change, and watch how long a device has been silent. The age of the last message says more than the percentage.

:button[]{label="Real issues and what helped" link="/projects/home-automation/real-issues/"}

# How it got here

* **2018:** Python and Node.js scripts on a Raspberry Pi, sensors on my own radio network, [Simple Mesh](/archive/simple-mesh/)
* **2019:** [Home 3D](/web/home3d/), the rooms as a 3D model in the browser
* **2021:** Battery sensors with [Thread](/protocols/thread/)
* **2022:** First version of the web page that still runs today
* **2026:** One API for everything, the Android app, access for AI agents. Thread is retired, Zigbee took over

The old page about the Raspberry Pi system is in the archive: [Raspi IoT](/archive/raspi-iot/).

# Gallery

```yaml gallery
- app/home.webp
- app/room-history.webp
- app/heating-room.webp
- app/lights.webp
- app/retro-curve.webp
- app/socket-chart.webp
- app/health.webp
- app/batteries.webp
- app/services.webp
- home-webapp.webp
- web-temperatures.webp
- home-3d.webp
```

# Code

:button[]{label="Server, API and rules" link="https://github.com/HomeSmartMesh/home-automation" icon="github"}
:button[]{label="Android app" link="https://github.com/HomeSmartMesh/home-console" icon="github"}
:button[]{label="Web page" link="https://github.com/MicroWebStacks/astro-home-control" icon="github"}
:button[]{label="3D view" link="https://github.com/HomeSmartMesh/smart_home_3d_webapp" icon="github"}

Questions and ideas are welcome in the [discussions](https://github.com/HomeSmartMesh/home-automation/discussions).
