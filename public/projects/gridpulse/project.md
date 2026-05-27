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
  - { label: "gridpulse — dispatch dashboard" }
  - { label: "ai operator brief" }
  - { label: "ercot pricing chart" }
  - { label: "dispatch command log" }
---
