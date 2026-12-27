# AstroQubit

Panchang, birth charts, horoscopes, numerology, tarot, palmistry, vastu and festival dates: 1,883 tools that run in the
browser. Made to be served at https://astroqubit.bookqubit.com. A Next.js app on a Cloudflare Worker.

The tools used to be the Astro section of QubitTools (`toolswalirepo`). Their addresses kept their names, so
`qubittools.bookqubit.com/daily-horoscope` is `astroqubit.bookqubit.com/daily-horoscope` here.

## Run it

    npm install
    npm run dev        # http://localhost:3200
    npm test
    npm run build

Sign-in and saved history need the `NEXT_PUBLIC_FIREBASE_*` settings in `.env.local` (the same ones QubitTools uses).
Everything else works without them.

## Before the first deploy

1. Create the databases and put their ids in `wrangler.jsonc` (the lines are there, commented out):
   `npx wrangler d1 create astroqubit-prod` and `npx wrangler d1 create astroqubit-dev`. They hold the owner's settings,
   daily counts and signed-in visitors' history. The tables create themselves, and the site runs without them.
2. Check the two `workers.dev` addresses in `next.config.mjs`. Built files are loaded from there, so they must be this
   Worker's real addresses.
3. Point `astroqubit.bookqubit.com` at the Worker. `bookqubit.com` is a zone on BookQubit's Cloudflare account, so either
   deploy this Worker on that account with a custom domain, or forward the address from BookQubit's Worker the way
   `qubittools.bookqubit.com` is forwarded (BookQubit repo: `src/lib/qubittools-forward.js`). When it is forwarded, set
   the secret `AQ_PROXY_KEY` to the same value on both Workers; it is sent as `x-aq-key`, with the visitor in `x-aq-visitor`.
4. Add `astroqubit.bookqubit.com` to the authorized domains of the Firebase project, or Google sign-in is refused.
5. For the pages at `/admin`, set `ADMIN_EMAILS` on the Worker.
6. Release QubitTools' matching change after this site answers: it sends the old addresses here.

## Deploy

    npm run deploy         # prod
    npm run deploy:dev     # dev, kept out of search engines

## Layout

- `src/app/(site)/`: the home page, `[tool]` (a tool, or a kind of tool such as `/panchang`), about, history, sign-in.
- `src/tools/`: the tools' screens, a folder for each kind. `ToolRunner.jsx` says which screen a tool opens, `lists/` holds
  the screens of tools made from lists (festival dates, prayer times by city), `shared/` what more than one kind uses.
- `src/lib/qubit-tools*.js`: the lists of tools. Adding one: a line there, a screen in `ToolRunner.jsx`, search copy in
  `src/lib/qubit-seo/`. `tests/registry.test.js` says what is missing.
- `src/lib/qubit/`: the sums (planets, tithis, charts, calendars), tested in `tests/`. `ephem.js` wraps the astronomy library.
- `src/components/home/`: the live sky wheel, today's panchang and the festivals on the home page.
- `scripts/trace.mjs`: lists files nothing reaches. `scripts/make-icons.mjs`: draws the icons and the sharing picture.
