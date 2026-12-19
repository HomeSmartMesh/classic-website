# Survey, 2026-12-19

Based on all 77 content pages, a crawl of the live site, a request to each of its 460 external addresses, and the files in Git.

## Pages

**Keep** means only repairs. **Forward** means the page goes and its address leads to the named page.

The table shows the first assessment. The decisions made afterwards are in [plan.md](plan.md), mainly: nothing is deleted, and retired pages go to one of two archives.

| Page | Decision | Reason or what to save |
| --- | --- | --- |
| `home` | Rewrite | Essay from 2020 below the cards |
| `projects`, `projects/nfc-whale`, `3dprinting/nfc-whale`, `esp32/nfc-reader` | Keep | December 2026 |
| `robotics/rovi` with control board and power manager | Update | Good pictures and videos. Dashboard, LCD and simulation are missing |
| `robotics/rover` | Join into Rovi | Concept of 2019. Keep the simulation and motor videos as "before Rovi" |
| `robotics/roborock` | Open, OP-3 | Two dead links |
| `frameworks/raspi` | Forward to Home automation | 2,700 words on the state of 2021, 12 MB of pictures, 11 dead external links |
| `web/home-next`, `web/astro-home` | Forward to Home automation | The first is replaced, the second is one part of it |
| `web/home3d`, `web/web_three_interface` | Join | One project and the experiments that led to it |
| `web/voronoi` | Shorten | Valuable, but 12 MB |
| `frameworks/home_assistant` | Forward to Home automation | Links and plans from 2021. Not in use |
| `protocols/zigbee` | Rewrite | See plan |
| `frameworks/zephyr` | Shorten to a note | Keep tracing with SystemView, the interrupt table and Ozone. Installation is for version 2.3 |
| `frameworks/upython` | Remove | Build notes of 2021 |
| `protocols/matter` | Remove, or rewrite when a Matter device runs at home | Steps from before Matter 1.0 |
| `protocols/thread` | Shorten to a note | Keep the MQTT-SN sensor path and the sniffer setup. The border router steps are old |
| `protocols/simple_mesh`, `nrf52/simplemesh_sensortag`, `nrf52/thread_sensortag` | Join into Battery sensor tags | Own protocol, own boards, own power measurements |
| `protocols/ultrawideband`, `nrf52/dwm1001_dev`, `nrf52/dwm3001_cdk` | Shorten | Keep Mesh Position and the timing results |
| `nrf52/trick_tracker` | Keep as a small project | Own concept and schematic |
| `nrf52/usb_dongle`, `nrf52/uart_dongle` | Keep in Boards | Own cover and pogo adapter |
| `nrf53/thingy53` | Shorten | Keep the current measurement |
| `esp32/esp-now`, `esp32/esp-mesh` | Join into one note | Keep the result: all messages received directly, 25% through a Wi-Fi gateway |
| `esp32/timer-cam-ov36`, `ttgo-t-display`, `ttgo-t5-epaper`, `m5stack-atom`, `fire-beetle`, `wall-display`, `round-display`, `waveshare-s3-3.5`, `c3-oled42` | Keep in Boards | Own code or pictures |
| `esp32/c3-devkit-m1`, `esp32-c3-devkitm-1`, `esp32-s2-saola-1`, `d1-mini`, `m5-stick-v`, `m5stick-plus`, `thermostat-control`, `debugger`, `datasheets`, `software`, `riscv`, `stm32/*` | Forward to the Boards table | At most about 140 words, apart from copied logs. The first two are the same board |
| `other/sound` | Remove | Experiments of 2021 |
| `3dprinting/*` | Keep | Reduce the pictures |
| `frameworks`, `protocols`, `web`, `other` | Remove | Menu pages without content |

## Broken internal links

| Address | Linked from |
| --- | --- |
| `/smart_home_3d_webapp/` | `web/home3d`, the live demo |
| `/frameworks/raspi-iot` | `nrf52/thread_sensortag`, `nrf52/simplemesh_sensortag` |
| `/3dprinting/light-switch-cover/` | `frameworks/raspi` |
| `/docs/3dprinting/voronoi` | `web/voronoi` |
| `/applications/voronoi` | `3dprinting/voronoi` |
| `/frameworks/chip/`, `/docs/frameworks/chip/` | `frameworks/home_assistant`, `frameworks/zephyr` |
| `/networks/nrf/` | `esp32/esp-mesh`, `nrf52/simplemesh_sensortag` |
| `/networks/ultrawideband` | `nrf52/dwm1001_dev`, `nrf52/dwm3001_cdk` |
| `/microcontrollers/esp32/esp-mesh_wrapper/` | `esp32/esp-mesh` |
| `/data/tag_four_ping 2021.07.17 17-26-01.json.zip` | `protocols/ultrawideband`, spaces in the address |

## External links

33 addresses answer "not found". Ten of them point to folders that the `raspi` repository, now `home-automation`, no longer has. The contact button goes to `HomeSmartMesh/website/discussions`. The working address is `HomeSmartMesh/home-automation/discussions`.

Another 55 addresses, mostly Nordic, refuse automated requests. Check them by hand only on pages that stay.

## Heaviest pages

Size of the pictures a visitor loads when the whole page is viewed.

| Page | MB |
| --- | --- |
| `web/voronoi` | 11.8 |
| `frameworks/raspi` | 11.7 |
| `web/web_three_interface` | 8.8 |
| `web/home3d` | 5.9 |
| `protocols/simple_mesh` | 4.5 |
