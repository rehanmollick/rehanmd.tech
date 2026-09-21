# rehanmd.tech — Project Summary

The single source of truth for this codebase. Read this first if you're picking up the project (new AI assistant, new dev, future-you in six months). Replaces the old `summary.md` / `summary2.md` handoff docs.

---

## 1. Who this site is for

**Md Rehan Mollick** — 18-year-old CS student at UT Austin, turning 19 on 2026-05-31. Lived in a string of places before landing in Texas:

| # | Stop | Region |
|---|---|---|
| 1 | Dhaka, Bangladesh | Origin (born here) |
| 2 | Tokyo, Japan | Lived here as a kid |
| 3 | Queens, NYC | First US home |
| 4 | Midland, Michigan | |
| 5 | Tampa, Florida | |
| 6 | Great Bend, Kansas | |
| 7 | Dallas, Texas | |
| 8 | Austin, Texas | Current home (78712, UT Austin CS) |

Contact: `rehanmollick07@gmail.com` (main), `rehanmollick07@utexas.edu` (school), [github.com/rehanmollick](https://github.com/rehanmollick), [linkedin.com/in/rehanmollick](https://www.linkedin.com/in/rehanmollick/).

## 2. What this site is

A personal portfolio targeting recruiters, hackathon judges, indie founders, and the broader CS community. It's a 3D-heavy, immersive, hand-crafted site that reads like a vintage atlas crossed with a metro transit map. The bet is that a memorable, opinionated portfolio differentiates more than a generic Next.js template would.

**Deployment status:** linked to a Vercel project (IDs live in the gitignored `.vercel/project.json`) but the latest code on `main` may not be live yet, and the **`rehanmd.tech` domain is not yet pointed at the project**. See section 9 below.

## 3. The aesthetic

**One sentence:** vintage transit-authority bulletin + atlas page + wheatpasted poster.

**Visual vocabulary:**
- Cream paper (`#f2e7d0`), rust orange (`#bf5700`, UT burnt orange), dark brown (`#0a0604`), red accents (`#9a1a1a` / `#e23b3b`), ink black (`#1a0f05`)
- Pixel font (`Press Start 2P`) for headlines, monospace (`JetBrains Mono`) for labels, Georgia serif for body, Helvetica for atlas pin chips
- Real-world artifact metaphors: tickets, stamps, station signs, perforated edges, masking tape, dashed rope lines, dotted leader lines
- Subway/transit-line as the layout metaphor for the projects section

**What it is NOT:** glassmorphism, gradients-on-everything, Apple-clean, generic SaaS dark mode. Don't reach for those defaults.

## 4. Tech stack

- **Next.js 15** app router + **React 19**
- **TypeScript 5.8** (strict)
- **Tailwind v4** (PostCSS plugin)
- **React Three Fiber 9** + `drei` + `postprocessing` (for the 3D hero scene)
- **gray-matter** (frontmatter parsing) + **next-mdx-remote** (dispatch rendering)
- **@vercel/analytics**

No state library, no router library, no auth, no DB. Static content + Markdown / MDX files + filesystem reads at build time.

## 5. Repo layout

```
src/
  app/
    layout.tsx                       Root layout, fonts, analytics
    page.tsx                         Homepage (composes all sections)
    blog/
      page.tsx                       Dispatches index (not currently routed)
      [slug]/page.tsx                Per-dispatch reader page
  components/
    about/                           About modal (the bulletin)
      AboutSection.tsx               Server: loads about.md
      AboutClient.tsx                Client wrapper, owns modal state
      EnvelopePoster.tsx             Hero-area poster that opens the modal
      BulletinModal.tsx              Modal shell
      BulletinHeader.tsx             Modal header bar
      BulletinBody.tsx               Main 2-col grid inside the modal
      BulletinSidebar.tsx            Widgets column (right side)
      BulletinAtlas.tsx              The 2-plate atlas spread (Asia + USA)
      BulletinAtlas.css              Scoped styles for the atlas
      atlasGeoData.ts                Embedded country + US state SVG paths
      BulletinPhotoStrip.tsx         4 polaroid photos
      BulletinFacts.tsx              Optional dark fact-strip (empty)
      BulletinFooter.tsx             Modal footer
    dispatches/
      DispatchesSection.tsx          Brick wall of paginated dispatch cards
      DispatchCard.tsx               Single card
      NewspaperReader.tsx            Modal reader styled like a newspaper
    line/                            "The Line" — projects as a metro line
      LineSection.tsx                Outer section
      LineHeading.tsx                Title + chip
      ArrivalsBoard.tsx              Live-time arrivals board
      MetroTrack.tsx                 The vertical line itself
      StationPlaque.tsx              Project card (station)
      StationMarker.tsx              Node + sign on the line
      PlaqueMedia.tsx                Image / video slide
      Terminus.tsx                   End-of-line marker
      next/
        LightboxAd.tsx               Backlit station ad panel at the top of the Line (what's next)
        copy.ts                      Its plain-English copy + contact links
        next.css                     Its scoped styles
      Lightbox.tsx                   Click a plaque image → fullscreen
    three/                           3D scene (R3F + postprocessing)
      HeroScene.tsx                  Wraps the Canvas + scene
      SubwayScene.tsx                Composes all 3D pieces
      TrainInterior.tsx              The subway-car interior
      TunnelEnvironment.tsx          Tunnel walls + ceiling
      TunnelLights.tsx               Animated overhead lights
      LEDTicker.tsx                  Marquee "Welcome / Glad you stopped by"
      DustParticles.tsx              Atmospheric dust
      PostProcessingEffects.tsx      Bloom, vignette, etc.
      PosterFrame.tsx                Wall-poster placeholder frame
      PosterLinksOverlay.tsx         Welcome popup with contact info
      SceneLoader.tsx                Loading state
    hero/
      BottomGlow.tsx                 Bottom fade-to-dark
      ScrollCue.tsx                  Animated scroll prompt
    layout/
      Nav.tsx                        Top nav
      Footer.tsx                     Bouncing "LET'S DO IT." + contact links
    icons/
      GithubIcon.tsx                 Custom inline SVG (lucide not used)
  lib/
    about.ts                         Loads + parses public/about/about.md
    mdx.ts                           Discovers + loads dispatches
    projects.ts                      Discovers + loads projects
  styles/
    globals.css                      Design tokens + all custom CSS

aboutEdit.md                         User's freeform draft pad, repo root — NOT in public/ (see workflow)

public/
  about/
    about.md                         Bulletin frontmatter (bio, widgets, etc.)
    one.png two.png 3.png four.png   Portrait photos (referenced from about.md)
    yc-ticket.png                    YC Startup School ticket stub
  projects/<id>/project.md           Each project's frontmatter + slides
  dispatches/<slug>/dispatch.mdx     Each blog post

YC.png                               (deleted; ticket lives in public/about/)
README.md                            Project intro + quickstart
Summary.md                           ← you are here
```

## 6. The page, top to bottom

1. **Hero (R3F)** — fullscreen subway interior, dust particles, animated tunnel lights, LED ticker, wheatpaste poster on the wall (clicking opens the welcome modal with contact info), scroll cue at the bottom.
2. **The Line** — vertical metro line laying out the projects as stations. Opens with a backlit station ad panel (`next/LightboxAd`) that says, in plain words, what's next: looking for a startup to join, freelance app work in progress, open to UGC video. Ticket buttons copy the email / open LinkedIn. The drawn line runs straight up into the panel's bottom edge (a zero-size `.line-anchor` inside the panel wrapper is the path's first point). Each project is a `StationPlaque` (card) with the line node in the middle column. Ends with a `Terminus`.
3. **Dispatches** — brick-wall corkboard. Up to 9 cards per wall, paginated. Each card opens a `NewspaperReader` modal with MDX content. A small orange "Read this too!" sticky callout points at the first dispatch with a hand-drawn looped arrow.
4. **About** — triggered from the wheatpaste poster (`EnvelopePoster`). An orange "TAP TO READ" placard sits on the poster. Clicking opens the `BulletinModal` — a vintage transit-authority bulletin laying out bio, philosophy, sidebar widgets, the atlas spread, photos, and a footer.
5. **Footer** — bouncing "LET'S DO IT." headline with staggered animation, contact links underneath (GitHub, LinkedIn, UT EMAIL, GMAIL — both emails copy to clipboard on click).

## 7. The about modal in detail

This is the most-iterated section. Final shape:

- **Header**: passenger-profile eyebrow, big pixel-font name, italic tagline
- **Main column (left)**: `About` paragraph + `How I Build` philosophy paragraph + `AFK` thesis paragraph
- **Sidebar (right)**: 4 stacked widget cards:
  - `◉ CURRENTLY WORKING ON`
  - `♫ NOW PLAYING` (with animated equalizer bars)
  - `▣ RECENT WIN`
  - (standalone below the win card) **YC Startup School 2026 ticket stub** — orange ticket image, tilted, pinned with amber tape
- **`BulletinAtlas`** (full-width below): two-plate atlas spread
  - Plate I (left, narrow): East Asia. Shows Dhaka and Tokyo with real country borders for CHINA/JAPAN/KOREA/INDIA, sea labels, route arcing from Dhaka to Tokyo to off-the-edge (suggesting the great-circle flight to NYC)
  - Plate II (right, wide): Continental USA. All 48 states with internal borders, Great Lakes visible as cream gaps with italic labels, route from Queens → Midland MI → Tampa FL → Great Bend KS → Dallas TX → Austin TX. Austin is the rust-colored terminus
  - Each route segment has built-in chevron arrows showing direction of travel
  - Each pin has a black dotted leader line to its compact L5-style label chip
  - Title: "All the places I've lived." Header meta: "≈ 13,500 MI / 3 COUNTRIES · 8 STOPS"
- **Photo strip**: 4 polaroid tiles (one.png, two.png, 3.png, four.png) with random rotations
- **Modal footer**: posted date stamp + station

## 8. What's been built (status: shippable)

| Section | State |
|---|---|
| 3D hero | Done. Subway interior, dust, lights, ticker all render. Postprocessing applied. |
| Wheatpaste poster + welcome modal | Done. Orange `TAP TO READ` placard. Emails copy to clipboard. |
| The Line (projects) | Done. All projects render as stations. No date under markers. No `ORANGE LINE` chip on cards. No legend. |
| Dispatches | Done. 1 dispatch live (`building-rehanmd-tech`). Brick wall + pagination + reader work. `Read this too!` callout points at it. |
| About modal | Done. New `BulletinAtlas` (real coastline + state borders, route with chevrons), 4 portrait photos, YC ticket stub. Currently-obsessed / shipped / free-time chip rows removed. |
| Footer | Done. Bouncing title, 4 contact links, emails copy to clipboard. |

## 9. What still needs work (ship checklist)

**Must do before going live:**

1. **Image optimization.** The 4 portrait photos + YC ticket in `public/about/` total ~26 MB raw PNG. Convert to WebP (and downsize the largest ones) — could cut to under 3 MB without visible loss. The about modal currently has a hard-load cost on slow connections. Easiest path: use `cwebp` (`brew install webp`) or a Node script with `sharp`.

2. **Add real images / videos to project cards.** Most `public/projects/<id>/project.md` files reference placeholder slides. Drop real screenshots / videos into each project folder and update the frontmatter `slides:` array. See an existing project's frontmatter for the slide shape.

3. **Verify the one dispatch.** `public/dispatches/building-rehanmd-tech/dispatch.mdx` is the only published dispatch. Read it end-to-end and confirm the date, sections list, and links are all current.

4. **Deploy the latest build to Vercel.** The project is already linked (see `.vercel/project.json`) but the most recent commits may not be deployed. The next chat session will have a Vercel MCP server attached — use that to deploy. Alternatively `vercel --prod` from the CLI works.

5. **Hook up the `rehanmd.tech` domain.** Add the domain to the Vercel project, then point the DNS at Vercel (A record `76.76.21.21` for the apex, or CNAME `cname.vercel-dns.com` for `www`). Vercel will issue the TLS cert automatically. Verify by hitting `https://rehanmd.tech` and confirming the latest build serves.

**Nice-to-haves (post-launch):**
- Atlas pin labels were hand-tuned in the design handoff. If you add a 9th stop, you'll need to add a pin in `BulletinAtlas.tsx` + Q-Bezier control points + a label `left/top%` (hand-eye, not algorithmic).
- The `BulletinAtlas` data (stops, routes, header copy) is hardcoded inside the component. To change the route's wording or add a stop, edit `BulletinAtlas.tsx` directly. No frontmatter pipeline for that data.
- `aboutEdit.md` workflow: user edits `aboutEdit.md` as a freeform dump pad, then says "polish my about" — the assistant cleans it and overwrites `about.md`. There's no automated sync, this is a manual workflow.
- Add more dispatches. The wall is built for 9 per page with pagination; you have 1.

## 10. Hard rules (apply to every AI assistant working here)

These are codified preferences. Treat them as non-negotiable.

1. **No em dashes.** Anywhere. Use a colon, period, parentheses, or middot. Apply to copy, atlas labels, dispatch text, anything.
2. **No `Co-Authored-By: Claude` trailers** on commits. The user's git history is his own.
3. **Commits in user voice** — short, direct, what + why. No AI-isms.
4. **Don't run `npm run build` while the dev server is running.** They share `.next/` and the build clobbers dev. Use `npx tsc --noEmit` for type checks.
5. **Slow down on commits.** Don't ship per-edit. Batch logical groups, ship periodically.
6. **Voice over correctness.** When polishing user copy, preserve "smth", "ykwim", "lowk", lowercase, typos that feel intentional. Don't make it sound like marketing.
7. **Terse responses.** End-of-turn summary is one or two sentences. The user reads the diff.
8. **Ask before destructive things** (force-push, rm -rf, deleting branches, etc.).

## 11. Common edit workflows

**To change about-modal copy:**
- Open `aboutEdit.md` (repo root — deliberately outside `public/` so it never ships), edit freely (typos, em dashes, run-ons all fine — it's a dump pad)
- Tell the assistant "polish my about"
- The assistant cleans it (strips em dashes, tightens voice) and overwrites `public/about/about.md`
- The site reads fresh from disk on each request — no rebuild needed in dev

**To add a project to the Line:**
- Create `public/projects/<new-id>/project.md` with the same frontmatter shape as existing files
- Drop screenshots / videos in the same folder
- That's it. `src/lib/projects.ts` discovers it automatically.

**To add a dispatch (blog post):**
- Create `public/dispatches/<slug>/dispatch.mdx`
- Frontmatter: `title`, `date`, `readMinutes`, `sections[]`, etc. (see `building-rehanmd-tech/dispatch.mdx` as the template)
- MDX body uses standard markdown + the custom components registered in `NewspaperReader.tsx` (notably `<Feature>` for highlighted sections)

**To change atlas content:**
- Edit `src/components/about/BulletinAtlas.tsx` directly. Stop data + route Q-Beziers + label positions are inline. No frontmatter pipeline.

## 12. Deploy

**Hosting:** Vercel. The project is already linked (`.vercel/project.json` holds the IDs). Once the GitHub repo is hooked up via the Vercel dashboard, pushes to `main` will auto-deploy. Right now you may need to do a one-time `vercel link` confirmation + a manual `vercel --prod` to push the first build, OR use the Vercel MCP server available in the next chat session.

**Domain:** `rehanmd.tech` is not yet pointed at the Vercel project. To finish:
1. In the Vercel dashboard for `rehanmd-tech`, add the domain `rehanmd.tech` (and optionally `www.rehanmd.tech`).
2. Update DNS at the registrar: A record `@` → `76.76.21.21` (Vercel's IP), CNAME `www` → `cname.vercel-dns.com`.
3. Wait for the cert to issue (usually under a minute). Confirm at https://rehanmd.tech.

**Local dev:** `npm install && npm run dev` → http://localhost:3000.
**Type-check:** `npx tsc --noEmit` (never `npm run build` while dev is up — they share `.next/`).

## 13. Recently completed cleanup pass

This summary itself replaced two older handoff docs (`summary.md`, `summary2.md`). Same cleanup pass also:

- Deleted dead atlas data + types from `src/lib/about.ts` (~135 lines)
- Deleted unused `cn()` utility + its `clsx` and `tailwind-merge` deps
- Deleted unused npm packages: `framer-motion`, `lucide-react`, `rehype-highlight`, `rehype-slug`, `remark-gfm`
- Deleted orphan asset files: root-level `YC.png` duplicate, unused `public/textures/cork-tile.jpg`, unused `public/textures/paper-noise.png`
- Removed empty `public/data/` directory (old world-map data files)
- Removed dead `TechItem` type alias and `BRANCHES` placeholder in `src/lib/projects.ts`

If you're picking the project up after a long pause, run `npx tsc --noEmit` first to confirm nothing rotted while you were away.
