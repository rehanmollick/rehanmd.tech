---
title: QuantForge
date: 2026-04-11
dateDisplay: April 2026
stationName: QuantForge Exchange
context: Momentum Genesis Yconic Buildathon · April 2026
liveUrl: https://frontend-gamma-ten-23.vercel.app
repoUrl: https://github.com/rehanmollick/quantforge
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
# Captured from the live site running the "MA crossover" preset.
slides:
  - { src: dashboard.webp, alt: "QuantForge results for a 50/200-day moving-average crossover: +32.6% real return, -14.0% max drawdown, Sharpe 1.62 and a 12% probability of ruin, with the real equity curve plotted against the envelope of 200 synthetic markets." }
  - { src: verdict.webp, alt: "QuantForge return, drawdown and Sharpe distributions across the 200 synthetic runs, a 78th-percentile overfitting score marked 'possibly overfit', Claude's one-paragraph analyst summary and the narrated verdict." }
  - { src: forge.webp, alt: "QuantForge's Forge screen: a plain-English strategy description, the Parse, Imagine, Test and Analyze pipeline steps all complete, and the Python strategy Claude generated from it." }
---
