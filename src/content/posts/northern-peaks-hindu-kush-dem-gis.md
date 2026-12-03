---
title: "Hindu Kush Contours: Terrain DEMs, GNSS & Spatial Thinking"
realm: "GIS"
summary: "Mapping the northern peaks of KPK — connecting SRTM elevation rasters, QGIS vector contours, and NEO-M8T field coordinates."
date: "2026-11-24"
readTime: "4 min read"
plateCode: "GIS-05"
featured: true
tags: ["GIS", "Hindu Kush", "QGIS", "DEM", "Topography"]
---

*"Draco nocturnus — of the northern peaks."* Grounded in **Peshawar and the Hindu Kush ranges of KPK**, Danger Khan treats geography as the foundation under both hardware and storytelling.

## Terrain-to-Web Pipeline

1. **Elevation Extraction**: Reproject regional DEM tiles (`EPSG:4326` → UTM Zone 42N/43N) and extract contour rings via `gdal_contour`.
2. **Slope & Hazard Context**: Combine aspect, slope steepness, and rainfall triggers — the same spatial intuition powering **Landslide Watch** inside *HSE Site Check*.
3. **Lightweight Vector Styling**: Simplify contour GeoJSON/SVG paths to a few kilobytes so static GitHub Pages maps load instantaneously over weak mobile connections.
4. **Nocturne Cartography**: Deep `#0A0F1F` terrain basins, `#2F7BFF` ridge lines, `#7CC4FF` frost rims, and `#E8B04A` summit beacons.
