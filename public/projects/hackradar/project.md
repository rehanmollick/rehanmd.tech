---
title: HackRadar
date: 2026-04-07
dateDisplay: April 2026
stationName: HackRadar Outpost
context: null
liveUrl: null
repoUrl: https://github.com/rehanmollick/HackRadar
description: >-
  Daily AI scraper that surfaces the best emerging hackathon ideas. A cron
  hits 25 sources, Gemini scores each one, and a top-15 digest lands in your
  inbox at 6 AM. V2 makes it interactive: rerun with a focus, ask follow-ups,
  catch broken scrapers.
tags:
  - ai
  - tooling
  - personal-tool
  - gemini
techStack:
  - name: GitHub Actions cron
    reason: Runs the daily scrape even when my laptop is off. Free for a 6 AM digest.
  - name: Gemini 2.5 Flash
    reason: Cheap bulk-scoring. V2 escalates the top finds to a better model.
  - name: FastAPI + SQLite (V2)
    reason: Local-first control surface. SQLite means it runs on your home PC.
  - name: Next.js frontend (V2)
    reason: Dashboard for filtering, rerunning, and drilling into a find.
  - name: pytest suite (88 tests)
    reason: V1 had 10/25 scrapers fail silently. Tests catch that now.
slides:
  - { label: "hackradar — daily digest email" }
  - { label: "v2 dashboard — top finds" }
  - { label: "follow-up chat on a find" }
---
