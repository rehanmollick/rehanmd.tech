---
title: NeuroDesign
date: 2026-04-04
dateDisplay: April 2026
stationName: NeuroDesign Lab
context: Won 'Most Creative' Track — Claude Builder Club Hackathon at UT Austin
liveUrl: https://neurodesign-v2.vercel.app/
repoUrl: https://github.com/rehanmollick/NeuroDesignV2
description: >-
  Neuroscience-backed A/B testing for designers. Upload two images, see how
  the human brain actually responds to each, and get AI recommendations
  grounded in real fMRI data instead of guesswork. V2 is a ground-up rewrite
  with multimodal AI and a neuroscience RAG advisor.
tags:
  - hackathon
  - award-winner
  - ai
  - neuroscience
  - multimodal
techStack:
  - name: Meta TRIBE v2 (fMRI prediction)
    reason: Predicts ~20k cortical activations per image on a T4 GPU. The whole project rides on this.
  - name: Gemini 2.5 Flash (multimodal)
    reason: Sees both designs and the brain data, writes the verdict. Multimodal upgrade from V1.
  - name: Custom neuroscience RAG
    reason: Region descriptions come from a curated knowledge base, not hallucinations.
  - name: Three.js / fsaverage5 mesh
    reason: Interactive 3D brain heatmap with 74 named regions.
  - name: Modal (serverless GPU)
    reason: Scale-to-zero T4 inference. V1 burned cash on an idle warm container.
  - name: Next.js + FastAPI
    reason: Streams results in stages instead of one long block.
slides:
  - { src: hero.webp, alt: "NeuroDesign landing — interactive 3D brain, powered by Meta's TRIBE v2 fMRI model and Gemini 2.5 Flash" }
  - { src: comparison.webp, alt: "Preset comparison — apple.com vs a cluttered store page, predicted fMRI heatmaps side by side" }
  - { src: verdict.webp, alt: "Neural verdict — Apple.com wins the comparison, with emotional-impact and visual-attention analysis" }
---
