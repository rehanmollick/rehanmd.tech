# rehanmd.tech: Project Summary

The single source of truth for this codebase. Read this first if you're picking up the project (new AI assistant, new dev, future-you in six months). Replaces the old `summary.md` / `summary2.md` handoff docs.

---

## 1. Who this site is for

**Md Rehan Mollick**, 19, Software Engineer, CS @ UT Austin. Never show a graduation date anywhere on the site. Lived in a string of places before landing in Texas:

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

### Current work (as of December 2026)

The site states these facts and nothing beyond them. If something isn't listed here, ask instead of inventing it.

| Where | Role | What the site may say |
|---|---|---|
| BetterCampus (bettercampus.com) | Software Engineer, since Oct 2026 | Chrome extension used by 2M+ students. 60 PRs merged so far, across the whole product. No internal details. |
| IEX Devs (iexdevs.com) | Software Engineer | UT Austin student-run dev agency. Building a HIPAA-compliant mobile app for a health client. The client's name is confidential. |
| Trevlyn (trevlyn.ai) | Co-founder and CTO, sole engineer | Flood-risk score for any U.S. address from 6 federal datasets. Was called Freshet; the rename is done everywhere. |
| Freelance | Client work | Real-time Twitch chat-to-highlights tool: 1.5 s median latency, 1,000+ tests, an eval set that raised the LLM scorer's recall from 17% to 30%. No client name, no streamer names, no price, no link. |

Wins: 1st place, Hack the Waveform (Sensor Bio x Silicon Hills Project, Dec 4 to 6, 2026, team of three, for Her Baseline); Most Creative, Texas Claude Builder Club Hackathon; MLH Solana grant; Apple Swift Student Challenge; Best Design, Texas Convergent Demo Day.

Contact: `rehanmollick07@gmail.com` (main), `rehanmollick07@utexas.edu` (school), [github.com/rehanmollick](https://github.com/rehanmollick), [linkedin.com/in/rehanmollick](https://www.linkedin.com/in/rehanmollick/).

## 2. What this site is

A personal portfolio targeting recruiters, hackathon judges, indie founders, and the broader CS community. It's a 3D-heavy, immersive, hand-crafted site that reads like a vintage atlas crossed with a metro transit map. The bet is that a memorable, opinionated portfolio differentiates more than a generic Next.js template would.

**Deployment status:** live at https://rehanmd.tech. The GitHub repo is connected to the Vercel project `rehanmd-tech`, so every push to `main` builds and deploys production automatically. The folder is linked locally too (gitignored `.vercel/project.json`), so `vercel ls rehanmd-tech` shows deploy status. See section 12.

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
    line/                            "The Line": projects as a metro line
      LineSection.tsx                Outer section
      LineHeading.tsx                The heading, five ways (?top=1..5) + the matching ProjectsSign under the board
      top.css                        Styles for all five; materials are renders in public/line/
      swing.ts                       Pendulum physics for the hung headings
      fonts.ts                       Marker pen and rollsign gothic
      MetroTrack.tsx                 The vertical line itself
      StationPlaque.tsx              Project card (station)
      StationMarker.tsx              Node + sign on the line
      PlaqueMedia.tsx                Image / video slide
      Terminus.tsx                   End-of-line marker
      work/                          Work now and before, top of the Line (id="work"), five variants
        WorkSection.tsx              Picks the variant from ?work=a1|a2|a3|b|c (a = the pick, a1)
        WorkCase.tsx                 a1 case board (default): hand-placed wide + phone boards, groups told apart by what the string does
        twine.tsx                    a1's string: canvas-drawn three-ply twine with loops, pin wraps, fraying, run-out and twang
        WorkRoute.tsx                a2 route map: orange yarn as a metro route, Line station nodes + signs
        WorkHung.tsx                 a3 hung line: big prints on brass clips, swagged string, glass notice case, OPEN sign
        WorkPosters.tsx              b posters: wheatpasted bills, freelance as a tear-off flyer, past as old bills
        WorkDepartures.tsx           c departures: split-flap board + platform screen showing the selected front page
        WorkShared.tsx               Front-page slot, logo slot (monogram fallback), copy-email hook, line anchor
        yarn.tsx                     String engine for a2 and a3: measures [data-pin]/[data-card], sag + octilinear paths, yarn SVG, fit-to-column scaling
        work.css                     Shared slots, posters, departures
        pinboards.css                a1-a3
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
  archive/
    crt-tv/                          Retired CRT television (not imported anywhere; see its README)
  lib/
    about.ts                         Loads + parses public/about/about.md
    work.ts                          Reads public/work/<id>/work.md + logo/shot, splits current and past (server only: uses fs)
    workShared.ts                    Client-safe half: WorkItem type, WORK_EMAIL, LINKEDIN_URL, variant parsing + default
    mdx.ts                           Discovers + loads dispatches
    projects.ts                      Discovers + loads projects
  styles/
    globals.css                      Design tokens + all custom CSS

aboutEdit.md                         User's freeform draft pad, repo root: NOT in public/ (see workflow)

public/
  about/
    about.md                         Bulletin frontmatter (bio, widgets, etc.)
    one.webp two.webp 3.webp four.webp   Portrait photos (referenced from about.md)
    yc-ticket.webp                   YC Startup School ticket stub
  projects/<id>/project.md           Each project's frontmatter + slides
  dispatches/<slug>/dispatch.mdx     Each blog post

README.md                            Project intro + quickstart
Summary.md                           ← you are here
```

## 6. The page, top to bottom

Order in `src/app/page.tsx`: hero, About (the poster), Dispatches, The Line, footer.

1. **Hero (R3F)**: fullscreen subway interior, dust particles, animated tunnel lights, LED ticker, and the name poster on the wall (clicking opens the welcome popup with contact info), scroll cue at the bottom. The poster is a canvas texture in `PosterFrame.tsx`: drawn at 2x with big type (name, "Software Engineer", three links) and anisotropic filtering, because it sits at an angle and only covers ~330px of a desktop screen. Keep any new text on it that big.
2. **About**: the "WHO IS THIS GUY?" poster (`EnvelopePoster`) with an orange "TAP TO READ" placard. Clicking opens the `BulletinModal` (section 7).
3. **Dispatches**: brick-wall corkboard. Up to 9 cards per wall, paginated. With a single wall, the wall sizes itself to the rows it uses (480 / 640 / 760 px for 1 / 2 / 3 rows), a short row is centred, and the WALL n/n pager is hidden. After the posts sits a small newsprint slip, "The Platform Gazette · Issue Nº 02 · At the printers" (the number is posts + 1), so a short wall reads as a paper between issues. The orange "Read this too!" tag only appears once there are two or more dispatches; it anchors to the first card's lower-right corner. Each card opens a `NewspaperReader` modal with MDX content.
4. **The Line**: vertical metro line with the projects as stations. Opens with the work section (`line/work/`): now (BetterCampus, IEX Devs, Trevlyn, Freelance), then before (Perplexity, Texas Convergent), then a link to the full list on LinkedIn. Every role shows its site's front page and its logo, a link out, a role in a few words and at most one short line: LinkedIn carries the long versions. Freelance always reads as an invitation with a direct way to email (copy button + mailto) and has no picture. Five designs, switchable with `?work=`: a1 case board, a2 route map, a3 hung line (the three pinboards), b posters, c departures; `a` and no param give the default, a1 (`DEFAULT_WORK_VARIANT` in `workShared.ts`). a1 is two hand-placed boards (1120px, and 360px under 820px) scaled to the column; it shows up to three past roles, and falls back to a2 if there are ever more than two main current roles or two side ones. a2 and a3 measure their strings from the DOM (`yarn.tsx`). Phones: a1 stacks its groups down one string, a2 runs its route down the left edge newest first, a3 becomes swipe strips, posters a swipe strip, departures puts the screen above the board. The nav's WORK link scrolls here. Each variant renders the zero-size `.line-anchor` the drawn line starts from, 8px inside its bottom edge. Each project is a `StationPlaque` with the line node in the middle column. Ends with a `Terminus`.
5. **Footer**: bouncing "LET'S DO IT." headline with staggered animation, contact links underneath (GitHub, LinkedIn, UT EMAIL, GMAIL: both emails copy to clipboard on click).

**Station order**: `featured: true` projects first (newest first among them), then everything else newest first. Station numbers count down from the top. Currently featured: Her Baseline (12), Trevlyn (11), Karmen Playground (10). A new "newest" project needs `featured: true` to land on top.

## 7. The about modal in detail

This is the most-iterated section. Final shape:

- **Header**: passenger-profile eyebrow, big pixel-font name, italic tagline
- **Main column (left)**: `About` paragraph + `How I Build` philosophy paragraph + `AFK` thesis paragraph
- **Sidebar (right)**: 4 stacked widget cards:
  - (`◉ CURRENTLY WORKING ON` is off: the work section on the Line covers it. It still renders if about.md sets it.)
  - `♫ NOW PLAYING` (with animated equalizer bars). The user asked to keep the current song.
  - `▣ RECENT WIN`: 1st place, Hack the Waveform
  - (standalone below the win card) **YC Startup School 2026 ticket stub**: orange ticket image, tilted, pinned with amber tape
- **`BulletinAtlas`** (full-width below): two-plate atlas spread
  - Plate I (left, narrow): East Asia. Shows Dhaka and Tokyo with real country borders for CHINA/JAPAN/KOREA/INDIA, sea labels, route arcing from Dhaka to Tokyo to off-the-edge (suggesting the great-circle flight to NYC)
  - Plate II (right, wide): Continental USA. All 48 states with internal borders, Great Lakes visible as cream gaps with italic labels, route from Queens → Midland MI → Tampa FL → Great Bend KS → Dallas TX → Austin TX. Austin is the rust-colored terminus
  - Each route segment has built-in chevron arrows showing direction of travel
  - Each pin has a black dotted leader line to its compact L5-style label chip
  - Title: "All the places I've lived." Header meta: "≈ 13,500 MI / 3 COUNTRIES · 8 STOPS"
- **Photo strip**: 4 polaroid tiles (one.webp, two.webp, 3.webp, four.webp) with random rotations
- **WINS** (`BulletinFacts`, from `factsLabel` / `facts` in about.md): the five wins as rubber-stamp impressions on the paper. Write each as "Headline · issuer"; the part before the first " · " is stamped large.
- **Modal footer**: posted date (bump it whenever the bulletin changes) + VERIFIED STATIONMASTER stamp + station

## 8. What's been built (status: shippable)

| Section | State |
|---|---|
| 3D hero | Done. Subway interior, dust, lights, ticker all render. Postprocessing applied. |
| Wheatpaste poster + welcome modal | Done. Orange `TAP TO READ` placard. Emails copy to clipboard. |
| The Line (projects) | Done. 12 stations, newest is Her Baseline. The TV on top is the work section. |
| Dispatches | Done. 1 dispatch live (`building-rehanmd-tech`). Single-wall layout sizes to its content; `Read this too!` callout points at it. |
| About modal | Done. `BulletinAtlas`, 4 portrait photos, YC ticket stub, WINS stamps. Content current as of December 2026. |
| Footer | Done. Bouncing title, 4 contact links, emails copy to clipboard. |

## 9. What still needs work (ship checklist)

**Must do before going live:**

1. ~~Image optimization~~: done, everything in `public/about/` is WebP.

2. ~~Add real images to project cards~~: every station has slides now. Each project.md has a comment saying how its pictures were captured (live site, local run, emulator).

3. ~~Work section images~~: done. Every role in `public/work/` has its front page (`shot.webp`, 1440x900, captured from the live site) and its logo (taken from the company's own site; Trevlyn's is its favicon). Freelance has none on purpose.

4. **Verify the one dispatch.** (Read during the December 2026 refresh; nothing stale.) `public/dispatches/building-rehanmd-tech/dispatch.mdx` is the only published dispatch. Read it end-to-end and confirm the date, sections list, and links are all current.

4. ~~Deploy to Vercel~~ and ~~hook up the domain~~: done. Pushing `main` deploys; https://rehanmd.tech serves it.

**Nice-to-haves (post-launch):**
- Atlas pin labels were hand-tuned in the design handoff. If you add a 9th stop, you'll need to add a pin in `BulletinAtlas.tsx` + Q-Bezier control points + a label `left/top%` (hand-eye, not algorithmic).
- The `BulletinAtlas` data (stops, routes, header copy) is hardcoded inside the component. To change the route's wording or add a stop, edit `BulletinAtlas.tsx` directly. No frontmatter pipeline for that data.
- `aboutEdit.md` workflow: user edits `aboutEdit.md` as a freeform dump pad, then says "polish my about": the assistant cleans it and overwrites `about.md`. There's no automated sync, this is a manual workflow.
- Add more dispatches. The wall is built for 9 per page with pagination; you have 1.

## 10. Hard rules (apply to every AI assistant working here)

These are codified preferences. Treat them as non-negotiable.

1. **No em dashes.** Anywhere. Use a colon, period, parentheses, or middot. Apply to copy, atlas labels, dispatch text, anything.
2. **No `Co-Authored-By: Claude` trailers** on commits. The user's git history is his own.
3. **Commits in user voice**: short, direct, what + why. No AI-isms.
4. **Don't run `npm run build` while the dev server is running.** They share `.next/` and the build clobbers dev. Use `npx tsc --noEmit` for type checks.
5. **Slow down on commits.** Don't ship per-edit. Batch logical groups, ship periodically.
6. **Voice over correctness.** When polishing user copy, preserve "smth", "ykwim", "lowk", lowercase, typos that feel intentional. Don't make it sound like marketing.
7. **Terse responses.** End-of-turn summary is one or two sentences. The user reads the diff.
8. **Ask before destructive things** (force-push, rm -rf, deleting branches, etc.).

## 11. Common edit workflows

**To change about-modal copy:**
- Open `aboutEdit.md` (repo root: deliberately outside `public/` so it never ships), edit freely (typos, em dashes, run-ons all fine: it's a dump pad)
- Tell the assistant "polish my about"
- The assistant cleans it (strips em dashes, tightens voice) and overwrites `public/about/about.md`
- The site reads fresh from disk on each request: no rebuild needed in dev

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

**Hosting:** Vercel, project `rehanmd-tech` under `rehanmollicks-projects`. The GitHub repo is connected, so **pushing to `main` deploys production**. No manual step. `vercel ls rehanmd-tech` shows the build queue; `vercel --prod` from this folder works as a manual fallback (builds remotely, so it's safe with the dev server up).

**Domain:** `rehanmd.tech` is on the project and serving. DNS is at the registrar's nameservers (`*.orderbox-dns.com`) with `A @ -> 76.76.21.21` and `CNAME www -> cname.vercel-dns.com`. Vercel would rather host the zone itself (`ns1/ns2.vercel-dns.com`); switching nameservers at the registrar is the fix if the domain ever shows intermittent NXDOMAIN.

**Previews:** push any other branch and Vercel builds a preview deploy. Content refreshes go on a branch (the December 2026 one was `refresh-dec-2026`), never straight to `main`.

**Local dev:** `npm install && npm run dev` -> http://localhost:3000.
**Type-check:** `npx tsc --noEmit` (never `npm run build` while dev is up: they share `.next/`).
**Gotcha:** the dev server does not pick up edits to `.css` files reliably. Restart it after stylesheet changes.
**Gotcha:** Tailwind colour utilities (`text-accent`, `bg-bg-secondary/95`, `text-text-muted`, ...) only resolve because of the `@theme inline` block at the top of `globals.css`, which registers colours only. Fonts are deliberately left out of it (see the `.font-pixel` note in CLAUDE.md).
**Gotcha:** when capturing the share image (`src/app/opengraph-image.jpg`, copied to `twitter-image.jpg`), hide `nextjs-portal` first or the dev badge ends up in it.

## 13. Recently completed cleanup pass

This summary itself replaced two older handoff docs (`summary.md`, `summary2.md`). Same cleanup pass also:

- Deleted dead atlas data + types from `src/lib/about.ts` (~135 lines)
- Deleted unused `cn()` utility + its `clsx` and `tailwind-merge` deps
- Deleted unused npm packages: `framer-motion`, `lucide-react`, `rehype-highlight`, `rehype-slug`, `remark-gfm`
- Deleted orphan asset files: root-level `YC.png` duplicate, unused `public/textures/cork-tile.jpg`, unused `public/textures/paper-noise.png`
- Removed empty `public/data/` directory (old world-map data files)
- Removed dead `TechItem` type alias and `BRANCHES` placeholder in `src/lib/projects.ts`

If you're picking the project up after a long pause, run `npx tsc --noEmit` first to confirm nothing rotted while you were away.

## 14. December 2026 refresh (branch `refresh-dec-2026`)

- TV at the top of the Line is now the work section ("now showing"), not a looking-for-opportunities ad. UGC item dropped.
- Her Baseline added as the newest station (repo, trimmed demo video, care console and phone screenshots from the repo's `docs/img`). No live link: the Render demo cold-starts in ~40 s.
- Freshet renamed to Trevlyn everywhere: folder, copy, terminal, links, alt text. Screenshots retaken from trevlyn.ai.
- QuantForge repo link points at `github.com/rehanmollick/quantforge`.
- Bulletin: tagline, widgets, WINS strip, footer date.
- Dispatches wall tightened (section 6).
- Hero poster rewritten for legibility; title and metadata say Software Engineer; share image retaken.
- Audit: colour utilities fixed (welcome popup and wordmark), nav glyphs no longer clipped, desktop nav scrim, WORK nav link, bulletin stamp fits its ring, em dashes out of all visible copy.

### Follow-up on the same branch

- The TV was retired and archived in `src/archive/crt-tv/` (with a README). Reason: it restated the GitHub README. Reuse it by importing `LightboxAd` from there and swapping its copy.
- Replaced by the current-work section at the top of the Line, in three switchable variants (section 6).
- Every station on the Line has pictures (QuantForge live run, SplitPay live on Sepolia, HackRadar on a real scan DB, FlightSense on its demo data, Mp3 Player on an emulator).
- Redundancy pass: the bulletin tagline went back to the user's original line (no title), CURRENTLY WORKING ON was dropped, wins became stamps, the footer credit lost its stack list, and Trevlyn's station dropped its role chip.
- Dispatches: next-issue slip instead of "more coming soon", and "Read this too!" only appears once there are two posts.

### Second follow-up: work now and before

- Kept the posters (minus the pulsing dot on NOW SERVING). The interchange and ticket variants were deleted, not archived (git history has them).
- Two new variants: pinboard (user's idea: polaroids pinned along red rope on a cork noticeboard) and departures (split-flap board with a platform screen). Pinboard is the default.
- Work data moved out of code into `public/work/<id>/work.md`, one folder per role, the same pattern as projects. Past roles come from LinkedIn: Perplexity (Campus Ambassador, Jan to May 2026) and Texas Convergent (Software Developer, Sep to Dec 2025) are shown; Toys for Texans and FTC robotics (high school) have folders with `hidden: true`.
- bettercampus.com now says 3M+ students; the site still says 2M+, per the facts table above. Ask before changing it.

### Third follow-up: three pinboards

- The single pinboard became three, each with its own string, layout and freelance metaphor. a1 case board (subject photo is a crop of `about/3.webp`, saved as `public/work/subject.webp`; WANTED poster). a2 route map (Orange Line yarn, station nodes and signs, dashed spur to LinkedIn, dashed extension to "Your project"). a3 hung line (glass notice case, bulldog clips, ticket-stub dates, OPEN sign on a nail). a2 is the default: closest to the site's metro language, shortest, and the only one where the string itself carries information (time).

### Fourth follow-up: a1 rebuilt around grouping (default)

- One length of red string, and what it does is the message. Now: BetterCampus and IEX Devs overlap, lassoed twice. On the side: Trevlyn (`side: true` in its work.md) on slack string with a loop. Before: faded string goes Perplexity, Texas Convergent, LinkedIn slip and ends frayed; every pin on it holds something. Freelance: the gig card (`gig:` in freelance/work.md, no client or streamer names), then a tear-off flyer (a tab tears off and copies the email), then a spool with string left on it. My GitHub card (real avatar) is where the strings meet; the subject photo is gone.
- Cork, wood, pushpins, spool: rendered in Blender, saved in `public/work/board/`. That folder has no work.md, so the loader skips it.
- Positions and string routes are the numbers in `wide()` and `narrow()` in WorkCase.tsx. Move a card and its `pin` together, then any string that goes to that pin.

### Fifth follow-up: the signs around the board

- The LIVE badge went, then a flat black strip-map sign was tried and rejected as terrible: next to the board, anything that looks like a flat vector graphic looks cheap. Headings here have to look like real objects.
- Five real ones to pick from, `?top=1..5` (`lib/lineTop.ts`, default 3): 1 tile mosaic, 2 folded paper map with linked stops, 3 cardboard and marker on the red string, 4 rollsign in a stainless train side with a crank, 5 grab straps on a pole with a letter on each. The user leans to 3: small things hanging in the black fit, panels that fill it do not. 3 swings when grabbed and flips to a linked list of stops; 5 sways on scroll, brush and drag. Both run on `swing.ts` (damped pendulums, one shared frame loop, asleep when still). Each has a matching marker under the board (`ProjectsSign`). Once one is picked, delete the others and their files in `public/line/`.
- Stations have `#stop-<project id>` anchors. The work board itself is final: do not change it.
- No glowing or flashing circles in this section: the LIVE dot, the bulbs along the orange line and the terminus pulse are gone. Do not add them back.

**Adding a past role:** make `public/work/<id>/` with a `work.md` (name, role, line, href, start, end as YYYY-MM), plus `logo.png` (512x512) and `shot.webp` (front page, 1440x900). With `end` set it lands in the before row, newest first. Without images it still renders: a monogram for the logo, the name typeset for the shot.
