# 🌉 FoodBridge — Rescue Food. Feed People.

**AI-powered food rescue platform connecting surplus food to homeless shelters.**

Built for STEMINATE HACKS 2026 · Theme: AI × Social Good

---

## The Problem

Every day, restaurants and grocery stores throw away tons of perfectly edible food while homeless shelters a few blocks away run out of meals. The gap isn't food availability — it's **coordination**. By the time anyone connects a donor to a shelter, the food has expired.

## What FoodBridge Does

FoodBridge is a two-sided platform:

- **Donors** (restaurants, grocery stores, individuals) post surplus food in under a minute — what it is, how much, dietary tags, and when it expires.
- **Shelters** see a live feed of donations **ranked by AI** for their specific needs, and claim them with one click.

## The AI Layer

This isn't a chatbot — it's a logistics intelligence engine (`src/utils/aiScoring.js`):

1. **Urgency Score (1–10)** — computed from time-to-expiry. A tray of sandwiches expiring in 2 hours scores 10; canned goods expiring next month score 1. Urgent food floats to the top before it's wasted.
2. **Dietary Match Score (0–100%)** — every shelter sets the dietary needs of its residents (halal, vegan, gluten-free, etc.). The AI cross-references those needs against each donation's tags so the *right* food goes to the *right* shelter.
3. **Priority Score** — `(urgency × 0.6) + (dietary match × 0.4)`, the combined ranking each shelter sees. Change your shelter's dietary profile and watch the entire feed re-rank instantly.
4. **Urgent alerts** — donations unclaimed for 30+ minutes with urgency above 7 get a pulsing URGENT banner so they never slip through.
5. **Impact engine** — converts every claim into meals rescued, pounds saved, and CO2 avoided (1 lb of rescued food ≈ 3.8 lbs of CO2).

## Features

- 🏠 **Landing page** with live impact counters
- 📦 **Donor portal** — post donations, track claim status with live countdowns
- 🏘️ **Shelter portal** — AI-ranked donation feed, filters, one-click claiming with pickup details
- 🗺️ **Live map** (Leaflet + OpenStreetMap) — color-coded urgency pins across the city
- 📊 **Impact dashboard** — animated counters, category chart, activity feed, donor leaderboard

## Running It

Requires [Node.js](https://nodejs.org) 18+.

```bash
npm install
npm run dev
```

Open http://localhost:5173 — the app seeds itself with realistic demo data on first load. No API keys, no backend, no configuration.

> To reset the demo data, clear the site's localStorage (DevTools → Application → Local Storage → Clear) and refresh.

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS |
| Routing | React Router v6 |
| Map | Leaflet + OpenStreetMap (no API key) |
| Data | localStorage (demo mode) |
| AI scoring | Pure JavaScript — fully transparent and explainable |

## Social Impact

- **40%** of food in the US is wasted while **1 in 8** Americans is food insecure
- Food waste produces ~**8%** of global greenhouse gas emissions
- FoodBridge attacks food waste, hunger, and emissions with one coordination layer
