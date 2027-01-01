# Aron Roberts

The site at [aronroberts.com](https://aronroberts.com). The front door opens the technical portfolio and the author catalog.

It is a [Next.js](https://nextjs.org/docs) App Router app. Next.js 16 is pinned in `package.json`. It is not a static export.

## Local development

Node.js 20.9 or newer. This repository is set up for Node.js 22.

```bash
npm install
npm run dev
```

The dev server is http://127.0.0.1:3000.

```bash
npm run build
npm run start
```

`npm run start` serves the production build on the same address.

Google Fonts load from the browser, so a built page needs a network connection to show those typefaces.

## Deploy on Netlify

Production deploys from `master`. Netlify runs the Next.js runtime through its OpenNext adapter. That adapter is applied on each build. Do not add `@netlify/plugin-nextjs` to `package.json`, and do not pin a version of it.

`netlify.toml` sets the build:

| Setting | Value |
| --- | --- |
| Base directory | repository root |
| Build command | `npm run build` |
| Publish directory | `.next` |
| Node.js | 22 |

Leave the publish directory as `.next`. Do not point it at `out`.

No environment variables are required to build or serve the site.

`next.config.js` is part of the deploy. It sends the security headers and the permanent redirect from `/author/freedom-day` to `/author/false-continuity`.

Crawlers can read `/robots.txt`, `/sitemap.xml`, `/llms.txt`, and `/llms-full.txt`. Markdown versions of the public pages are under `/md`. Security contact details are in `/.well-known/security.txt`.

A push to `master` builds and publishes the production site. A pull request gets a deploy preview. Netlify reports that preview with the header, redirect, and pages-changed checks.
