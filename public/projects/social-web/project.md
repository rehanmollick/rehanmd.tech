---
title: SocialWeb
date: 2026-04-13
dateDisplay: April 2026
stationName: Social Graph Terminal
context: null
liveUrl: null
repoUrl: https://github.com/rehanmollick/SocialWeb
description: >-
  Your social graph as memory. Drop a thought ("coffee with Sarah and Mike,
  talked about climbing"), Claude Haiku extracts the people, and a d3-force
  visualization grows. Everything persists in SQLite, locally, on your
  machine.
tags:
  - ai
  - personal-knowledge
  - graph
  - claude
techStack:
  - name: Next.js 16 + Bun
    reason: App Router for routes, Bun for dev-server speed.
  - name: Anthropic Claude Haiku
    reason: Cheap, fast extraction from raw thoughts. Regex stub falls back when no API key.
  - name: Drizzle ORM + SQLite
    reason: Local-first. Your social memory lives on your machine, not someone's cloud.
  - name: d3-force
    reason: Canvas force sim for the graph. Buckets anchor clusters by color.
  - name: TypeScript + Tailwind v4
    reason: Type-safe extractor pipeline. Tailwind for the canvas overlay UI.
slides:
  - { src: graph-view.webp, alt: "Social Web graph view — d3-force visualization of people and clusters" }
  - { src: thought-capture.webp, alt: "Thought capture input — drop a sentence, Claude extracts the people" }
---
