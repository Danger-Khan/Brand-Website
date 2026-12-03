---
title: "Offline Field Apps: HSE Site Check & Dumper Ticket"
realm: "GIS"
summary: "Zero-internet Android & PWA tools built for Peshawar/KPK construction and landslide-prone sites using Ed25519 QR crypto and GPS checks."
date: "2026-11-20"
readTime: "5 min read"
plateCode: "APP-03"
featured: true
tags: ["Offline-First", "Landslide Watch", "Ed25519", "PWA", "Android"]
---

Remote engineering and mountain construction sites in Khyber Pakhtunkhwa (KPK) cannot depend on cell towers. Two dedicated field apps solve real operational risks **100% offline**:

## 1. HSE Site Check (`v1.1.0`)
- **Daily Photo PPE Roll Call**: Compresses and watermarks worker check-in photos (helmet, hi-vis, goggles, boots, earplugs) with name and timestamp.
- **9-Sign Landslide Watch**: Structured field checklist tracking weather, slope cracks, seepage, and bulging toes to suggest **Normal / Watch / Stop Work** states.
- **Zero-Server Portability**: Exports daily PDFs, WhatsApp-ready summaries, and full JSON/photo device backups as an installable PWA or Capacitor Android/iOS app.

## 2. Dumper Ticket (`Operator & Site Engineer`)
- **Cryptographic Airplane-Mode Ledger**: The Driver/Operator app creates a trip QR signed with an **Ed25519 private key**.
- **Site Engineer Verification**: Scans the QR offline with ML Kit, checks signature validity, trip age, GPS boundary rules, and one-time nonces, then issues sequential tickets (`STE-01`, `STE-02`...) with a signed receipt QR back to the driver.
- **Zero Internet Permissions**: Strictly blocks `INTERNET` and `AD_ID` permissions by design.
