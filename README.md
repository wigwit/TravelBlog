# Travel Blog — Personal travel diary

A journal-style site for a local guide: top tabs open **popup pages** for **Before going**, **Places**, **Stories**, and **Book a tour with me**. Feels like a personal notebook, not a commercial landing page.

Built with **Next.js**, **Tailwind CSS**, and **Leaflet** (OpenStreetMap — no map API key required).

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customize your content

Edit the files under `src/data/` — no need to touch components for day-to-day updates:

| File | What to change |
|------|----------------|
| `site.ts` | Diary title, author, region, cover note, booking intro, walk types, contact |
| `places.ts` | Map center and spots to visit (`lat`, `lng`, category, blurb) |
| `stories.ts` | Travel stories (title, date, teaser, paragraphs) |
| `tips.ts` | Emergency numbers, SIM/WiFi, money, etiquette — grouped cards |
| `story.ts` | Guide bio, photo, credentials (shown in Book a tour panel) |

### Map coordinates

Use [Google Maps](https://maps.google.com) or [OpenStreetMap](https://www.openstreetmap.org): right-click a location → copy latitude/longitude into `places.ts`.

Set `mapCenter` to your city so the map opens in the right area.

### Images

Portrait URL is in `story.ts`. Replace with your own photo or use `public/photos/guide.jpg`.

## Deploy

Works on [Vercel](https://vercel.com), Netlify, or any Node host:

```bash
npm run build
npm start
```

## Project structure

```
src/
  app/           # Layout, global styles, home page
  components/    # Header, map, tips, story, contact
  data/          # Your editable content
```

## Next steps (optional)

- Add blog posts with `app/blog/[slug]/page.tsx`
- Connect a booking form (Formspree, Cal.com, Tally)
- Swap Leaflet for Mapbox if you need custom styles
- Add i18n for multiple languages
