---
title: Android App
description: The app I use every day for heating, lights and sockets, and to see what needs attention in the sensor network.
order: 1
date: 2026-12-19T00:00:00+00:00
image: ./app/home-top.webp
tags: [Active, Android, Kotlin]
features:
- Every room with climate, light and history
- Health of every sensor, battery and service
- No account, no cloud
---
# Android App

**One app for the whole home.** Four tabs are for living here: Home, Heating, Lights and Sockets. Three screens at the bottom are for keeping it running: Health, Batteries and Services.

All screenshots are from my home on one evening in December.

# The app

:image[]{src="./app/room-history.webp" alt="Home tab with the living room opened: humidity, temperature, heating demand, door and windows over 24 hours" width="340"}

Every room has one line: temperature, humidity, window and light. Opening a room shows its last 24 hours.

All lanes share the same time axis, so cause and effect are above each other. Here the room cools down during the night, the valve opens in the morning, shown in red, and the temperature rises. When a window is open, its bar turns blue and the heating demand goes to zero.

# How it talks to the server

:image[]{src="./app/architecture.svg" alt="Android app and web app reach the Home API through an HTTPS gateway, agents through MCP. The API reaches Zigbee and Wi-Fi devices through the MQTT broker and Hue directly. Rules and history use the same broker" width="900"}

The app never talks to a device. It asks the **Home API**, like the web page and the AI agents, so all of them show the same state.

The rules run beside the API, not inside it. When the API stops, an open window still pauses the heating.

Every value carries its time. The dot next to a name is green only when the value is fresh.

## Sent is not done

Setting a temperature looks simple. This is what happens with a valve that sleeps:

:image[]{src="./app/command.svg" alt="The app sends 22 degrees once. The API saves it as pending. Zigbee2MQTT repeats it every three seconds until the valve wakes up and reports its new target. Then the app shows it as done" width="860"}

* **Only the valve can confirm.** Zigbee2MQTT shows the new target at once, before the valve has heard of it. The API waits for the valve's own report.
* **Each command has an ID.** If the phone asks again with the same ID, nothing is switched twice.
* **No late surprises.** A command without an answer ends as "not confirmed". It is never sent again hours later.

The app works only in the home network and trusts only my server. It stops asking when it is in the background.

# What the server watches

## How a device is judged

The app does not decide this. The Home API asks five questions, and the first "no" gives the answer.

:image[]{src="./app/health-logic.svg" alt="Five questions in order: is Zigbee2MQTT running, is the device in the network, did it describe itself, was a window contact heard within three hours, is every value on time" width="860"}

The last question is the useful one. If a device still talks but one value is missing, its radio and battery are fine, and it only needs its settings again. If it is silent, a new setting would never reach it.

## When is a hot radiator a fault

My Eurotronic valves sometimes report closed while the radiator is hot. So the valve alone cannot be trusted, and the API compares it with two other sensors.

:image[]{src="./app/radiator-logic.svg" alt="Valve, radiator sensor and room sensor feed a slow and a fast rule that raise the warning. Below, the five steps of a forced close" width="860"}

The fast rule exists because 45 minutes is often too late: many of these episodes last less than an hour. Its numbers come from one year of my own history.

More about this and other faults is on the page [Real Issues](/projects/home-automation/real-issues/).

# The panels

## Home

:image[]{src="./app/home.webp" alt="Home tab with outside weather, Away and All lights off, and one line for each of seven rooms" width="340"}

The first screen: the weather outside, two buttons for leaving the house, and all rooms. The colour of the thermometer shows warm or cool for that room, the drop shows dry or humid.

## Heating

:image[]{src="./app/heating-room.webp" alt="Heating tab with the living room opened: target slider, three presets and the state of three windows" width="340"}

The room temperature, the target, the metal temperature of the radiator and how far the valve is open. The radiator temperature is there because a valve can claim to be closed while the radiator is hot.

When a window pauses a room, the app says which window it is and for how long. **Heat anyway** ignores the window until it is closed. A sensor that went silent never blocks the heating.

## Lights

:image[]{src="./app/lights.webp" alt="Lights tab with the office opened: room brightness, single lamps and unavailable lamps" width="340"}

One switch per room, and each lamp inside. A lamp without power at the wall shows as unavailable instead of pretending to be off.

:image[]{src="./app/retro-curve.webp" alt="Brightness curve of the retro light with three points and a preview" width="340"}

The [Retro Light](/projects/retro-light/) has eight bulbs and one curve. I drag the points, and the server calculates the brightness of each bulb. The screenshot shows an example, the lamp was off.

## Sockets

:image[]{src="./app/socket-chart.webp" alt="Sockets tab with the washing machine opened: power over 24 hours and energy for a day, a month and a year" width="340"}

The peak of 2057 W is the washing machine heating its water. After that the motor hardly matters. Below are the totals for a day, a month and a year.

A pale switch can be seen but not touched. Nobody should switch off the freezer from the sofa.

## Health

:image[]{src="./app/health.webp" alt="Health screen with all Zigbee devices, their path through the network and the age of the last message" width="340"}

With more than 40 Zigbee devices, sooner or later one goes silent. This screen lists every Zigbee device with the socket it talks through, the link quality and the age of its last message.

The other tab, **Attention**, shows only devices with a problem. Most days it is empty.

:image[]{src="./app/health-device.webp" alt="Details of the balcony weather sensor: each value with its age and how often it should report" width="340"}

Each value has its own age and its own promise. This sensor should send the temperature at least once per hour. When a value is three times later than promised, the device needs attention.

### No old alarms

Warnings are never stored. They are calculated again from what the sensors say now, so a restart cannot bring back an old alarm.

## Batteries

:image[]{src="./app/batteries.webp" alt="Batteries screen with one light switch at 3 percent on top, then all other devices with their cell type" width="340"}

The weakest one is on top, with the cell type, so I know what to take out of the drawer. The server also watches the voltage. When it jumps up and stays there, somebody changed the battery, and the date is recorded without typing.

The percentage is only what the device reports. The light switch on top still says 3%, one day after I changed its battery.

## Services

:image[]{src="./app/services.webp" alt="Services screen with processor, memory and restarts of each program on the server" width="340"}

The programs on the server, with processor, memory and restarts, now and as a 24-hour average. When a light does not react, this tells whether to look at the lamp or at the server.

# All screens

```yaml gallery
- app/home.webp
- app/room-history.webp
- app/heating.webp
- app/heating-room.webp
- app/lights.webp
- app/retro-curve.webp
- app/sockets.webp
- app/socket-chart.webp
- app/health.webp
- app/health-device.webp
- app/batteries.webp
- app/battery-detail.webp
- app/battery-table.webp
- app/services.webp
```

:button[]{label="Source code" link="https://github.com/HomeSmartMesh/home-console" icon="github"}
