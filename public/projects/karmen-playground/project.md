---
title: Karmen Playground
date: 2026-03-21
dateDisplay: March 2026
stationName: Karmen Junction
context: Demo for YC Startup Karmen AI
liveUrl: https://karmen-playground.vercel.app/
repoUrl: https://github.com/rehanmollick/karmen-playground
featured: true
description: >-
  Construction scheduling assistant with LLM-powered timeline parsing and
  Monte Carlo risk analysis. Demo built for YC startup Karmen AI. The GPU
  backend is scale-to-zero to avoid idle billing, so ping me to wake it up.
tags:
  - ai
  - construction-tech
  - yc-demo
  - monte-carlo
techStack:
  - name: Next.js (App Router)
    reason: Server components hide the API keys. Clean split between UI and API routes.
  - name: FastAPI
    reason: Python for the Monte Carlo sims. Async handles concurrent runs without blocking.
  - name: Gemini 2.5 Flash
    reason: Cheaper and faster than GPT-4 for parsing schedules in plain English.
  - name: TypeScript
    reason: Catches bugs in the scheduling state machine before they ship.
  - name: Tailwind CSS
    reason: Fast iteration on the dashboard UI.
slides:
  - { src: hero.webp, alt: "Karmen Sample Demo — hero screen with CPM chart and project picker" }
  - { src: schedule.webp, alt: "Schedule builder — Gantt timeline with AI chat assistant docked alongside" }
  - { src: risk.webp, alt: "Risk analysis — Monte Carlo finish-date estimates (P50 / P80 / P95) and per-task risk drivers" }
---
