# Daybook — Annual Leave Planner

A small, installable Progressive Web App for planning annual leave. It calculates leave usage from the working days you select and excludes weekends, non-working weekdays, and saved public holidays.

## Features

- English and German interface with a persistent language selector. The initial language follows the browser language where possible.

- Personal settings: name, annual entitlement, and a configurable working week.
- Public holidays: add dates manually, import `.ics` / `.ical` calendar files, or fetch official public holidays by country and region through the Nager.Date API (the selected year and following year are fetched together to cover New Year periods).
- Country and region presets for Germany, Austria, and Switzerland. Germany includes all 16 federal states, including North Rhine-Westphalia (`DE-NW`). Other countries can be entered using ISO codes.
- Leave periods with inclusive start and end dates, a live working-day calculation, notes, and a year-by-year split for periods crossing New Year.
- Annual balance calculated separately for each calendar year. Overlapping periods are rejected when entered manually; CSV imports skip exact duplicates.
- CSV export and import for carrying plans between years or devices.
- Full backup: export everything — settings, holidays and leave periods — as a single JSON file, and restore it later with Import backup. Importing a backup replaces all current data on this device.
- Year selectors are free-text fields with suggestions from ten years back up to 2063 (regular retirement at 67); enter any year between 1900 and 2100, plus any years your leave periods fall in.
- Print-ready PDF export (choose “Save as PDF” in the browser print dialog).
- Local-first storage and an offline app shell. No account or server is required.

## Live app

**[https://hannohenni.github.io/daybook/](https://hannohenni.github.io/daybook/)**

## Run locally

The app is static. Serve this folder from a local web server (service workers do not work from a `file://` URL):

```bash
python -m http.server 8080
```

Then open <http://localhost:8080>.

## Deployment

This repository deploys itself to GitHub Pages: every push to `main` runs the workflow in `.github/workflows/deploy.yml`, which publishes the files in this folder. No build step is needed.

## Public holiday data

Automatic holiday loading uses the public Nager.Date REST API v4: `https://nagerholidays.com/api/v4/Holidays/{countryCode}/{year}`. The app filters country-wide public holidays and holidays whose `subdivisionCodes` contain the selected ISO 3166-2 region code. Internet access is needed to fetch new data; saved holidays remain available offline. Please verify the applicable holidays with your employer or the relevant authority, especially for company-specific closures.

## Privacy and storage

Settings, holidays, and leave periods are stored in the browser's `localStorage` on the current device. They are not uploaded to a Daybook server. The only external service the app contacts is Nager.Date when you explicitly load official holiday data; no personal leave details are sent. Clearing browser data will remove the saved plan, so use the full backup export (JSON) for a backup or for transferring plans to another device. The interface uses system fonts so the app shell does not depend on a font CDN.

## Install on a phone

- **Android / desktop Chromium:** open the hosted page and use the Daybook install prompt (or the browser's Install app command).
- **iPhone / iPad:** open the hosted page in Safari, tap Share, then choose **Add to Home Screen**.
