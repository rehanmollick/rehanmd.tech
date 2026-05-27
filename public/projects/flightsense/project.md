---
title: FlightSense
date: 2026-01-24
dateDisplay: January 2026
stationName: FlightSense Terminal
context: HackTAMU 2026
liveUrl: null
repoUrl: https://github.com/rehanmollick/HackTamu26
description: >-
  Decentralized flight-delay prediction markets on Solana. Traders stake SOL
  on YES/NO outcomes using an ML disruption model. Targets the $33B annual
  flight-delay problem.
tags:
  - hackathon
  - web3
  - solana
  - ml
  - prediction-markets
techStack:
  - name: Solana
    reason: Cheap and fast. Ethereum fees would kill the UX for small bets.
  - name: TypeScript
    reason: Anchor's client SDK is TS. One language across the whole stack.
  - name: Next.js
    reason: SSR for market pages, fast updates for live odds.
  - name: Python
    reason: Trained the delay-probability model on FAA data. scikit-learn behind a small API.
  - name: Supabase
    reason: Postgres + realtime for live odds. Off-chain user state lives here.
slides:
  - { label: "flightsense — market view" }
  - { label: "stake flow" }
  - { label: "ml delay model" }
  - { label: "portfolio" }
---
