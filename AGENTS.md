# Agent notes

Plain static site in `public/`, no build step. Deploy with the `cf` CLI (never
Wrangler): `npm run deploy` publishes the assets-only Worker `3box-win` at
https://3box.win (`cloudflare.config.ts`).

Keep it minimal: one sentence and a list of apps. Ask the owner before adding
copy, sections, or design changes. Styling follows GridZero's lobby (paper keys
on a matte table; see `threeboxlabs/gridzero` `src/styles/play.css`).

When an app is added to `*.3box.win`, add one list entry linking to it.
