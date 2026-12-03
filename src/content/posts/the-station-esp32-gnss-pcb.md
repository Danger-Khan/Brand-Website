---
title: "The Station: ESP32-WROOM-32U Multi-Sensor & GNSS Field Board"
realm: "Engineering"
summary: "Custom PCB schematic uniting U-BLOX NEO-M8T GNSS, SGP30 VOC/eCO2, MPL3115A2 altimeter, MPU-6500 IMU, and QMC6309 compass."
date: "2026-08-09"
readTime: "5 min read"
plateCode: "HW-01"
featured: true
tags: ["ESP32", "GNSS", "PCB", "Sensors", "Hardware"]
diagram: "projects/esp32-station.png"
diagramCaption: "The Station — ESP32-WROOM-32U + NEO-M8T GNSS Schematic"
---

**The Station** (`ProPrj_The Station`) is a custom multi-sensor telemetry board designed around the **ESP32-WROOM-32U-N8** for field weather, air quality, motion, and precision GNSS logging.

## Core Sensor & Subsystem Architecture

- **MCU & USB Bridge**: `ESP32-WROOM-32U-N8` paired with `CH340C`, USB Type-C, hardware reset/boot auto-program transistors (`S8050`), and `24AA32A` I2C EEPROM.
- **Spatial & Positioning**: `U-BLOX NEO-M8T-0` GNSS receiver with RF front-end filtering and backup battery rail.
- **Atmosphere & Environment**:
  - `Sensirion SGP30` — Indoor/field air quality (`TVOC` + `eCO2`)
  - `NXP MPL3115A2R1` — Precision barometric pressure & altitude
  - `TI LM35H` — Analog temperature sensing
- **Orientation & Magnetic Field**:
  - `TDK MPU-6500 / MPU-6050` — 6-axis accelerometer + gyroscope
  - `QST QMC6309` — 3-axis geomagnetic compass
  - `HAL3144` Hall-effect sensor + `GL5537` LDR + `HS96L01` OLED display

*Designed in ProtoFlow / KiCad footprints to bridge embedded hardware directly into GIS spatial telemetry.*
