---
title: Freshet
date: 2026-06-02
dateDisplay: June 2026 · Ongoing
stationName: Freshet HQ
context: Startup · CTO · What I'm building right now
liveUrl: https://freshet.ai
repoUrl: null
featured: true
description: >-
  Flood and water risk infrastructure for the people who have to sign off on
  a site. Type a US address and Freshet pulls six live federal sources, runs
  them through real civil engineering math, and returns a 1 to 10 risk score,
  an interactive results page, and a downloadable Pre-Engineering Brief. It
  fills the gap between the free FEMA flood map, which is too coarse to act
  on, and a licensed PE study that runs $30k and takes weeks. Built for real
  estate investors on the web app and insurance carriers through the API.
  I'm CTO and own the whole build: the FastAPI backend, the eight versioned
  calculation engines, and the Next.js product.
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
  title: "freshet · screening pipeline"
  lines:
    - "$ freshet screen \"1000 Singleton Blvd, Dallas\""
    - "[00:02] geocoded · watershed via USGS NLDI"
    - "[00:09] 6 federal sources · FEMA · NID · NLD"
    - "[00:34] engines: SCS-CN · LP3 · Froehlich"
    - "[00:41] composite 7/10 · tier HIGH"
    - "[00:41] ! levee-protected parcel flagged"
    - "$ freshet brief --generate  # 11-page PE brief"
# Order is deliberate: the landing shot is edge-to-edge and states the product
# in one frame, so it reads at thumbnail size. The app screenshot is a centred
# modal with page margin around it, which shrinks badly on the card, so it sits
# second where the lightbox can do it justice.
slides:
  - { src: landing.webp, alt: "Freshet landing page: 'Watch the water rise', with a sample reading card scoring a Houston address 7 out of 10 High, and the headline figures of six federal sources, six engineering methods, and a roughly 45 second median screening." }
  - { src: screening-result.webp, alt: "Freshet screening result for 1000 Singleton Blvd, Dallas: composite 7 out of 10, High tier, PE escalation recommended. A levee-protected-property finding explains that FEMA maps the parcel Zone X only because of the Dallas Floodway Levees, alongside a FEMA-map-versus-Freshet comparison, the four weighted risk dimensions, and the co-pilot rail." }
  - { src: readings-gauge.webp, alt: "Readings panel listing the six federal sources with the values pulled from each: FEMA NFHL Zone AE, USGS gauge Q100, NOAA Atlas 14, USGS 3DEP freeboard, USACE NID dam distance, and the NWIS gauge, resolving into the four weighted dimensions on a staff-gauge scale." }
---
