# Demo catalog

The site behind https://demos.revoria-limited.com: a catalog of 180 SaaS kits and 87 ready-made websites, in English (`/`) and Turkish (`/tr/`). Every card leads to a page with a description, pictures and a button that opens the live demo.

It is a static [Astro](https://astro.build) site without a database.

## Commands

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # writes dist/
```

`Dockerfile` builds the site and serves it with nginx.

## Where things are

| Path | What it holds |
|---|---|
| `src/content/demos/<name>.md` | One card: name, type, category, short description, link to the live demo |
| `src/content/details/<name>.json` | The texts of its page, in English and Turkish |
| `src/content/galleries/<name>.json` | The list of its pictures per language; the files are on a CDN, see `src/pictures.ts` |
| `src/content.config.ts` | What these files must contain. The build stops when something is missing |
| `src/i18n/ui.ts` | All other words of the site and the WhatsApp number of each language |

The type `nuvex` in a card stands for every ready-made website, `kit` for a SaaS kit.

People, companies, figures and prices in the pictures are samples.
