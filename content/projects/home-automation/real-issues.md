---
title: Real Issues
description: What goes wrong in a smart home that has been running for years. Valves, Zigbee parents, sleeping devices and wrong readings.
order: 2
date: 2026-12-19T00:00:00+00:00
tags: [Active, Zigbee, Heating]
features:
- Radiator valves that heat on their own
- Devices that vanish without notice
- What I measured and what helped
---
# Real Issues

You buy a radiator valve, pair it, and the home is smart. Then you come back from a trip and the radiator is hot.

This page collects what really went wrong here, what I measured and what helped. I add to it when the next thing breaks. Last change: December 2026.

# Radiator valves

## Eurotronic Spirit: heats when nobody asked

The valve reports a low target or even a closed valve, and the radiator gets hot. It can happen while you are away, and nobody is there to notice.

Over one year, the bedroom radiator jumped up 54 times while its valve reported no need for heat. It reached 35 to 46 °C.

One reason I could measure: when the valve is almost closed, it accepts the command "close" and confirms it, but the motor does not move.

**What helped**

* Open the valve fully, then close it. The motor has to run the whole way and reaches the stop.
* A separate sensor on the radiator. The valve cannot report a fault that it does not notice.
* A warning when the radiator is warmer than the room and the valve asks for no heat. The [app page](/projects/home-automation/android-app/#when-is-a-hot-radiator-a-fault) shows the rule.

## Eurotronic Spirit: gone without notice

On 17 December 2026 the office valve stopped talking in the middle of the day. Its display was normal and the buttons worked. Its last battery report said 95%.

A radio capture next to the valve showed its parent socket trying 40 times within 14 seconds, without one answer. The radio was dead and nothing on the valve said so. I do not know why it happened.

**What helped:** taking the batteries out and putting them back. It joined again by itself. Until then it kept its last target, and no command from outside could reach it.

## Shelly BLU TRV: the new one

It replaced the Spirit in the living room in December 2026. That is too short to say how reliable it is. The other four rooms still have the Spirit.

Its surprise was the sleep. To save battery it listens only every 20 seconds, but a message waits for it only about 3 seconds. A single command arrived in about 15% of the tries, and one took more than four minutes.

**What helped:** repeating the command every 3 seconds until the valve confirms. Now it takes 5 to 20 seconds.

It also has no window function over Zigbee. My server switches it off when a window opens and on again when it closes.

# Zigbee

## A device chooses its own parent

A battery device does not talk to the whole network. It talks to one parent, usually a socket with mains power. You can pair it right next to a good socket, but that choice does not last. Later it may pick another one, and nobody tells you.

Two examples from the network maps of my home:

* The **PC button** lies in the office, with sockets in the same room. Its parent was a socket in the living room, with a link quality of 33 of 255.
* The **sensor at the bedroom radiator** had a socket in the bedroom as parent. Two days later it was one in the hallway.

A device can stay with a bad parent for a long time. From outside it looks like an empty battery or a broken sensor.

**What helps**

* Look at the network map now and then, not only on the day of pairing.
* Pair it again through the socket you want, with joining open on that socket only. It is a new start, not a guarantee.
* Do not unplug sockets that work as parents. Their devices have to find a new one.

## The link quality is not what you think

The number next to a device in Zigbee2MQTT is the link quality of the **last hop** to the server. For a device behind a socket, that is the link of the socket.

In my home all devices behind the same socket show nearly the same number. The real link of a device to its parent is only in the network map.

## Paired is not complete

After pairing, a device describes what it can do. A battery sensor can fall asleep halfway. It then has a name in the list and a success message, but a window contact like this never reports the window.

**What helps:** open the window and check that the change arrives. Only that proves it.

## The last value is not a fresh value

Zigbee2MQTT sends all known values again with each new one. A temperature can be hours old and arrive with the battery level of this second. A dead sensor looks alive that way.

**What helps:** keep a time for each single value, and show its age.

# What I would tell a beginner

* **Check the result, not the command.** Measure the radiator, not the valve.
* **Silence is an error too.** A device that breaks does not send a message about it. Something else has to notice.

Something similar at home? Tell me in the [discussions](https://github.com/HomeSmartMesh/home-automation/discussions).
