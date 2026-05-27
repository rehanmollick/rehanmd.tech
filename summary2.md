# rehanmd.tech — Handover Summary 2

Picks up where `summary.md` left off. If you're a fresh Claude reading this in a new chat: read `summary.md` first for the full architecture/stack/file-layout primer, then this file for everything that changed and the user's working preferences.

---

## 1. Persistent working preferences (apply to every reply)

These were established over many turns. Treat them as standing instructions.

- **No em dashes.** Anywhere. Use a colon, period, parentheses, or just split into two sentences. The user has corrected this multiple times.
- **No Co-Authored-By trailers on commits.** Their git history is their own. (Global rule in CLAUDE.md.)
- **Slow down on commits/PRs.** Don't ship per-edit on this repo. Batch and ship periodically. The global "commit early and often" rule is overridden here.
- **Don't run `npm run build` while the dev server is running.** They share `.next/` and the build clobbers dev. Use `npx tsc --noEmit` for type checks instead.
- **Voice over correctness.** The user writes like they talk (typos, lowercase, abbreviations like "smth", "ykwim", "lowk"). Polish their dumps but preserve voice — don't make it sound like a textbook or marketing copy.
- **Tight copy.** Prefer "Cheap and fast." over "Sub-second finality and near-zero fees make it viable for…". Reasons in `project.md` files were all rewritten on 2026-05-19 to remove AI-flavored verbosity. Don't reintroduce it.
- **Terse responses.** End-of-turn summary should be one or two sentences. The user can read the diff.
- **Ask before doing risky things** (force-push, rm -rf, etc.). They want the chance to redirect.

---

## 2. The aboutEdit.md → about.md workflow

This is how the user edits their about-modal copy now.

```
public/about/aboutEdit.md   ← user's freeform dump pad (typos, em dashes, run-ons all fine)
public/about/about.md       ← site reads this (structured YAML frontmatter)
```

**Trigger phrase**: "polish my about" — the user edits `aboutEdit.md`, then says this in chat. Claude reads the dump, cleans grammar, strips em dashes, polishes voice, and overwrites `about.md` with the structured YAML version.

**Key**: `about.md` has comments at the top warning not to edit it directly. The structure expected by the renderer is:

```yaml
tagline: ...
bio: ...
afk: { thesis, activities[], gym }
tech: { philosophy, shipped[] }
widgets: { currentProject, nowPlaying, obsessed, win }  # each has label, big, small
photos: [...]
factsLabel: ...
facts: [...]
footer: { left, stamp, right }
header: { bulletinChip, authority, closeLabel }
```

`src/lib/about.ts`:
- `getAboutConfig()` reads fresh from disk per call (no module-level cache). Refresh picks up YAML edits immediately. **Don't reintroduce the `DEFAULT_ABOUT` constant export pattern** — it caused the "edits not showing" bug.
- The legacy `parseTech` / `parseAfk` helpers accept the structured object OR a plain string (legacy). Don't remove the string fallback.

---

## 3. Current content state

### The dispatch ("The First Post" — `public/dispatches/building-rehanmd-tech/dispatch.mdx`)

- **Title**: *The First Post* (was *My First Post*, was *Building rehanmd.tech*).
- **Headline font size** in `NewspaperReader.tsx` is **48px** (dialed down from 58).
- **"My Philosophy"** is wrapped in a `<Feature title="My Philosophy">…</Feature>` MDX block. The `Feature` component is registered in `NewspaperReader.tsx` `mdxComponents` map. It renders:
  - Double-rule top + bottom border, tinted cream background
  - Eyebrow row: `★ Featured ★` with side rules
  - Centered italic serif title
  - `✦` ornament divider with side rules underneath
  - `dispatch-feature__body` wrapper for the content
- **No drop cap.** The user explicitly didn't want an emphasized first letter — leave the opening "S" of "Software engineering…" as a normal letter. CSS for drop-cap has been removed from `globals.css`.
- **Pull quote**: *"The frontier changes. The way I move through the frontier doesn't."* (was "moves" — user changed to "changes").
- **Framing**: "The AI-native future will reward novelty…" (was "AI-shaped future rewards"). Anticipatory tense throughout.
- **The bet** is split into two paragraphs — observation paragraph then "I'm betting on both ends. The constants that don't move: taste, judgment, knowing what humans actually want. And the appetite to keep absorbing whatever new tech ships next. The heuristics let me adopt new tools fast. The taste decides which ones are worth keeping."
- The three transferable heuristics in the section are: *decompose a problem · keep momentum on a long build · read a new codebase*. The middle one used to be "sequence a debugging pass" → "evaluate a new tool" → final: "keep momentum on a long build."

### The train ticker (`src/components/three/LEDTicker.tsx`)

- Text: `"          Welcome  ◆  Glad you stopped by  ◆  Enjoy the Ride          "` (10 spaces of padding each side — keeps repeats close together but not glued).
- Separator is `◆` (filled diamond), not `•` (bullet). User specifically wanted a diamond.
- Canvas 8192×32, `tex.repeat.set(0.52, 1)`, `SCROLL_SPEED = 0.03` (unchanged).

### Project techStack reasons (all 10 project.md files)

Every `techStack[i].reason` was rewritten on 2026-05-19 to be 1–2 short lines, plain English, no AI-flavored "leverages/enables/facilitates" prose. Examples:
- `Solidity` → *"Ethereum's smart-contract language. Wanted hands-on with on-chain payment flows."*
- `Solana` → *"Cheap and fast. Ethereum fees would kill the UX for small bets."*
- `TypeScript` → *"Catches bugs in the scheduling state machine before they ship."*

If you ever rewrite these, keep the cadence: name the thing, then say the one concrete reason it mattered. No textbook benefits.

### Project modal / Lightbox (`src/components/line/Lightbox.tsx`)

- **Pagination indicator** is page dots + `01 / 03` counter in **JetBrains Mono**, not Press Start 2P. The pixel font rendered `/` as a sliver and the counter was illegible. Current implementation: each dot is a button, active dot is a wider filled pill, counter pads digits to 2.
- **Modal renders via `createPortal(..., document.body)`.** This is essential — `LineSection.tsx` has `filter: blur(12px)` somewhere that creates a containing block for `position: fixed` descendants, which would trap the lightbox in a local stacking context and let the metro line bleed through. Do NOT remove the portal.

### About modal (`public/about/about.md` + `src/components/about/*`)

Current polished content (2026-05-20):

| Field | Value |
|---|---|
| tagline | *Computer Science @ UT Austin. Hook 'em 🤘🤘🤘* |
| bio | *I'm fascinated by technology and its layers of abstraction: how something so complex underneath ends up as something you can just open and use. But I'm not all about tech. The other half of me lives off the keyboard, talking to people, getting out there, and finding the real gaps worth building for.* |
| afk.thesis | (novelty/socializing/sleep paragraph — unchanged) |
| afk.activities | Exploring the city · The outdoors · Meeting new people · Gym · Food · Stupid TikToks · Video games |
| afk.gym | `""` (paragraph removed; the "Gym" chip covers it) |
| tech.philosophy | *I adapt to the situation at hand. I pick the stack to fit the problem, not the other way around. I'm just as happy wiring up a PC as I am shipping an application. AI tooling stays in the loop as a force multiplier, not a crutch.* |
| tech.shipped | Full-stack web apps · RAG pipelines and AI tooling · On-chain contracts · Mobile apps · A 3D portfolio (this site) |
| widgets.currentProject | *Putting myself out there* / *New tech · New people · New things* |
| widgets.nowPlaying | *Fashion Killa · A$AP Rocky* (label cleaned to *♫ NOW PLAYING*) |
| widgets.obsessed | *Exploring* / *There's so much out there* |
| widgets.win | *Got into YC Startup School* / *Plus a Claude Builder Hackathon win* |
| facts | `[]` (entire field-notes section removed) |
| factsLabel | `""` |

`BulletinBody.tsx` conditionally renders `BulletinFacts` only when `data.facts.length > 0`, so the dark band at the bottom is hidden cleanly.

**Atlas (hardcoded in `src/lib/about.ts` ATLAS const):**
- `headerRight: "EFFECTIVE 2007 — PRESENT · ONE-WAY · 8,500 MI"` (was 2000 — user born May 31, 2007)
- `stampBR: ["19 YEARS · 1 PASSENGER", ...]` (was 26 — user is 18, turning 19 on 2026-05-31)

### The dispatch card on the wall (`src/components/dispatches/DispatchCard.tsx` + `DispatchesSection.tsx`)

- Card title: 26px, line-height 1.12.
- "IN THIS ISSUE" TOC section renders the dispatch's frontmatter `sections:` array as numbered items.
- `organicLayout` in DispatchesSection has a forced minimum 3° tilt that alternates sign by index, so adjacent cards lean opposite ways. The seed offset (`seed(i * 5 + 1)`) ensures the first card doesn't land at 0° tilt.
- The "+ MORE COMING SOON" placeholder tile (index 1) lands at ~-4.7°, dispatch (index 0) at ~+8.04° — visible variability.

### MISC

- File NO. stamp on the envelope poster reads `RM·05·31·07` (the user's birthday, replacing `RM·26·001`). See `src/components/about/EnvelopePoster.tsx`.
- `src/lib/mdx.ts` interface includes `sections?: string[]` on `BlogPostMeta` — feeds the dispatch card's "IN THIS ISSUE" list.
- The `hello-world` dispatch has been fully deleted — only `building-rehanmd-tech` exists.

---

## 4. Edit-mode notes (for future iterations)

There was a temporary inline contentEditable + autosave-to-overrides system on the about modal, now ripped out. If the user asks for inline editing again:

- The naive `data-field` + `useFieldAutosave` approach broke when the user select-all-replaced a whole paragraph — the browser destroyed the wrapping `<span data-field>` and replaced it with raw text, so the autosave couldn't find the field.
- A more robust version would use a `MutationObserver` on the editable container that walks up from each changed node to find the nearest ancestor with `data-field`, OR use `keydown` handlers that prevent full-paragraph deletion and instead update the span content in place.
- Alternative: a side panel with proper form inputs (one per field) instead of inline contentEditable. Less WYSIWYG but reliable.

---

## 5. Possible next threads

The user is iterating on their portfolio actively. Things they may want to tackle next, in rough likelihood order:

1. **Polish the projects modal further** (techStack reasons are tight now, but the description copy in some project.md files may still feel AI-y).
2. **Fill in widget placeholder photos** (the photo strip in the about modal still has 4 `src: null` placeholders).
3. **Write a second dispatch.** Only one exists currently.
4. **Atlas pin labels are visually cramped** in the Americas — `MIDLAND, MICHIGAN`, `DALLAS, TEXAS`, `TAMPA, FLORIDA`, `GREAT BEND, KANSAS`, `AUSTIN, TX` all cluster tightly. The user hasn't asked about this but it was visible in their last screenshot. Worth offering to space the labels out if they raise it.
5. **The "Stack" header** above the tech chips says "Shipped" — user typed "EXAMPLES" during edit mode (didn't persist). They didn't explicitly request a change, but "Shipped" might not be the final label.

---

## 6. Quick paths

```
public/about/about.md                   — site copy (DON'T edit directly)
public/about/aboutEdit.md               — user's draft pad
public/dispatches/<slug>/dispatch.mdx   — dispatches
public/projects/<slug>/project.md       — projects
src/lib/about.ts                        — about config + atlas const
src/lib/mdx.ts                          — dispatches loader
src/lib/projects.ts                     — projects loader
src/components/about/                   — bulletin modal pieces
src/components/dispatches/              — wall + reader + card
src/components/line/                    — metro line / project modal / Lightbox
src/components/three/LEDTicker.tsx      — train ticker
src/styles/globals.css                  — design tokens + dispatch-feature CSS
summary.md                              — full architecture handover (read first)
summary2.md                             — this file (delta + current state)
```

**Dev server**: `npm run dev` → `http://localhost:3000`. Type-check: `npx tsc --noEmit`. Do not `npm run build` while dev is up.
