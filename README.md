# Daybook — Annual Leave Planner / Urlaubsplaner

An installable, offline-capable PWA for planning annual leave. The full interface is available in **English and German**. It follows the browser language on first launch (German browsers start in German); the language can be changed at any time using the selector in the app and is remembered on the device.

Ein installierbarer, offlinefähiger PWA-Jahresurlaubsplaner mit vollständiger **deutscher und englischer** Benutzeroberfläche. Beim ersten Start wird die Browsersprache übernommen (deutsche Browser starten auf Deutsch). Die Sprache lässt sich jederzeit in der App umstellen und wird auf dem Gerät gespeichert.

## Live app

**[https://hannohenni.github.io/daybook/](https://hannohenni.github.io/daybook/)**

## Features / Funktionen

- Personal name and annual leave entitlement / Name und jährlicher Urlaubsanspruch
- Configurable working weekdays / Individuell einstellbare Arbeitstage
- Manual holidays, calendar import (`.ics` / `.ical`) and automatic country/region holiday lists, including Germany → North Rhine-Westphalia (`DE-NW`) / Manuelle Feiertage, Kalenderimport und automatische Feiertagslisten nach Land und Region, einschließlich Deutschland → Nordrhein-Westfalen
- Leave periods with inclusive date ranges, notes, live working-day calculations and a year-by-year split across New Year / Urlaubszeiträume mit inklusiven Datumsangaben, Notizen, Berechnung der Arbeitstage und jährlicher Aufteilung bei Jahreswechsel
- CSV import/export, print-ready PDF export, and a full JSON backup export/import covering all settings, holidays and leave periods / CSV-Import und -Export, druckfertiger PDF-Export sowie ein kompletter JSON-Backup-Export und -Import mit allen Einstellungen, Feiertagen und Urlaubszeiträumen
- Year selectors cover ten years back and ten years ahead of the current year / Die Jahresauswahl umfasst zehn Jahre zurück und zehn Jahre voraus
- Local browser storage and offline app shell after first load / Lokale Speicherung im Browser und Offline-Grundfunktionen nach dem ersten Laden

## Source

The complete static project is stored as ordered ZIP fragments under [`.source-parts/`](./.source-parts/). Reassemble and extract it with:

```bash
cat .source-parts/daybook-source.zip.part-* | base64 -d > daybook-source.zip
unzip -q daybook-source.zip
```

This creates the `annual-leave-planner/` project folder.

## Deployment

The repository-level workflow in `.github/workflows/deploy.yml` reconstructs the source archive, then deploys the app to GitHub Pages whenever a commit is pushed to `main`.

## Run locally

After extracting the source, serve the `annual-leave-planner` folder:

```bash
cd annual-leave-planner
python -m http.server 8080
```

Open <http://localhost:8080>.

## Public holiday data / Feiertagsdaten

Automatic holiday loading uses the Nager.Date API. Fresh holiday data needs an internet connection; saved holidays remain available offline. Please verify applicable dates with your employer or relevant authority, especially company-specific closures.

Zum automatischen Laden von Feiertagen wird die Nager.Date-API verwendet. Zum Abrufen neuer Feiertage ist eine Internetverbindung erforderlich; gespeicherte Feiertage bleiben offline verfügbar. Bitte prüfe die für dich geltenden Feiertage zusätzlich mit deinem Arbeitgeber bzw. der zuständigen Stelle.

## Privacy / Datenschutz

Settings, holidays and leave periods are stored in the browser's `localStorage` on the current device. They are not uploaded to a Daybook server. Only when you explicitly load official holidays does the app contact Nager.Date; no personal leave details are sent. Export a full backup (JSON) before clearing browser data or changing devices.

Einstellungen, Feiertage und Urlaubszeiträume werden lokal im Browser (`localStorage`) gespeichert und nicht auf einen Daybook-Server übertragen. Nur beim ausdrücklichen Abruf offizieller Feiertage wird Nager.Date kontaktiert; persönliche Urlaubsdaten werden dabei nicht übertragen. Exportiere vor dem Löschen der Browserdaten oder vor einem Gerätewechsel eine vollständige Sicherung (JSON).

## Install on mobile / Installation auf Mobilgeräten

- **Android / desktop Chromium:** use the browser's Install app command.
- **iPhone / iPad:** open in Safari, tap Share, then choose **Add to Home Screen**.
