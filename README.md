# Haymount Hub

A simple, fast, mobile-friendly landing page that sits in front of the
official [Haymount UMC website](https://www.haymountumc.com/) (built on
Tithely). It gives people big, clear tiles for the things they actually
come to the site for — Give, Events, Sermons, Watch Live, and more — and
a live-updating **Upcoming Events** feed pulled automatically from the
church's calendar. Every tile and event opens the real page on
haymountumc.com in a new tab, so nothing is duplicated or "faked" —
this is a front door, not a replacement.

**Click here for App:** [Haymount Hub Link](https://aryan-kandula.github.io/haymount-hub/)

---

## How it works

- **Static site** — plain HTML/CSS/JS, no build step, no framework. Same
  approach as your Task Manager Pro and portfolio projects.
- **Installable on phones** — `manifest.json` + icons let people tap
  "Add to Home Screen" (Safari/Chrome) and get a real app icon that opens
  full-screen, no browser bar. There's also a thumb-reachable quick-action
  bar pinned to the bottom of the screen on phones (Give / Events / Live /
  Sermons) so the most-used actions are always one tap away.
- **App-shell feel** — a slim top bar (`js/app.js`) fades in as you scroll,
  with quick access back to the top and to Give, plus gentle scroll-reveal
  animations on tiles/events/give-cards and a subtle "beacon" glow/twinkle.
  Everything respects `prefers-reduced-motion` and degrades gracefully if
  JavaScript fails to load (content stays visible either way).
- **Built for real-world phones** — layout breakpoints are defined in `em`
  units, not `px`, so the mobile layout kicks in appropriately even for
  people who've turned up their device's text size, not just narrow
  screens. Pinch-zoom is never disabled.
- **`data/events.json`** — a small file with the next several upcoming
  events (title, date, time, location, short description, link). The
  page fetches this file and renders event cards.
- **`.github/workflows/update-events.yml`** — a GitHub Action that runs
  once a day (and can also be run manually), calls
  `scripts/fetch-events.js`, and commits the refreshed `data/events.json`
  automatically. You never have to touch it.
- **`scripts/fetch-events.js`** — downloads
  `https://www.haymountumc.com/events.ics` (a public calendar feed the
  Tithely site already publishes), parses it, drops past events, and
  collapses standing weekly services (like the 9AM/11AM Sunday services)
  into a single "Weekly" card instead of repeating it every week.

Because this reads a calendar feed instead of scraping the page's HTML,
it keeps working even if the church redesigns their Tithely site later.
