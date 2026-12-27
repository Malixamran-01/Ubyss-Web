# Ubyss website

The public site for Ubyss: a static [Astro](https://astro.build) site with React for the interactive parts. It needs Node 22.12 or newer and nothing else.

## Run it

```sh
npm install
npm run dev
```

Open http://localhost:4321.

`npm run build` checks the types and writes the finished site to `dist/`. `npm run preview` serves that folder. Any static host can serve `dist/`; it should show `404.html` for unknown addresses.

Set `SITE_URL` to the real address when you build for the public (see `.env.example`). It turns on canonical links and the picture shown when a link is shared.

## Where things are

| Change | File |
| --- | --- |
| Prices, menus, "coming soon" messages | `src/config.ts` |
| Exchange rates for "Show prices in" | `src/data/rates.json`. Every `npm run build` refreshes it from the European Central Bank; `npm run rates` does only that. Checkout still charges US dollars |
| A guide in Docs | a Markdown file in `src/content/docs`. `group` and `order` place it, and the search reads its text by itself |
| The sections of Docs | `src/lib/groups.ts` |
| A page | `src/pages`, made of the parts in `src/sections` |
| Colours, type, buttons | `src/styles/base.css` |
| How each page's opening section fits one screen | `src/styles/stage.css` |
| The mascot and its costumes | `src/mascot` |
| Scroll scenes, the mascot that follows, and where it stands (`Perch`) | `src/scroll` |
| Screenshots of the app, all with made-up data | `public/shots`, listed in `src/scroll/Shot.tsx` |
| Apps in the Connections search | `src/data/apps.ts` |

## What is not connected yet

There is no server behind this site. These show a friendly message in place of an error:

- **Ask for an invite** (Pricing): the email is checked, but never sent or saved. Connect it in `requestInvite` in `src/lib/api.ts`; the form already handles success, failure and "not ready".
- **Ask for access**, **desktop app** and **phone app** (Get Ubyss): replace each `SoonButton` in `src/sections/Get.tsx` with a link when it is ready.
- **Privacy** and **Terms** say they are being written. Publish both before the invite form collects anything.

## Logos

Service logos in `src/data/logos.ts` come from [gilbarbara/logos](https://github.com/gilbarbara/logos) and [Simple Icons](https://simpleicons.org), both CC0. The names and marks belong to their owners. Geist, Geist Mono and Gabarito are under the SIL Open Font License.
