---
title: Orbit
date: 2025-10-22
dateDisplay: October 2025
stationName: Orbit Central
context: Texas Convergent Demo Day 2025 — Best Design Award
liveUrl: null
repoUrl: https://github.com/mek-github/iot-bt-orbit
description: >-
  Bluetooth-powered event networking app for UT students and recruiters at
  career fairs. Proximity-based discovery, an animated orbit visualization,
  and a real-time Firebase backend. Built for Texas Convergent Demo Day 2025.
tags:
  - mobile
  - ios
  - networking
  - firebase
  - team-build
  - award-winner
techStack:
  - name: React Native + Expo
    reason: One codebase, both platforms. Managed workflow kept us fast for demo day.
  - name: TypeScript
    reason: Catches refactors when the team's all touching the same screens.
  - name: Firebase (Firestore + Auth + Storage)
    reason: Realtime DB, auth, and storage in one service. Whole backend covered.
  - name: React Navigation
    reason: Stack and bottom tabs across all the screens.
  - name: React Native Animated API
    reason: Powers the orbit visualization. Native driver means no dropped frames.
  - name: Bluetooth-inspired proximity model
    reason: Simulates BLE behavior. Reliable in crowded venues without battery drain.
slides:
  - { src: beacon.webp, alt: "ESP32 BLE beacon beside the Orbit app discovering a UT Austin networking event nearby", fit: contain }
  - { src: welcome.webp, alt: "Orbit welcome screen — continue with LinkedIn or email", fit: contain }
  - { src: demo-day.webp, alt: "Presenting Orbit at Texas Convergent Demo Day 2025" }
---
