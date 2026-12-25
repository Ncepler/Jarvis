# HANDOFF — updated 2026-12-23 (template rebuild)


## Curtain lift opening (2026-12-25, on the branch, waiting for Noah's OK)
- `components/Curtain.tsx` + "Curtain lift" in `globals.css`: Kopp's curtain lift over the hero, nothing under it changed. About 2.6s, once per tab, skipped by tap/scroll/key, off for reduced motion, `#` links and no-JS.
- On phones the curtain's name lands on `PhoneHeroText`'s name: same size and position, so change both together.

## iPhone redesign (2026-12-24, live on main)
- Phone hero lives in `WorkZoom.tsx` (`FAN`, `LEAD`): phone screens fan out under the name, spread into the wall, and the middle one is the one it lands on. `PhoneHeroText.tsx` has the words. Desktop hero is unchanged, but Three.js now only loads on wide screens (`DesktopHero.tsx`).
- "Out in the world" stays as it was on main on every screen size. A swipe row was tried on phones and Noah turned it down.
- Phone pictures (hero and wall only): `public/client-sites/phone/*.webp`, mapped in `lib/clientSites.ts`. They do NOT refresh with the daily capture. Shot from each site's live commit run locally; TRFox is a crop of its real desktop capture (its photos live in Blob storage).
- `PhoneMenu.tsx` + `components/menu/`: bottom menu from the menu-navigations skill. Hidden on the hero, a landed style and the closing CTA (`data-bar`, `data-work-landed`).
- `Fold.tsx` folds pricing and Google rows on phones. "How it works" is the dark band.
- `#section` links go through `SmoothScroll.tsx`: plain hash links broke the Back button.
- Demo-only fonts load in `app/demos/layout.tsx`.

## Where things are
- `main` (live): demo rebuilds, ClientSites redesign, WorkZoom led by
  the auto body site, phone pass.
- "Out in the world" uses the daily captures of the live sites (17:00 UTC).
  `LOCAL` in `lib/clientSites.ts` holds newer shots of TRFox and SporesRUs
  that show until the next run replaces them. No site has a manual picture now. TRFox's old one
  is still in storage: `58fc840a-2f91-4586-9473-d494ecd77cee/vilastrfoxhero.png`.
- After changing a demo's hero, rerun `scripts/capture-demos.mjs` (usage at the
  top of the file; it takes slugs and one view name).
- TRFox's inner page redesign (b2075c1) isn't live or on any branch: its branch
  was moved back to a September commit. It's still a Vercel preview.

## Template rebuild (2026-12-23, branch only)
- All nine demos have their own art direction (CLAUDE.md §6.9). Motion kit:
  `components/demos/motion.tsx`. Demos now run under the floating pill
  (`DEMO_BAR_OFFSET_CLASS = "-mt-11"`), so demo navs need ~76px top padding.
- Florist cut-outs (`public/demos/florist/cut-*.webp`) were cut from the
  florist hero video. Pale edges: light backgrounds only.
- Premium heroes are unchanged (scroll videos). Barber and magician have no
  video yet (premium shows a photo; `/premium/*` 404s are expected).
- NOT verified: real phone, Safari. Sandbox Chromium can't play H.264.
- Four Higgsfield images are generated but not downloaded (driveway from
  above, striped lawn, kitchen, garden at dusk): the CDN host is blocked in
  the cloud env, and the account hit a daily generation cap.

## Client sites section
- `sections/ClientSites.tsx`: uneven staggered frames after Kopp's "invisible
  page change" (drift by size, page scrolls in its frame, letters settle).
  Live on main.
- Preview lacks SUPABASE_SERVICE_ROLE_KEY (Production only), so previews show a
  saved copy of the published rows (`PREVIEW` in `lib/clientSites.ts`). The capture host is reachable from the "Jarvis" cloud env.
- Data problems for Noah: Jonah Shapiro Magic's capture is an "Under
  Construction" page; TRFox and PackPerfect descriptions don't match the sites
  (descriptions aren't shown any more).
- `/api/capture-sites` now runs at 17:00 UTC, waits 3.5s for animations and
  shoots at 2x, two sites at a time. UNVERIFIED until it runs on Vercel.
- SporesRUs and NextGenRest have crowded menus at 1440px. Fix on those sites.

## Current state
- **Chat assistant add-on (the 3-session brief) is now fully done** —
  sessions 1 and 2 had already landed (different implementation than this
  session's first pass, done by a parallel session; same outcome: inline
  chat under the FAQ on vilas.studio, `/api/chat`, `chat_usage`/
  `chat_site_usage` tables, the `$30/month` pricing line, the `/start`
  checkbox, the admin build-prompt section — all verified present).
  **This session did session 3**: every demo now mounts `ChatAssistant` in
  `floating` mode, wired once in `components/demos/DemoRoute.tsx` (not
  per-demo file) alongside `VilasDemoBar`. Added
  `content/chat/demo-{renovation,landscaping,powerwash,florist,lawncare,
  bakery,barber,autobody,magician}.json`, each `isDemo: true` and filled
  only from copy already in that demo file (business name, services,
  hours, phone, service area, FAQs — nothing invented). `tsc`/`lint`/
  `build` all clean; `.next/static` grepped for `OPENAI` — zero hits.
- Not yet pushed to `main` — stays on this branch until asked. Not yet
  verified live on a real phone (sandbox has no device, see Gotchas).
- Demo header is `relative` (not sticky) in `components/demos/system.tsx`;
  only `VilasDemoBar`'s pill stays pinned on all 8 `DemoHeader` demos
  (Magician has its own chrome). Auto body Premium hero is a
  scroll-scrubbed video (`AutoBodyScrollHero.tsx`) — unverified in a real
  H.264 browser/iOS Safari (sandbox Chromium has no H.264).
- `main` was last fast-forwarded to `e7eeb3a`; commits since then
  (chrome fixes, power-wash hero, chat add-on, demo chat mounts, this
  toggle fix) are on this branch, pushed but not yet merged.

## Blocked on Noah
- Real `OPENAI_API_KEY`/`CHAT_MODEL`/`IP_HASH_SALT`/`CHAT_ALLOWED_ORIGINS`
  env vars — `.env.example` has the keys, blank. Chat returns a clean 503
  until they're set; nothing breaks without them.
- A real mobile device to confirm the toggle fix feels right (sandbox only
  has emulated touch via Playwright).
- The two new client-site screenshots (NextGenRest/SporesRUs) — same
  network-reachability blocker as before, should auto-capture on the next
  `/api/capture-sites` cron run.
- No pull request opened.

## Next up (ordered)
1. Fast-forward `main` once this session's work is reviewed and approved.
2. Set the chat env vars in Vercel and confirm a real round-trip on a demo
   and on vilas.studio itself.
3. Confirm NextGenRest/SporesRUs screenshots landed; add descriptions.
4. Real Higgsfield hero clips for the remaining Premium tiers.

## Gotchas & decisions (standing, trimmed)
- **This sandbox's `next start`/`next build` test loop is unreliable for
  verifying client-side bugs**: stale/mismatched chunk hashes showed up
  between a `rm -rf .next && npm run build` and the next `next start` more
  than once this session, independent of any code change. If a Playwright
  check against a locally-served build gives a confusing 400/404 on a
  `_next/static/chunks/...js`, don't chase it — kill all `next` processes,
  `rm -rf .next`, rebuild, and restart once; if it still doesn't line up,
  trust `tsc`/`lint`/the build's own success and move on rather than
  burning time on the harness.
- **Remotion lives in `video/`, its own project, NOT part of the site.**
  `cd video && npm i && npm run dev`. The root `tsconfig.json` excludes
  `video/`; never add `remotion` to the root `package.json`.
- **"Out in the world" client sites are Supabase rows** (`client_sites`
  table, Vilas project), not a file in this repo — edit via
  `mcp__Supabase__execute_sql` against `epynfvskwaxejdibvgbr`.
- **This session cannot read Noah's local computer** — no mounted drive.
  Also still true: this sandbox's egress is blocked to the Higgsfield CDN
  and to `vilas.studio` itself — verify against a local build, not prod.
- **Concurrent subagents sharing one working tree is risky** — budget time
  for `git stash` collisions if running several file-editing agents at once.
- `.review/` (gitignored) holds per-style gate reports — `git add` on an
  explicitly-named gitignored path exits non-zero and silently kills the
  rest of an `&&` chain. Add real and ignored files in separate commands.
- `public/vilasherovideo.mp4` still does not decode (falls back to poster).
- **Demos live in `components/demos/`, not `app/demos/`.**
- Demos vary by mood (SKILL §13): DARK = renovation; FOREST-DARK =
  landscaping; LIGHT = florist/bakery/powerwash/lawncare; WARM-DARK =
  barber; GRAPHITE-DARK = auto body; THEATRICAL = Magician.
- **Known pre-existing bug, still not fixed:** `Marquee.tsx` (main site)
  hydration mismatch under `prefers-reduced-motion: reduce` at first paint.

## Supabase
- Canonical project: **"Vilas"**, ref `epynfvskwaxejdibvgbr`, us-west-2.
  RLS deny-all on every table (service role bypasses). Free tier pauses
  after ~1wk idle; a cold request just needs a retry.
