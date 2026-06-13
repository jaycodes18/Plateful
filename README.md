# Plateful

**No good food goes to waste.**

Plateful is an AI-powered food rescue platform that routes surplus food from restaurants and stores to nearby shelters in minutes, not days.

Built for STEMINATE Hacks 2026. Theme: AI x Social Good.

## The Problem

Every day, restaurants and grocery stores throw away tons of perfectly edible food while shelters a few blocks away run out of meals. The gap is not food availability, it is coordination. Food expires in hours, but donations still run on phone calls and spreadsheets, so by the time anyone connects a donor to a shelter the food is already gone.

## What Plateful Does

Plateful is a two-sided platform:

- **Donors** (restaurants, grocery stores, caterers, individuals) post surplus food in under a minute: what it is, how much, dietary tags, and when it expires.
- **Shelters** see a live feed of donations ranked by AI for their specific needs and claim them with one click.

New users sign up with an account and pick their city, then everything in the app is scoped to that location.

## The AI Layer

The ranking engine lives in `src/utils/aiScoring.js`. It is a transparent, rule-based decision system (explainable, not a black box):

1. **Urgency Score (0 to 10):** computed from time to expiry. A tray of sandwiches expiring in 2 hours scores 10; canned goods expiring next month score 1. Urgent food floats to the top before it is wasted.
2. **Dietary Match Score (0 to 100%):** every shelter sets the dietary needs of its residents (Halal, Vegan, Gluten-Free, and more). The engine cross-references those needs against each donation's tags so the right food goes to the right shelter.
3. **Priority Score:** `(urgency x 0.6) + (dietary match x 0.4)`, the combined ranking each shelter sees. Change a shelter's dietary profile and the entire feed re-ranks instantly.
4. **Urgent alerts:** donations left unclaimed for 30+ minutes with urgency above 7 get a pulsing URGENT banner so they never slip through.
5. **Impact engine:** converts every claim into meals rescued, pounds saved, and CO2 avoided (1 lb of rescued food is about 3.8 lbs of CO2).

## Features

- Account onboarding: create an account, choose a role (donor or shelter), then select your city.
- Multi-city support across 6 metros (New York, Los Angeles, Chicago, San Francisco, Houston, Seattle), each with its own donations, shelters, and map, switchable any time.
- Landing page with live impact counters.
- Donor portal: post donations and track claim status with live countdowns.
- Shelter portal: AI-ranked donation feed, filters, and one-click claiming with pickup details.
- Live map (Leaflet + OpenStreetMap): color-coded urgency pins placed on real, on-land locations.
- Impact dashboard: animated counters, category chart, activity feed, and a donor leaderboard.

## Running It

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (Vite uses http://localhost:5173 by default). The app seeds itself with realistic demo data on first load. No API keys, no backend, no configuration.

To reset the demo data, clear the site's localStorage (DevTools, then Application, then Local Storage, then Clear) and refresh.

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS |
| Routing | React Router v6 |
| Map | Leaflet + OpenStreetMap (no API key) |
| Data | localStorage (demo mode) |
| Ranking engine | Pure JavaScript, fully transparent and explainable |

## AI Usage and Disclosure

In the spirit of transparency:

- **AI inside the product:** Plateful's "AI" is a rule-based ranking and decision engine (urgency scoring plus dietary matching). It is deterministic and explainable. It is not a machine learning model and does not call any external AI APIs.
- **AI tools used to build it:** this project was developed with the help of AI coding assistants (Cursor and Claude) for scaffolding, UI, and refactoring. All architecture and product decisions were made by the team.

## Social Impact

- 40% of food in the US is wasted while 1 in 8 Americans is food insecure.
- Food waste produces roughly 8% of global greenhouse gas emissions.
- Plateful attacks food waste, hunger, and emissions with one coordination layer.
