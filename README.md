# csv-to-json

A fast, static-first **CSV to JSON converter** built with **Next.js (App Router) + TypeScript**.

- Paste CSV or upload a `.csv` file
- Choose delimiter (comma/tab/semicolon/pipe)
- Download or copy JSON
- Privacy-friendly: conversion happens in the browser

## Local dev

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm start
```

## Environment

This app generates `robots.txt` and `sitemap.xml` using:

- `NEXT_PUBLIC_SITE_URL` (example: `https://csv-to-json.example.com`)

If not set, it falls back to `http://localhost:3000`.

## Future monetization (AdSense)

AdSense is **not** included yet (domain not ready). Later, once the domain is established, add:

- A lightweight ad component
- A cookie/consent notice if required
- Policy updates (privacy/terms)

## Deploy

Import the repo into **Vercel** and set `NEXT_PUBLIC_SITE_URL` in the Vercel project settings.
