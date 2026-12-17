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
# Captured running the app locally. The hackathon's Supabase project isn't
# connected, so these show the app's own built-in demo markets.
slides:
  - { src: markets.webp, alt: "FlightSense markets page with its demo markets: total markets, volume in SOL, high-risk and weather-alert counts, and resolved YES/NO markets on flights such as UA789 SFO to ORD being delayed 30+ minutes, each priced in cents." }
  - { src: at-risk.webp, alt: "FlightSense admin dashboard: market counts on and off chain, and four demo at-risk flights, each with its event type and calculated risk from 78% to 86%." }
  - { src: flight-detail.webp, alt: "FlightSense flight detail for demo market SW2847, DEN to PHX: 84% calculated delay risk, the YES and NO pools in SOL, and a 24-hour likelihood chart." }
---
