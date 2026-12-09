# Agent notes

Plain static site in `public/`, no build step. Deploy with the `cf` CLI (never
Wrangler): `npm run deploy` runs the fit test, then publishes the assets-only Worker `3box-win` at
https://3box.win (`cloudflare.config.ts`).

Keep it minimal: a list of apps, newest first, each with a one-line summary. Ask the owner before adding
copy, sections, or design changes. Styling follows GridZero's lobby (paper keys
on a matte table; see `threeboxlabs/gridzero` `src/styles/play.css`).

When an app is added to `*.3box.win`, add one list entry linking to it.

## Mobile fit

The page must never scroll sideways on a phone, ever. Vertical scrolling is
fine. The deploy script runs the fit test
(`tests/fit.e2e.ts`) on phone, landscape and tablet viewports and stops if anything
overflows. Never deploy around it; fix the layout instead. Keep the
`overflow-x: clip` / `touch-action: manipulation` guard on `html`.
