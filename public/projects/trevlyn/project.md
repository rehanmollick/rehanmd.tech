---
title: Trevlyn
date: 2026-06-02
dateDisplay: June 2026 · Ongoing
stationName: Trevlyn HQ
context: Co-founder and CTO · Sole engineer
liveUrl: https://trevlyn.ai
repoUrl: null
featured: true
description: >-
  Type a US address, get a flood risk score built from six live federal
  datasets and real civil engineering math, plus a Pre-Engineering Brief.
  Sits between the free FEMA map and a $30k licensed study. For real estate
  investors and insurance carriers.
tags:
  - startup
  - civil-engineering
  - geospatial
  - fastapi
  - in-progress
techStack:
  - name: FastAPI + Celery
    reason: >-
      One screening fans out to six federal APIs and takes 30 to 60 seconds.
      Celery runs it off the request thread so the page can stream progress
      per source instead of hanging.
  - name: Python calc engines
    reason: >-
      SCS-CN, Log-Pearson III, and Froehlich ported from the published
      standards and unit tested against them. Versioned modules, because a
      licensed engineer has to be able to validate the math.
  - name: PostGIS on Supabase
    reason: >-
      Every hazard question is spatial: which dams, levees, and stream gauges
      sit within 16 km of this address. Postgres does that natively.
  - name: Next.js 15 (App Router)
    reason: >-
      The product surface. Results page, engine transparency views, and the
      co-pilot rails that explain a score in plain language.
  - name: WeasyPrint
    reason: >-
      The brief renders 1:1 on a real licensed engineer's study template, so
      it has to be a document engine, not a screenshot to PDF.
  - name: Clerk + Render
    reason: >-
      Auth and a Docker backend I did not want to hand roll while the product
      was still moving weekly.
# The panel is a fixed 16:9 box with overflow hidden, so lines must stay
# short enough not to wrap. ~7 lines is the ceiling.
terminal:
  title: "trevlyn · screening pipeline"
  lines:
    - "$ trevlyn screen \"1000 Singleton Blvd, Dallas\""
    - "[00:02] geocoded · watershed via USGS NLDI"
    - "[00:09] 6 federal sources · FEMA · NID · NLD"
    - "[00:34] engines: SCS-CN · LP3 · Froehlich"
    - "[00:41] composite 7/10 · tier HIGH"
    - "[00:41] ! levee-protected parcel flagged"
    - "$ trevlyn brief --generate  # Pre-Engineering Brief, PDF"
# Order is deliberate: the landing shot is edge-to-edge and states the product
# in one frame, so it reads at thumbnail size. The two cropped panels sit
# behind it where the lightbox can do them justice.
slides:
  - { src: landing.webp, alt: "Trevlyn landing page: 'Watch the water rise.' Type an address and Trevlyn pulls six federal datasets, runs standard civil-engineering methods and returns a sourced 1 to 10 screening score. A sample reading scores a Houston address 7 out of 10, High, PE escalation recommended." }
  - { src: readings-gauge.webp, alt: "Trevlyn readings panel: six federal sources (FEMA NFHL, USGS gauge record, NOAA Atlas 14, USGS 3DEP, USACE NID, USGS NWIS) feed a staff gauge that settles at 7.0, flood stage, High, with terrain, floodplain, hydrologic and infrastructure scores beside it." }
  - { src: score-breakdown.webp, alt: "Trevlyn score breakdown: a composite 7 out of 10 split into four weighted dimensions, next to key findings that each cite the federal source they came from." }
---
