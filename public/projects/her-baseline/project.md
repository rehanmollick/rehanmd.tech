---
title: Her Baseline
date: 2026-12-06
dateDisplay: December 2026
stationName: Baseline Clinic
context: 1st place · Hack the Waveform
liveUrl: null
repoUrl: https://github.com/rehanmollick/her-baseline
featured: true
description: >-
  Postpartum monitoring on the Sensor Bio band. It learns a new mother's own
  14-night baseline across five signals, notices when several drift together,
  asks her the right follow-up, and gets her to her care team early. Two apps
  on one pipeline: her phone and the care team's console. Built with a team
  of three. A hackathon demo, not a medical device.
tags:
  - hackathon
  - award-winner
  - health
  - wearables
  - signal-processing
techStack:
  - name: Python scoring engine
    reason: >-
      Each signal is scored against her own last 14 nights (median and MAD).
      A night only counts when several signals move together. Plain functions,
      so three real ground-truth nights run as regression tests.
  - name: Raw PPG pipeline (50 Hz)
    reason: >-
      Green, red and infrared from the band's raw export. Gates on wrist
      stillness, keeps shape-matched beats, and scores pulse-shape drift
      against earlier nights only, never later ones.
  - name: Sensor Bio REST API
    reason: >-
      Read-only client that refuses anything off the published spec. Data is
      pseudonymized before it is stored and the key never reaches a browser.
  - name: Next.js + SQLite
    reason: >-
      Her installable phone app and the care console share one ingest path.
      Real bands and simulated mothers go through exactly the same code.
  - name: Web Push + SSE
    reason: >-
      Check-ins reach her phone as push notifications, with an ntfy fallback.
      The console updates live when she answers.
  - name: Playwright + vitest + pytest
    reason: >-
      About 200 tests in CI, including auth boundaries, consent, and WCAG A/AA
      checks on every main screen.
# The demo video leads: it shows her phone and the care console side by side,
# which is the whole pitch in one frame. It's the repo's docs/demo.mp4 with the
# 3 s title card trimmed, so the 5 s plaque autoplay opens on the product.
# Phone screens are composited onto one 16:9 slide so they don't render as thin
# portrait strips.
slides:
  - { src: demo.mp4, poster: demo-poster.webp, alt: "40-second Her Baseline demo: her phone and her care team's console side by side over four simulated nights, as the band notices her breathing and heart rate drifting above her own baseline." }
  - { src: care-worklist.webp, alt: "Care console worklist: every mother in one of three tiers (Call now, Watch, On her baseline), with each flag's reason, status, and a list of real bands that haven't sent a night in over a day." }
  - { src: care-chart.webp, alt: "Patient chart: 'What the band saw' over her last three nights, then a check-in flag with every signal against her own 14-night baseline and how far off her usual it is." }
  - { src: app-screens.webp, alt: "Her app, three screens: 'On your baseline, nothing for you to do' on a normal day, 'Let's check in' when the band notices a change, and a keypad asking what her blood pressure cuff says." }
---
