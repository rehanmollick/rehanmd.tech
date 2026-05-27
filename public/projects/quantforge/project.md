---
title: QuantForge
date: 2026-04-11
dateDisplay: April 2026
stationName: QuantForge Exchange
context: Momentum Genesis Yconic Buildathon — April 2026
liveUrl: https://frontend-gamma-ten-23.vercel.app
repoUrl: https://github.com/rehanmollick/mgyBuildathon
description: >-
  Trading strategy stress-tester. Describe a strategy in plain English; a
  six-agent AI pipeline parses it, imagines 200 synthetic market histories,
  and tells you whether your edge is real or just survivorship bias.
  Dashboard surfaces return, drawdown, Sharpe, and a narrated AI verdict.
tags:
  - hackathon
  - ai
  - quant
  - agents
  - buildathon
techStack:
  - name: Six-agent AI pipeline (Claude)
    reason: One agent per stage (parse, generate, backtest, analyze). Beats one giant prompt.
  - name: GBM + Kronos market generators
    reason: Two swappable models for synthetic price paths. Pipeline stays generator-agnostic.
  - name: FastAPI + Python (mypy strict)
    reason: Strict types and 80%+ test coverage. Quant math needs to be right.
  - name: Next.js + TypeScript (strict)
    reason: Live pipeline visualization. Strict TS so the Python ↔ JS contract can't drift.
  - name: Web Speech API / VibeVoice-1.5B
    reason: Browser TTS for the narrated verdict. Works even when the Colab GPU is asleep.
slides:
  - { label: "quantforge — strategy input" }
  - { label: "synthetic histories fan" }
  - { label: "overfitting percentile" }
  - { label: "evolve tab — strategy mutations" }
---
