# AI Spend Ledger

A free, private tracker for AI subscriptions, built with plain HTML, CSS and JavaScript. There is no framework, no build step and no dependencies. It shows monthly and yearly spend, how that splits by category, upcoming renewals, and how much goes to tools you've marked idle.

## Run it

Open `index.html` in a browser. That's all. The tracker itself lives on `tracker.html`, linked from the landing page.

If you prefer a local server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

The two typefaces (IBM Plex Sans and Newsreader) load from Google Fonts. Offline, the page falls back to system fonts.

## Features

- A landing page that introduces the product and previews your numbers, and a separate tracker page where the work happens
- Monthly and yearly totals, with yearly plans normalised to a monthly cost
- Spend breakdown by category
- Renewal countdowns, highlighted when due within 7 days
- Mark tools active or idle and see what idle tools cost
- Add and remove subscriptions with form validation
- Export the ledger to CSV
- Data saved in the browser (`localStorage`); nothing is sent anywhere
- Keyboard accessible and responsive down to phone widths

## Project structure

```
.
├── index.html              Landing page: intro, how it works, features, FAQ
├── tracker.html            The tracker: form, totals, breakdown, table
├── assets/
│   └── favicon.svg
├── css/
│   ├── tokens.css          Colours, fonts, sizes (CSS variables)
│   ├── base.css            Reset, focus styles, buttons
│   ├── layout.css          Header, hero, sections, FAQ, footer
│   └── ledger.css          Form, summary, breakdown, table (tracker page only)
└── js/
    ├── store.js            State, localStorage persistence, cross-tab sync
    ├── csv.js              CSV export
    ├── data/
    │   ├── categories.js   Category ids, labels, colours
    │   └── seed.js         Sample data for first visit
    ├── lib/
    │   ├── h.js            Small DOM builder (text is always escaped)
    │   ├── icons.js
    │   ├── dates.js        Local-time date helpers
    │   ├── money.js        Currency formatting
    │   └── calc.js         Cost normalisation and summaries
    ├── pages/
    │   ├── home.js         Landing page entry point
    │   └── tracker.js      Tracker page entry point
    └── components/
        ├── slip.js         Live statement in the hero (landing page)
        ├── summary.js
        ├── breakdown.js
        ├── table.js
        └── form.js
```

Scripts are plain files loaded in order by each page (`index.html`, `tracker.html`) and share one `window.AISpend` namespace. They are deliberately not ES modules, because browsers block module scripts on `file://` pages and this way the site works by double-clicking it.

## Customising

- **Colours and fonts:** edit the variables in `css/tokens.css`.
- **Categories:** edit `js/data/categories.js`. Saved subscriptions reference a category by `id`.
- **Sample data:** edit `js/data/seed.js`. It only appears when no saved data exists.
- **Landing copy:** edit the hero, steps, features and FAQ sections in `index.html`.
- **Adding a page:** copy `tracker.html`, load only the scripts it needs, and add its entry file under `js/pages/`.

## Deployment

Upload the folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, S3). No build command is needed; the publish directory is the project root. Both pages use relative links, so the site also works from a sub-folder.
