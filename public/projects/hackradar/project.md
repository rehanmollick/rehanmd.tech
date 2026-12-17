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
terminal:
  title: "hackradar · daily cron"
  lines:
    - "$ hackradar run --daily"
    - "[06:00] cron fired · scraping 25 sources"
    - "[06:03] scoring finds with gemini-2.5-flash"
    - "[06:05] top 15 ranked · digest rendered"
    - "[06:05] ✓ delivered to inbox"
    - "[06:05] scraper health: 25/25 ok · 88 tests green"
    - "$ hackradar ask \"rerun with a focus on devtools\""
# Captured from the V2 dashboard running locally against a real scan
# database from April 2026 (scan #6: 1,377 items found, 641 scored).
slides:
  - { src: latest-scan.webp, alt: "HackRadar V2 dashboard, latest scan: 641 items scored from 1,377 raw across a two-month window, filterable by category, with the top find (microsoft/AgentRx) scored 10 out of 10 on use, innovation, niche and wow, and a plain-English breakdown of what the tech does." }
  - { src: find.webp, alt: "A second high-conviction HackRadar find, a benchmark for adversarial attacks on multimodal LLM moderation, with its scores, source, what the tech does, key capabilities and brainstormed hackathon directions." }
  - { src: source-health.webp, alt: "HackRadar source health: each of the 25 scrapers with its status, consecutive failures, total runs and last error, so a silently broken scraper shows up." }
---
