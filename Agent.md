# Agent.md: Vishram

Sample hill homestay website, one of the portfolio demos. React, TypeScript, Vite 8, three.js (no framework), lucide-react, plain CSS in `src/index.css`. No Tailwind. Look: night teal, lamp amber, pine sage and warm paper; Fraunces for headings, Figtree for text.

## Rules

- **Commit and push to `origin/main` after every change**, without waiting to be asked.
- **No co-author.** No `Co-Authored-By` line or any other co-author or tool attribution in commits.
- Add an entry to "Progress" below with every change, and keep "Still to do" current.
- Keep `noindex`. No real business's name, prices or photos, no invented reviews or ratings. No online payment.
- This repository is public: no lead data, no secrets.
- Respect `prefers-reduced-motion`. Keep the page free of sideways scroll from 320px to 2560px.
- Content width is 1450px (`.wrap` in `src/index.css`), chosen by the owner. Phones matter most: check every change at 390px.
- The footer ends with the domain line: "On a real site you buy your own domain, in your own name and with your own ID, for the years you choose. The domain, its renewals and any legal matter about it are yours, not ours." (same meaning as `DOMAIN_NOTE` in the freelancer repo's `src/content/packages.ts`; owner's words, 2026-12-31). Keep it in the footer of every page and in any new demo built from this one.

## Commands

`npm run dev` (:5196), `npm test`, `npm run check`, `npm run build`. To preview the build: `npx vite preview --base /Vishram/` (in Git Bash put `MSYS_NO_PATHCONV=1` first). A push to `main` deploys through `.github/workflows/pages.yml`.

## Map

| File | What |
|---|---|
| `src/site.ts` | All content: place, rooms and rates, meals, extras, the day's moments, places nearby, FAQ, house rules |
| `src/logic.js` | Nights, weekend and four-night pricing, the sample diary (which nights are taken), the sun's light at an hour, shareable address, WhatsApp message (tests in `test/`) |
| `src/home3d/build.ts` | The cottage on its floating hill (windows, lantern, bonfire, smoke) and the three rooms as cut-away models, each with `update(time, hour)` |
| `src/home3d/studio.ts` | Renderer, sun and moon light, and the sun, moon, stars and clouds hung on the camera |
| `src/home3d/sky.ts` | The sky colours through the day (used by the page, the pictures and the film) |
| `src/home3d/view.ts` | Draws one model, follows the hour, drag to turn; draws only while something moves and it is on screen (30 fps while smoke or flames move) |
| `src/home3d/stills.ts` | Dev only: draws every stay by day, dusk and night for `public/photos/` |
| `src/home3d/film.ts` | Dev only: the opening film, saved frame by frame into `public/intro.mp4` |
| `src/Stage.tsx` | Picture or live 3D, with the time-of-day slider and Dawn / Noon / Dusk / Night buttons |
| `src/Calendar.tsx` | The date picker for one room: taken nights struck through, check-out may be a taken day |
| `src/Home.tsx`, `Stay.tsx`, `Day.tsx`, `Pages.tsx` | Home and date search; booking; a day here; gallery, about, contact |
| `src/Intro.tsx` | Plays the film once per visit; a drawn house stands in if it cannot play; `?intro` replays it |

Each page is its own HTML file (`data-page` picks what to show). Phones see a picture first (day, dusk or night, the nearest to the chosen hour) and load three.js only when the visitor moves the time, picks another room or taps "Turn it in 3D". After changing how a model looks, re-draw the pictures (`shoot()` in the dev console, see `stills.ts`) and the film.

To remake the film: in the dev server call `const f = mountFilm(720, 2)` from `src/home3d/film.ts`, save `f.frame(i / 30)` for each frame up to `LENGTH`, then encode with ffmpeg as H.264 (`-crf 28 -x264-params aq-mode=3:aq-strength=1.2 -pix_fmt yuv420p -movflags +faststart -an`, BT.709). Its last frame matches the home page at `HERO_HOUR`; the page fades the film's edge into the dark page with a mask.

## Progress

- 2026-12-22: `recover.ts` (a build plugin) adds `recover.js` to every page: if a script or stylesheet of the site 404s after a deploy (old cached HTML), the page reloads once by itself instead of staying blank.
- 2026-12-22: first version: opening film, home with date search, booking with calendar and live price, a day here, gallery, about, contact.

## Still to do

- A real homestay's name, phone, address, rates and its own photos before use.

## Copyright header

Every source file starts with the copyright notice from LICENSE (`/*! ... */` in ts, tsx, js, mjs and css; an HTML comment in html). Put the same notice at the top of every new file and never remove it. Keep `LICENSE`, the README section and the package.json author and license fields.
