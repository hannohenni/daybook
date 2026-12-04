# Daybook — Annual Leave Planner

A private-by-design, installable Progressive Web App for planning annual leave. The app calculates the actual working days in selected leave periods and excludes non-working weekdays and saved public holidays.

## Features

- Personal name and annual leave entitlement.
- Configurable working days of the week.
- Public holidays added manually, imported from `.ics` / `.ical`, or loaded automatically by country and subdivision (including Germany → North Rhine-Westphalia, `DE-NW`).
- Date-range leave planning with inclusive dates, notes, live working-day calculations, and year-by-year split for periods crossing New Year.
- Yearly balances, CSV import/export, and print-ready PDF export (choose “Save as PDF” in the print dialog).
- Local browser storage and an offline app shell after first load.

## Source

The complete static project is stored as ordered ZIP fragments under [`.source-parts/`](./.source-parts/). Reassemble and extract it with:

```bash
cat .source-parts/daybook-source.zip.part-* > daybook-source.zip
unzip -q daybook-source.zip
```

This creates the `annual-leave-planner/` project folder.

## Deployment

The repository-level workflow in `.github/workflows/deploy.yml` reconstructs the source archive, then deploys the app to GitHub Pages whenever a commit is pushed to `main`.

GitHub Pages URL: <https://hannohenni.github.io/daybook/>

## Run locally

After extracting the source, serve the `annual-leave-planner` folder:

```bash
cd annual-leave-planner
python -m http.server 8080
```

Open <http://localhost:8080>.

## Public holiday data

Automatic holiday loading uses the Nager.Date REST API v4: <https://nagerholidays.com/api/v4/Holidays/{countryCode}/{year}>. Region-specific holidays are matched using ISO 3166-2 subdivision codes. Fresh holiday data needs an internet connection; saved holidays remain available offline. Please verify applicable dates with your employer or relevant authority, especially company-specific closures.

## Privacy and storage

Settings, holidays, and leave periods are stored in the browser's `localStorage` on the current device. They are not uploaded to a Daybook server. Only when you explicitly load official holidays does the app contact Nager.Date; no personal leave details are sent. Export a CSV backup before clearing browser data or changing devices.

## Install on a phone

- **Android / desktop Chromium:** open the hosted page and use the browser's Install app command.
- **iPhone / iPad:** open the hosted page in Safari, tap Share, then choose **Add to Home Screen**.
