---
title: "Dust Monitor: DSM501A + ESP32-C3 + Wi-Fi Dashboard & APK"
realm: "Engineering"
summary: "Full-stack particulate monitor with 5V-to-3.3V resistor dividers, ESP32-C3 hotspot UI, native Android APK, and double-sided DIY PCB."
date: "2026-11-18"
readTime: "6 min read"
plateCode: "HW-02"
featured: true
tags: ["ESP32-C3", "DSM501A", "Android APK", "PCB", "IoT"]
diagram: "projects/dust-monitor-wiring.png"
diagramCaption: "DSM501A + ESP32-C3 SuperMini Wiring & LiPo Power Diagram"
---

**Dust Monitor** is an end-to-end air particulate instrument built around a **Shinyei DSM501A** dust sensor and an **ESP32-C3 SuperMini**.

## Full-Stack Hardware to Mobile

1. **Sensor & Level Shifting**: The DSM501A outputs `~4.3 V` PWM pulse signals (`Vout2 > 1 µm` and `Vout1 > 2.5 µm`). A `10 kΩ / 20 kΩ` resistor divider steps those down safely to `~2.9 V` for the ESP32-C3's `3.3 V` GPIOs.
2. **Power & Battery Path**: Optional `LiPo → TP4056 → MT3608 (5.0 V boost)` power stage with a `100 kΩ / 100 kΩ` voltage divider on `GPIO4` for live battery telemetry.
3. **Single-Source Dashboard**: The ESP32-C3 spins up a local Wi-Fi AP (`DustSensor-ESP32`) serving `web/index.html` — the exact same UI wrapped inside `DustMonitor.apk` for Android.
4. **Custom Double-Sided PCB**: Routed with toner-transfer etch PDF generation (`0.8 mm` traces, `0.4 mm` clearance) and optional `16×2 I2C LCD` via BSS138 level shifter.
