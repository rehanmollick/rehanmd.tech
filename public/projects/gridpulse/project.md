---
title: GridPulse
date: 2026-02-21
dateDisplay: February 2026
stationName: GridPulse Station
context: TVG Hackathon Spring 2026 — Built for Base Power
liveUrl: null
repoUrl: https://github.com/rehanmollick/gridpulse
description: >-
  Real-time battery dispatch command center for the Austin grid. Forecasts
  neighborhood demand spikes around UT sports events and tells Base Power's
  4,200 batteries exactly when and where to discharge. Backed by live ERCOT
  pricing and AI operator briefs.
tags:
  - hackathon
  - ai
  - energy
  - iot
techStack:
  - name: Next.js
    reason: SSR for the ERCOT pricing load, fast updates for the live dashboard.
  - name: Groq
    reason: Sub-200ms inference. OpenAI was too slow for live battery dispatch.
  - name: JavaScript
    reason: JS over TS for a 24hr hackathon. Speed beat type safety.
  - name: Python
    reason: Pipeline for ERCOT prices and the UT sports → demand-spike correlation.
slides:
  - { src: dashboard.webp, alt: "GridPulse dashboard — event analysis for a UT baseball game, Austin map with demand-surge heat, and operations overview" }
  - { src: dispatch.webp, alt: "Dispatch command center — AI-generated dispatch brief sending 410 batteries across four Austin ZIP codes" }
  - { src: log.webp, alt: "Dispatch log — confirmed command with battery count, revenue math, and live ERCOT pricing" }
---
