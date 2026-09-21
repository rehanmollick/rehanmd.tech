# rehanmd.tech

Project handoff doc (architecture, workflows, hard rules) lives in `Summary.md`.
Read that first. This file covers agent tooling only.

## Browser automation: playwright-cli

Browser work goes through `playwright-cli`, not an MCP server. The skill at
`.claude/skills/playwright-cli/` is the full reference; this is the short version.

Why CLI over MCP: an MCP browser server loads its whole tool schema at connect
time and streams the full accessibility tree back on every call. `playwright-cli`
writes snapshots and screenshots to disk and hands back short element refs
(`e8`, `e17`), so you pull only what you actually need into context.

### Workflow

Snapshot, read the saved file, act on refs, screenshot to verify.

```bash
playwright-cli open http://localhost:3000/    # opens browser, writes a snapshot, prints its path
playwright-cli find "TAP TO READ"             # search the snapshot, returns matching nodes + refs
playwright-cli click e17                      # act on a ref, not a CSS selector
playwright-cli screenshot                     # writes a PNG, then Read it
playwright-cli close
```

`find` is the cheap path. A snapshot of the homepage is ~430 lines, so grepping
it with `find` beats reading the whole thing. Read the raw `.yml` only when you
genuinely need the full tree.

Useful extras: `resize <w> <h>` for breakpoint checks, `eval <func>` for
assertions the tree cannot express (computed styles, element counts, geometry),
`goto`, `hover`, `fill`, `press`, `tab-*`.

### Output location

Everything lands in `.playwright-cli/`: page snapshots (`page-*.yml`),
screenshots (`page-*.png`), and console logs (`console-*.log`). The directory is
gitignored. It is scratch space, so delete it freely.

## Gotcha: `.font-pixel` is not a real class

Tailwind v4 here has no `@theme` block, so `font-pixel` resolves to nothing and
those elements fall back to JetBrains Mono. Press Start 2P only lands where a
component sets `fontFamily` inline (nav, footer, about poster). The site's
current mixed look depends on that, and it is intentional.

Making the class resolve breaks layout: Press Start 2P is much wider, and
ArrivalsBoard's fixed `90px 1fr 116px 108px` grid collides on the platform and
status columns. Re-tune those layouts first if you ever want it.

## Notes for this project

- Dev server is `npm run dev` on port 3000. Never run `npm run build` while it is
  up: they share `.next/` and the build clobbers dev. Use `npx tsc --noEmit`.
- The homepage mounts an R3F canvas. Give it a few seconds after `open` before
  screenshotting, or you will capture a black frame mid-render.
- The site is a single page. The about bulletin (with the atlas map) is behind
  the "Open the bulletin" button, and the lightbox is behind a plaque image.
  Both are React portals rendered to `<body>`.
