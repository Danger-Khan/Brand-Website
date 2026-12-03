---
title: "BLUEPRINT-REELS: 22+ Sensor Explainers & Storybooks in Pure Code"
realm: "Education"
summary: "How every Danger Khan video, music score, Blender turntable, and book-dragon animation is generated deterministically from code."
date: "2026-11-26"
readTime: "5 min read"
plateCode: "EDU-04"
featured: true
tags: ["Canvas 2D", "Blender", "Python", "TTS", "Creative Coding"]
---

Every frame of the **Danger Khan** intro, paper storybook, and **22+ sensor & microcontroller reels** is generated programmatically — no stock clips, no AI video generators.

## Inside the Pipeline (`tools/kit/make.py`)

- **Deterministic Visuals**: HTML5 `<canvas>` scenes (`hook`, `wiring`, `board`, `trilat`, `chirp`, `compass`, `mangapage`) rendered at 30 fps via Playwright, plus **Blender 4.5** turntables and **Manim**.
- **Synthesized Music & Foley**: Custom `numpy` arpeggios, chiptunes (`chiptune.py`), and music-box scores (`storyscore.py`) mixed with 37 custom electronics SFX (`relay_click`, `sonar_ping`, `modem_data_chirp`).
- **22 Uploaded Topics & Counting**: From `arduino`, `esp32`, `stm32`, and `stm8` to `bme`, `mpu-6050`, `mq-135`, `hc-sr04`, `lora`, `gps`, `gsm`, and `soil-moisture`, plus *"How a 3D Printer Actually Works"* long-form.
- **The Dragon Rule**: In every reel, the Nocturne dragon drifts calmly in the background and forms the progress bar (`DK.progress()`).
