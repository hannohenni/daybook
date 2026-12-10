'use strict';

const STORAGE_KEY = 'daybook.annualLeave.v1';
const BACKUP_FORMAT = 'daybook-backup';
const BACKUP_VERSION = 1;
const YEAR_SPAN_PAST = 10;
const RETIREMENT_YEAR = 2063; // regular retirement age 67 (born ~1996)
const YEAR_SPAN_FUTURE = Math.max(10, RETIREMENT_YEAR - new Date().getFullYear());
const HOLIDAY_API = 'https://nagerholidays.com/api/v4/Holidays';
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DE_TRANSLATIONS = {
  'ANNUAL LEAVE':'JAHRESURLAUB','WORKSPACE':'ARBEITSBEREICH','Main navigation':'Hauptnavigation',
  'Plan leave':'Urlaub planen','Settings':'Einstellungen','Your data stays yours':'Deine Daten bleiben bei dir',
  'Saved on this device':'Auf diesem Gerät gespeichert','Install Daybook':'Daybook installieren','Install':'Installieren',
  'OFFLINE READY':'OFFLINE BEREIT','YOUR TIME, WELL PLANNED':'DEINE ZEIT, GUT GEPLANT',
  'Make room for time off.':'Schaffe Raum für freie Zeit.','Plan your breaks, see the real working days, and keep track of what’s left.':'Plane deine Auszeiten, sieh die tatsächlichen Arbeitstage und behalte deinen Resturlaub im Blick.',
  'Import':'Importieren','Export':'Exportieren',
  'Please enter a valid year.':'Bitte gib ein gültiges Jahr ein.',
  'Backup export ready':'Backup-Export ist bereit',
  'Backup restored: {periods} leave periods, {holidays} public holidays.':'Backup wiederhergestellt: {periods} Urlaubszeiträume, {holidays} Feiertage.',
  'Replace all current data with this backup?':'Alle aktuellen Daten durch dieses Backup ersetzen?',
  'The backup file could not be read.':'Die Backup-Datei konnte nicht gelesen werden.',
  'This file is not a Daybook backup.':'Diese Datei ist kein Daybook-Backup.',
  'Viewing leave balance for':'Urlaubsübersicht für','Leave balance year':'Jahr der Urlaubsübersicht',
  'Your entitlement is applied separately to each calendar year.':'Dein Jahresanspruch wird für jedes Kalenderjahr separat berücksichtigt.',
  'Days remaining':'Verbleibende Tage','days':'Tage','day':'Tag','Annual entitlement':'Jahresurlaub','Your yearly allowance':'Dein jährlicher Urlaubsanspruch',
  'Days planned':'Geplante Tage','No leave booked yet':'Noch kein Urlaub eingetragen','No leave booked in this year':'In diesem Jahr ist noch kein Urlaub eingetragen',
  'Planned periods':'Geplante Urlaubszeiträume','Across all calendar years':'Über alle Kalenderjahre hinweg',
  'NEW TIME OFF':'NEUER URLAUB','Plan a leave period':'Urlaubszeitraum planen','Choose your first and last day. We’ll count only your working days.':'Wähle den ersten und letzten Urlaubstag. Es werden nur deine tatsächlichen Arbeitstage gezählt.',
  'Start date':'Startdatum','End date':'Enddatum','inclusive':'einschließlich','(inclusive)':'(einschließlich)',
  'Note':'Notiz','optional':'optional','(optional)':'(optional)','e.g. Summer break, family visit…':'z. B. Sommerurlaub, Familienbesuch …',
  'Your working days':'Deine Arbeitstage','Choose a date range to see the calculation.':'Wähle einen Zeitraum, um die Berechnung zu sehen.',
  'Add to my plan':'Zum Urlaubsplan hinzufügen','Dates are counted inclusively':'Start- und Enddatum werden mitgezählt',
  'YOUR YEAR AT A GLANCE':'DEIN JAHR IM ÜBERBLICK','Leave overview':'Urlaubsübersicht','A quick look at your planned time off.':'Ein kurzer Überblick über deinen geplanten Urlaub.',
  'Planned':'Geplant','Remaining':'Verbleibend','Leave days in selected year':'Urlaubstage im ausgewählten Jahr',
  'THE PLAN':'DEIN PLAN','Your leave periods':'Deine Urlaubszeiträume','All your planned time off, including periods that cross into another year.':'Alle geplanten Urlaubszeiten – auch Zeiträume, die ins nächste Jahr reichen.',
  'Clear all':'Alle löschen','Nothing planned just yet':'Noch nichts geplant','Add your first leave period above. Your weekends and public holidays won’t use up any leave days.':'Füge oben deinen ersten Urlaubszeitraum hinzu. Wochenenden und Feiertage werden nicht auf deinen Urlaub angerechnet.',
  'Plan your first break':'Erste Auszeit planen','A little more time for what matters.':'Mehr Zeit für das, was dir wichtig ist.',
  'Review your settings':'Einstellungen prüfen','Back to your plan':'Zurück zum Urlaubsplan',
  'MAKE IT YOURS':'MACH ES ZU DEINEM PLAN','Your leave settings.':'Deine Urlaubseinstellungen.','Set up your working week and the holidays that matter where you live.':'Lege deine Arbeitstage und die Feiertage an deinem Wohnort fest.',
  'Changes save automatically':'Änderungen werden automatisch gespeichert','Your details':'Deine Angaben','A few basics to personalise your leave plan.':'Ein paar Angaben zur Personalisierung deines Urlaubsplans.',
  'Your name':'Dein Name','e.g. Alex Morgan':'z. B. Alex Mustermann','Annual leave entitlement':'Jährlicher Urlaubsanspruch','days / year':'Tage / Jahr','The same yearly allowance is used for each calendar year.':'Der gleiche Jahresanspruch gilt für jedes Kalenderjahr.',
  'Your working week':'Deine Arbeitswoche','Select the days you are normally expected to work.':'Wähle die Wochentage aus, an denen du normalerweise arbeitest.',
  'Working days':'Arbeitstage','MON':'MO','TUE':'DI','WED':'MI','THU':'DO','FRI':'FR','SAT':'SA','SUN':'SO',
  'Only selected weekdays can count as annual leave. Public holidays are excluded as well.':'Nur ausgewählte Wochentage können als Urlaubstage zählen. Gesetzliche Feiertage werden ebenfalls ausgeschlossen.',
  'Public holidays':'Feiertage','Add the days your workplace observes as public holidays.':'Füge die Feiertage hinzu, die an deinem Arbeitsort gelten.',
  'Find official public holidays':'Gesetzliche Feiertage finden','Load holidays automatically for your country and region.':'Lade Feiertage automatisch für dein Land und deine Region.',
  'ONLINE':'ONLINE','Country':'Land','Germany':'Deutschland','Austria':'Österreich','Switzerland':'Schweiz','Other country…':'Anderes Land …',
  'State / region':'Bundesland / Region','ISO country code':'ISO-Ländercode','ISO region code':'ISO-Regionscode',
  '(optional)':'(optional)','e.g. FR':'z. B. FR','e.g. FR-IDF':'z. B. FR-IDF','Year':'Jahr','Load holidays':'Feiertage laden',
  'Holiday data provided by Nager.Date. Check local rules and employer-specific days before relying on the list.':'Die Feiertagsdaten stammen von Nager.Date. Prüfe örtliche Regelungen und betriebliche Schließtage, bevor du dich auf die Liste verlässt.',
  'Added holidays':'Hinzugefügte Feiertage','Add a holiday manually':'Feiertag manuell hinzufügen','Date':'Datum','Name':'Name',
  'e.g. Company closure':'z. B. Betriebsschließung','Add holiday':'Feiertag hinzufügen','Import from a calendar':'Aus Kalender importieren',
  'Choose an .ics or .ical file exported from your calendar. All-day and multi-day events are supported.':'Wähle eine .ics- oder .ical-Datei aus deinem Kalender. Ganztägige und mehrtägige Termine werden unterstützt.',
  'Choose calendar':'Kalender auswählen','YOUR SETUP':'DEINE EINSTELLUNGEN','days of annual leave':'Tage Jahresurlaub',
  'working days each week':'Arbeitstage pro Woche','public holidays saved':'Gespeicherte Feiertage',
  'Daybook works offline after your first visit. Your plans and settings stay in this browser on this device.':'Daybook funktioniert nach dem ersten Besuch auch offline. Deine Pläne und Einstellungen bleiben in diesem Browser auf diesem Gerät gespeichert.',
  'One less thing to calculate':'Eine Berechnung weniger','Weekends, public holidays and non-working weekdays are automatically left out of your leave count.':'Wochenenden, Feiertage und arbeitsfreie Wochentage werden automatisch nicht als Urlaubstage gezählt.',
  'Your leave plan':'Dein Urlaubsplan','Your leave settings':'Deine Urlaubseinstellungen',
  'National holidays only':'Nur landesweite Feiertage','Nationwide only':'Nur landesweite Feiertage','Nationwide holidays only':'Nur landesweite Feiertage',
  'Your working days':'Deine Arbeitstage','Check your dates':'Prüfe deine Datumsangaben',
  'The end date must be on or after the start date.':'Das Enddatum muss am oder nach dem Startdatum liegen.',
  'This period overlaps an existing leave period. Remove or adjust the other entry first.':'Dieser Zeitraum überschneidet sich mit einem bereits eingetragenen Urlaub. Entferne den anderen Eintrag oder passe ihn an.',
  'This range contains no working days based on your current settings.':'Dieser Zeitraum enthält gemäß deinen aktuellen Einstellungen keine Arbeitstage.',
  'Select at least one working day.':'Wähle mindestens einen Arbeitstag aus.',
  'Remove all planned leave periods from this device?':'Alle geplanten Urlaubszeiträume von diesem Gerät entfernen?',
  'All leave periods cleared':'Alle Urlaubszeiträume gelöscht','Leave period removed':'Urlaubszeitraum entfernt','Public holiday removed':'Feiertag entfernt',
  'Public holiday added':'Feiertag hinzugefügt','Holiday added.':'Feiertag hinzugefügt.','That holiday is already on your list.':'Dieser Feiertag steht bereits auf deiner Liste.',
  'Choose a valid date and enter a holiday name.':'Wähle ein gültiges Datum und gib einen Feiertagsnamen ein.',
  'Enter a valid two-letter ISO country code first.':'Gib zuerst einen gültigen zweistelligen ISO-Ländercode ein.',
  'The region code should look like {region}.':'Der Regionscode sollte etwa so aussehen: {region}.',
  'Loading…':'Wird geladen …','Loaded {total} public holidays for {country}{region} across {year} and {nextYear}; {added} new dates added.':'{total} Feiertage für {country}{region} für {year} und {nextYear} geladen; {added} neue Einträge hinzugefügt.',
  '{count} new holiday added for {year} and {nextYear}':'{count} neuer Feiertag für {year} und {nextYear} hinzugefügt',
  '{count} new holidays added for {year} and {nextYear}':'{count} neue Feiertage für {year} und {nextYear} hinzugefügt',
  'You can still add dates manually or import a calendar.':'Du kannst weiterhin Daten manuell hinzufügen oder einen Kalender importieren.',
  'The holiday service returned an unexpected response for {year}.':'Der Feiertagsdienst hat für {year} eine unerwartete Antwort geliefert.',
  'Country or year {year} not available from the holiday provider.':'Land oder Jahr {year} ist beim Feiertagsanbieter nicht verfügbar.',
  'Holiday service returned {status} for {year}.':'Der Feiertagsdienst hat für {year} den Status {status} zurückgegeben.',
  '{count} calendar date found; {added} new holiday added.':'{count} Kalenderdatum gefunden; {added} neuer Feiertag hinzugefügt.',
  '{count} calendar dates found; {added} new holidays added.':'{count} Kalenderdaten gefunden; {added} neue Feiertage hinzugefügt.',
  '{count} calendar date imported':'{count} Kalenderdatum importiert','{count} calendar dates imported':'{count} Kalenderdaten importiert',
  'Could not read this calendar file: {error}':'Diese Kalenderdatei konnte nicht gelesen werden: {error}',
  'The CSV file does not contain any leave periods.':'Die CSV-Datei enthält keine Urlaubszeiträume.',
  'No valid start and end dates were found. Use Start date and End date columns, or the app’s exported CSV format.':'Es wurden keine gültigen Start- und Enddaten gefunden. Verwende die Spalten „Startdatum“ und „Enddatum“ oder das von der App exportierte CSV-Format.',
  'Start date':'Startdatum','End date':'Enddatum','Working days':'Arbeitstage','Note':'Notiz',
  'CSV export ready':'CSV-Export ist bereit','Allow pop-ups to create your PDF.':'Erlaube Pop-ups, um dein PDF zu erstellen.',
  'Annual leave plan':'Urlaubsplan','Time off, thoughtfully planned.':'Freizeit – sorgfältig geplant.','Prepared':'Erstellt am',
  'YOUR LEAVE OVERVIEW':'DEINE URLAUBSÜBERSICHT','annual days per year':'Urlaubstage pro Jahr','unique working days planned':'Eingeplante Arbeitstage',
  'leave periods':'Urlaubszeiträume','working days per week':'Arbeitstage pro Woche','Yearly balance':'Jahresübersicht','Planned leave periods':'Geplante Urlaubszeiträume',
  'PERIOD':'ZEITRAUM','DATES':'DATEN','YEAR BREAKDOWN':'AUFTEILUNG NACH JAHR','DAYS':'TAGE',
  'No leave periods have been added yet.':'Es wurden noch keine Urlaubszeiträume hinzugefügt.','No working days':'Keine Arbeitstage',
  'Your annual leave planner':'Dein Urlaubsplaner','Weekends, non-working days and saved public holidays are excluded.':'Wochenenden, arbeitsfreie Tage und gespeicherte Feiertage werden nicht mitgezählt.',
  'Allow pop-ups to create your PDF.':'Erlaube Pop-ups, um dein PDF zu erstellen.',
  'Select a date range':'Zeitraum auswählen','{count} working day to book':'{count} Arbeitstag einzuplanen','{count} working days to book':'{count} Arbeitstage einzuplanen',
  '{count} calendar day in this period · {excluded} day is excluded':'{count} Kalendertag in diesem Zeitraum · {excluded} Tag wird nicht gezählt',
  '{count} calendar days in this period · {excluded} days are excluded':'{count} Kalendertage in diesem Zeitraum · {excluded} Tage werden nicht gezählt',
  '{count} of {total} days planned in {year}':'{count} von {total} Tagen im Jahr {year} eingeplant',
  'In calendar year {year}':'Im Kalenderjahr {year}','Your leave usage in {year}.':'Dein Urlaubsverbrauch im Jahr {year}.',
  '{count} public holidays added':'{count} Feiertage hinzugefügt','{count} date':'{count} Datum','{count} dates':'{count} Daten',
  'No holidays saved for {year}. Load the official list, import a calendar, or add dates manually.':'Für {year} sind keine Feiertage gespeichert. Lade die offizielle Liste, importiere einen Kalender oder füge Daten manuell hinzu.',
  'Public holiday':'Feiertag','MANUAL':'MANUELL','CALENDAR':'KALENDER','Remove {name}':'{name} entfernen','Delete {name}':'{name} löschen',
  '{count} period':'{count} Zeitraum','{count} periods':'{count} Zeiträume','leave day':'Urlaubstag','leave days':'Urlaubstage',
  'This period overlaps an existing leave period. Remove or adjust the other entry first.':'Dieser Zeitraum überschneidet sich mit einem bereits eingetragenen Urlaub. Entferne den anderen Eintrag oder passe ihn an.',
  '{count} leave day added to your plan':'{count} Urlaubstag zum Plan hinzugefügt','{count} leave days added to your plan':'{count} Urlaubstage zum Plan hinzugefügt',
  '{count} leave periods imported':'{count} Urlaubszeiträume importiert','{count} leave periods imported, {duplicates} duplicates skipped':'{count} Urlaubszeiträume importiert, {duplicates} Duplikate übersprungen',
  '{count} imported; {errors} invalid rows skipped':'{count} importiert; {errors} ungültige Zeilen übersprungen',
  'Could not save locally. Check your browser storage.':'Speichern auf diesem Gerät fehlgeschlagen. Prüfe den verfügbaren Browserspeicher.',
  'Select at least one working day.':'Wähle mindestens einen Arbeitstag aus.',
  'date':'Datum','dates':'Daten','holiday':'Feiertag','holidays':'Feiertage','period':'Zeitraum','periods':'Zeiträume','Language':'Sprache','Daybook home':'Daybook-Startseite','Leave by month':'Urlaubstage nach Monat','Saved on this device. No account needed.':'Auf diesem Gerät gespeichert. Kein Konto erforderlich.',
  "Baden-Württemberg":"Baden-Württemberg",
  "Bavaria":"Bayern",
  "Berlin":"Berlin",
  "Brandenburg":"Brandenburg",
  "Bremen":"Bremen",
  "Hamburg":"Hamburg",
  "Hesse":"Hessen",
  "Mecklenburg-Vorpommern":"Mecklenburg-Vorpommern",
  "Lower Saxony":"Niedersachsen",
  "North Rhine-Westphalia":"Nordrhein-Westfalen",
  "Rhineland-Palatinate":"Rheinland-Pfalz",
  "Saarland":"Saarland",
  "Saxony":"Sachsen",
  "Saxony-Anhalt":"Sachsen-Anhalt",
  "Schleswig-Holstein":"Schleswig-Holstein",
  "Thuringia":"Thüringen",
  "Burgenland":"Burgenland",
  "Carinthia":"Kärnten",
  "Lower Austria":"Niederösterreich",
  "Upper Austria":"Oberösterreich",
  "Salzburg":"Salzburg",
  "Styria":"Steiermark",
  "Tyrol":"Tirol",
  "Vorarlberg":"Vorarlberg",
  "Vienna":"Wien",
  "Aargau":"Aargau",
  "Appenzell Ausserrhoden":"Appenzell Ausserrhoden",
  "Appenzell Innerrhoden":"Appenzell Innerrhoden",
  "Basel-Landschaft":"Basel-Landschaft",
  "Basel-Stadt":"Basel-Stadt",
  "Bern":"Bern",
  "Fribourg":"Freiburg",
  "Geneva":"Genf",
  "Glarus":"Glarus",
  "Grisons":"Graubünden",
  "Jura":"Jura",
  "Lucerne":"Luzern",
  "Neuchâtel":"Neuenburg",
  "Nidwalden":"Nidwalden",
  "Obwalden":"Obwalden",
  "St. Gallen":"St. Gallen",
  "Schaffhausen":"Schaffhausen",
  "Schwyz":"Schwyz",
  "Solothurn":"Solothurn",
  "Thurgau":"Thurgau",
  "Ticino":"Tessin",
  "Uri":"Uri",
  "Valais":"Wallis",
  "Vaud":"Waadt",
  "Zug":"Zug",
  "Zurich":"Zürich",
};
const LANGUAGE_NAMES = { en: 'English', de: 'Deutsch' };
function tr(text, values = {}) {
  let result = state.language === 'de' ? (DE_TRANSLATIONS[text] || text) : text;
  for (const [key, value] of Object.entries(values)) result = result.replaceAll(`{${key}}`, String(value));
  return result;
}
function unitCount(count, singular, plural) { return `${count} ${tr(count === 1 ? singular : plural)}`; }
function monthNames(style = 'short') {
  const locale = state.language === 'de' ? 'de-DE' : 'en-US';
  return Array.from({length:12}, (_, month) => new Intl.DateTimeFormat(locale, {month:style}).format(new Date(2024,month,1)));
}
function applyStaticLanguage() {
  const locale = state.language === 'de' ? 'de-DE' : 'en-US';
  document.documentElement.lang = state.language;
  document.title = state.language === 'de' ? 'Daybook — Urlaubsplaner' : 'Daybook — Annual leave planner';
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = state.language === 'de' ? 'Ein privater Urlaubsplaner, der deine tatsächlichen Arbeitstage berechnet.' : 'A simple, private annual leave planner that counts your actual working days.';
  const reverse = Object.fromEntries(Object.entries(DE_TRANSLATIONS).map(([en,de]) => [de,en]));
  const translate = value => state.language === 'de' ? (DE_TRANSLATIONS[value] || value) : (reverse[value] || value);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    if (!node.nodeValue.trim()) return;
    const leading = node.nodeValue.match(/^\s*/)?.[0] || '';
    const trailing = node.nodeValue.match(/\s*$/)?.[0] || '';
    const clean = node.nodeValue.trim();
    const translated = translate(clean);
    if (translated !== clean) node.nodeValue = `${leading}${translated}${trailing}`;
  });
  document.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el => {
    ['placeholder','aria-label','title'].forEach(attr => { if (el.hasAttribute(attr)) el.setAttribute(attr, translate(el.getAttribute(attr))); });
  });
  const picker = $('languageSelector'); if (picker) picker.value = state.language;
}

const REGIONS = {
  DE: [
    ['DE-BW','Baden-Württemberg'],['DE-BY','Bavaria'],['DE-BE','Berlin'],['DE-BB','Brandenburg'],['DE-HB','Bremen'],['DE-HH','Hamburg'],['DE-HE','Hesse'],['DE-MV','Mecklenburg-Vorpommern'],['DE-NI','Lower Saxony'],['DE-NW','North Rhine-Westphalia'],['DE-RP','Rhineland-Palatinate'],['DE-SL','Saarland'],['DE-SN','Saxony'],['DE-ST','Saxony-Anhalt'],['DE-SH','Schleswig-Holstein'],['DE-TH','Thuringia']
  ],
  AT: [['AT-1','Burgenland'],['AT-2','Carinthia'],['AT-3','Lower Austria'],['AT-4','Upper Austria'],['AT-5','Salzburg'],['AT-6','Styria'],['AT-7','Tyrol'],['AT-8','Vorarlberg'],['AT-9','Vienna']],
  CH: [['CH-AG','Aargau'],['CH-AR','Appenzell Ausserrhoden'],['CH-AI','Appenzell Innerrhoden'],['CH-BL','Basel-Landschaft'],['CH-BS','Basel-Stadt'],['CH-BE','Bern'],['CH-FR','Fribourg'],['CH-GE','Geneva'],['CH-GL','Glarus'],['CH-GR','Grisons'],['CH-JU','Jura'],['CH-LU','Lucerne'],['CH-NE','Neuchâtel'],['CH-NW','Nidwalden'],['CH-OW','Obwalden'],['CH-SG','St. Gallen'],['CH-SH','Schaffhausen'],['CH-SZ','Schwyz'],['CH-SO','Solothurn'],['CH-TG','Thurgau'],['CH-TI','Ticino'],['CH-UR','Uri'],['CH-VS','Valais'],['CH-VD','Vaud'],['CH-ZG','Zug'],['CH-ZH','Zurich']]
};

const $ = (id) => document.getElementById(id);
const nowYear = new Date().getFullYear();
const DEFAULT_STATE = {
  name: '', entitlement: 30, workdays: [1,2,3,4,5], country: 'DE', region: 'DE-NW', language: (navigator.language || '').toLowerCase().startsWith('de') ? 'de' : 'en',
  holidays: [], requests: []
};
let state = loadState();
let installPrompt = null;
let toastTimer = null;

function normalizeState(stored) {
  if (!stored || typeof stored !== 'object') return structuredCloneSafe(DEFAULT_STATE);
  return {
    ...structuredCloneSafe(DEFAULT_STATE), ...stored,
    language: stored.language === 'de' ? 'de' : stored.language === 'en' ? 'en' : DEFAULT_STATE.language,
    entitlement: Number.isFinite(Number(stored.entitlement)) ? Number(stored.entitlement) : 30,
    workdays: Array.isArray(stored.workdays) ? stored.workdays.map(Number).filter(n => n >= 0 && n <= 6) : [1,2,3,4,5],
    holidays: Array.isArray(stored.holidays) ? stored.holidays : [],
    requests: Array.isArray(stored.requests) ? stored.requests : []
  };
}
function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return normalizeState(stored);
  } catch (error) {
    console.warn('Could not read saved Daybook data:', error);
    return structuredCloneSafe(DEFAULT_STATE);
  }
}
function structuredCloneSafe(value) { return JSON.parse(JSON.stringify(value)); }
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (error) { console.error('Could not save Daybook data:', error); showToast(tr('Could not save locally. Check your browser storage.')); }
  updateIdentity();
  updateSettingsSummary();
}
function showToast(message) {
  const el = $('toast'); el.textContent = message; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}
function updateIdentity() {
  const initial = (state.name || '').trim().charAt(0).toUpperCase() || 'Y';
  $('userInitial').textContent = initial;
}
function switchScreen(screen) {
  const target = screen === 'settings' ? 'settings' : 'planner';
  $('plannerScreen').classList.toggle('active', target === 'planner');
  $('settingsScreen').classList.toggle('active', target === 'settings');
  document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(button => {
    const active = button.dataset.screen === target;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current');
  });
  $('breadcrumbCurrent').textContent = tr(target === 'settings' ? 'Settings' : 'Plan leave');
  if (target === 'planner') renderPlanner(); else renderSettings();
  window.scrollTo({top: 0, behavior: 'smooth'});
}
function dateKey(date) {
  const y = date.getFullYear(); const m = String(date.getMonth()+1).padStart(2,'0'); const d = String(date.getDate()).padStart(2,'0');
  return `${y}-${m}-${d}`;
}
function parseDateKey(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ''))) return null;
  const [y,m,d] = value.split('-').map(Number);
  const date = new Date(y,m-1,d);
  if (date.getFullYear() !== y || date.getMonth() !== m-1 || date.getDate() !== d) return null;
  return date;
}
function parseUserDate(value) {
  const raw = String(value || '').trim();
  if (!raw) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return parseDateKey(raw);
  const euro = raw.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/);
  if (euro) return parseDateKey(`${euro[3]}-${euro[2].padStart(2,'0')}-${euro[1].padStart(2,'0')}`);
  const us = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (us) return parseDateKey(`${us[3]}-${us[1].padStart(2,'0')}-${us[2].padStart(2,'0')}`);
  return null;
}
function formatDate(value, options = {day:'numeric', month:'short', year:'numeric'}) {
  const date = typeof value === 'string' ? parseDateKey(value) : value;
  if (!date) return '—';
  return new Intl.DateTimeFormat(state.language === 'de' ? 'de-DE' : 'en-GB', options).format(date);
}
function countRangeDays(startKey, endKey) {
  const start = parseDateKey(startKey), end = parseDateKey(endKey);
  if (!start || !end || start > end) return [];
  const result = [];
  const cursor = new Date(start);
  while (cursor <= end) {
    result.push(new Date(cursor));
    cursor.setDate(cursor.getDate()+1);
  }
  return result;
}
function holidayOn(dateString) { return state.holidays.find(h => h.date === dateString) || null; }
function workingDates(startKey, endKey) {
  return countRangeDays(startKey, endKey).filter(date => {
    const key = dateKey(date);
    return state.workdays.includes(date.getDay()) && !holidayOn(key);
  }).map(date => dateKey(date));
}
function splitDatesByYear(dates) {
  const counts = {};
  dates.forEach(key => { const year = key.slice(0,4); counts[year] = (counts[year] || 0) + 1; });
  return counts;
}
let currentPlannerYear = nowYear;
let currentHolidayYear = nowYear;
function validYear(value) {
  const text = String(value).trim();
  if (!/^\d{4}$/.test(text)) return null;
  const year = Number(text);
  return year >= 1900 && year <= 2100 ? year : null;
}
function selectedYear() { return currentPlannerYear; }
function selectedHolidayYear() { return currentHolidayYear; }
function allBookedDates() {
  const booked = new Set();
  state.requests.forEach(request => workingDates(request.start, request.end).forEach(key => booked.add(key)));
  return booked;
}
function uniqueBookedDatesForYear(year) {
  return [...allBookedDates()].filter(key => Number(key.slice(0,4)) === Number(year));
}
function yearRange() {
  const years = [];
  for (let y = nowYear - YEAR_SPAN_PAST; y <= nowYear + YEAR_SPAN_FUTURE; y++) years.push(y);
  return years;
}
function yearList() {
  const years = new Set(yearRange());
  state.requests.forEach(r => { years.add(Number(r.start.slice(0,4))); years.add(Number(r.end.slice(0,4))); });
  return [...years].filter(Number.isFinite).sort((a,b)=>a-b);
}
function requestDayCount(request) { return workingDates(request.start, request.end).length; }
function requestLabel(request) {
  if (request.note && request.note.trim()) return request.note.trim();
  const start = parseDateKey(request.start), end = parseDateKey(request.end);
  if (start && end && start.getFullYear() === end.getFullYear()) return `${formatDate(request.start,{day:'numeric',month:'long'})} – ${formatDate(request.end,{day:'numeric',month:'long',year:'numeric'})}`;
  return `${formatDate(request.start)} – ${formatDate(request.end)}`;
}
function renderYearSelectors() {
  const years = yearList();
  const plannerInput = $('yearSelector');
  plannerInput.value = String(currentPlannerYear);
  $('yearOptions').innerHTML = years.map(y=>`<option value="${y}"></option>`).join('');
  const holidayInput = $('holidayYear');
  const hYears = [...new Set([...yearRange(), currentHolidayYear])].sort((a,b)=>a-b);
  holidayInput.value = String(currentHolidayYear);
  $('holidayYearOptions').innerHTML = hYears.map(y=>`<option value="${y}"></option>`).join('');
}
function renderPlanner() {
  renderYearSelectors();
  const year = selectedYear();
  const entitlement = Math.max(0, Number(state.entitlement) || 0);
  const booked = uniqueBookedDatesForYear(year);
  const used = booked.length;
  const remaining = entitlement - used;
  $('remainingDays').innerHTML = `${formatNumber(remaining)}<span> ${tr('days')}</span>`;
  $('entitlementValue').innerHTML = `${formatNumber(entitlement)}<span> ${tr('days')}</span>`;
  $('plannedValue').innerHTML = `${formatNumber(used)}<span> ${tr('days')}</span>`;
  $('periodCount').textContent = state.requests.length;
  $('balanceCaption').textContent = tr('{count} of {total} days planned in {year}', {count:formatNumber(used), total:formatNumber(entitlement), year});
  $('balanceProgress').style.width = `${entitlement > 0 ? Math.min(100, used/entitlement*100) : (used ? 100 : 0)}%`;
  $('plannedCaption').textContent = used ? tr('In calendar year {year}',{year}) : tr('No leave booked in this year');
  $('overviewSubtitle').textContent = tr('Your leave usage in {year}.',{year});
  $('overviewPlanned').textContent = unitCount(used,'day','days');
  $('overviewRemaining').textContent = unitCount(remaining,'day','days');
  $('yearProgressFill').style.width = `${entitlement > 0 ? Math.min(100,used/entitlement*100) : (used ? 100 : 0)}%`;
  $('holidayCountLabel').textContent = tr('{count} public holidays added',{count:state.holidays.filter(h => h.date.startsWith(String(year))).length});
  renderMonthStrip(year, booked);
  renderRequests();
  updatePreview();
}
function formatNumber(value) { return new Intl.NumberFormat(state.language === 'de' ? 'de-DE' : 'en-US', {maximumFractionDigits:1}).format(value); }
function renderMonthStrip(year, booked) {
  const counts = Array(12).fill(0);
  booked.forEach(key => { const d = parseDateKey(key); if (d && d.getFullYear() === year) counts[d.getMonth()]++; });
  const max = Math.max(1, ...counts);
  const months = monthNames('short');
  $('monthStrip').innerHTML = counts.map((count,i) => `<div class="month-column" title="${escapeHtml(tr('{month}: {count} planned leave {unit}',{month:months[i],count,unit:tr(count===1?'day':'days')}))}"><div class="month-bar-track"><div class="month-bar" style="height:${count ? Math.max(8, count/max*100) : 0}%"></div></div><span class="month-label">${months[i]}</span></div>`).join('');
}
function renderRequests() {
  const list = $('requestsList');
  const requests = [...state.requests].sort((a,b)=>a.start.localeCompare(b.start));
  $('requestCount').textContent = unitCount(requests.length,'period','periods');
  $('clearPlansButton').hidden = requests.length === 0;
  $('emptyRequests').hidden = requests.length > 0;
  const months = monthNames('short');
  list.innerHTML = requests.map(request => {
    const start = parseDateKey(request.start);
    const days = requestDayCount(request);
    const split = splitDatesByYear(workingDates(request.start,request.end));
    const splitText = Object.entries(split).map(([y,n])=>`${y}: ${n}`).join(' · ');
    return `<article class="request-row" data-request-id="${escapeHtml(request.id)}">
      <div class="request-period"><div class="request-calendar"><small>${start ? months[start.getMonth()].toUpperCase() : ''}</small><strong>${start ? start.getDate() : '—'}</strong></div><div class="request-details"><strong>${escapeHtml(requestLabel(request))}</strong><small>${formatDate(request.start)} – ${formatDate(request.end)}${splitText ? ` · ${escapeHtml(splitText)}` : ''}</small></div></div>
      <div class="request-days"><strong>${days}</strong><small>${tr(days === 1 ? 'leave day' : 'leave days')}</small></div>
      <button class="icon-button" type="button" data-delete-request="${escapeHtml(request.id)}" aria-label="${escapeHtml(tr('Delete {name}',{name:requestLabel(request)}))}"><svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3"/></svg></button>
    </article>`;
  }).join('');
}
function updatePreview() {
  const startValue = $('leaveStart').value;
  const endValue = $('leaveEnd').value;
  const message = $('formMessage');
  message.textContent = '';
  if (!startValue || !endValue) {
    $('previewTitle').textContent = tr('Your working days');
    $('previewCaption').textContent = tr('Choose a date range to see the calculation.');
    $('previewDays').innerHTML = `—<small> ${tr('days')}</small>`;
    $('previewDetails').innerHTML = '';
    $('saveLeaveButton').disabled = true;
    return;
  }
  if (endValue < startValue) {
    $('previewTitle').textContent = tr('Check your dates');
    $('previewCaption').textContent = tr('The end date must be on or after the start date.');
    $('previewDays').innerHTML = `—<small> ${tr('days')}</small>`;
    $('previewDetails').innerHTML = '';
    $('saveLeaveButton').disabled = true;
    return;
  }
  const days = workingDates(startValue,endValue);
  const split = splitDatesByYear(days);
  const splitHtml = Object.entries(split).map(([year,count])=>`<span class="year-chip">${year}: ${unitCount(count,'day','days')}</span>`).join('');
  const totalCalendarDays = countRangeDays(startValue,endValue).length;
  const nonLeave = totalCalendarDays - days.length;
  $('previewTitle').textContent = tr(days.length===1 ? '{count} working day to book' : '{count} working days to book',{count:days.length});
  $('previewCaption').textContent = tr(totalCalendarDays===1 ? '{count} calendar day in this period · {excluded} day is excluded' : '{count} calendar days in this period · {excluded} days are excluded',{count:totalCalendarDays,excluded:nonLeave});
  $('previewDays').innerHTML = `${days.length}<small> ${tr('days')}</small>`;
  $('previewDetails').innerHTML = splitHtml;
  $('saveLeaveButton').disabled = days.length === 0;
  const overlap = state.requests.find(r => !(endValue < r.start || startValue > r.end));
  if (overlap) {
    $('formMessage').textContent = tr('This period overlaps an existing leave period. Remove or adjust the other entry first.');
    $('saveLeaveButton').disabled = true;
  } else if (days.length === 0) {
    $('formMessage').textContent = tr('This range contains no working days based on your current settings.');
  }
}
function renderSettings() {
  $('personName').value = state.name || '';
  $('annualEntitlement').value = state.entitlement;
  document.querySelectorAll('.weekday').forEach(button => button.classList.toggle('selected', state.workdays.includes(Number(button.dataset.day))));
  $('countrySelect').value = state.country || 'DE';
  renderRegionSelect();
  const custom = state.country === 'OTHER';
  $('customCountryField').hidden = !custom; $('customRegionField').hidden = !custom; $('regionField').hidden = custom;
  $('customCountryCode').value = state.customCountryCode || '';
  $('customRegionCode').value = state.customRegionCode || '';
  renderHolidayList();
  renderYearSelectors();
  updateSettingsSummary();
}
function renderRegionSelect() {
  const regions = REGIONS[state.country] || [];
  const select = $('regionSelect');
  if (!regions.length) { select.innerHTML = `<option value="">${escapeHtml(tr('Nationwide only'))}</option>`; return; }
  select.innerHTML = `<option value="">${escapeHtml(tr('Nationwide holidays only'))}</option>` + regions.map(([code,name])=>`<option value="${code}">${escapeHtml(tr(name))}</option>`).join('');
  select.value = regions.some(([code])=>code === state.region) ? state.region : (state.country === 'DE' ? 'DE-NW' : '');
}
function updateSettingsSummary() {
  const n = (state.name || '').trim();
  $('settingsSummaryName').textContent = n ? (state.language === 'de' ? `Urlaubsplan von ${n}` : `${n}’s plan`) : tr('Your leave plan');
  $('settingsSummaryDays').textContent = formatNumber(state.entitlement || 0);
  $('settingsSummaryWeek').textContent = state.workdays.length;
  $('settingsSummaryHolidays').textContent = state.holidays.length;
}
function renderHolidayList() {
  const year = selectedHolidayYear();
  const list = state.holidays.filter(h => h.date && Number(h.date.slice(0,4)) === year).sort((a,b)=>a.date.localeCompare(b.date));
  $('holidayListCount').textContent = tr(list.length===1 ? '{count} date' : '{count} dates',{count:list.length});
  if (!list.length) { $('holidayList').innerHTML = `<div class="holiday-empty">${tr('No holidays saved for {year}. Load the official list, import a calendar, or add dates manually.',{year})}</div>`; return; }
  const months = monthNames('short');
  $('holidayList').innerHTML = list.map(h => {
    const d = parseDateKey(h.date);
    const source = h.source === 'manual' ? tr('MANUAL') : h.source === 'calendar' ? tr('CALENDAR') : 'NAGER.DATE';
    return `<div class="holiday-item"><div class="holiday-info"><div class="holiday-date-badge"><strong>${d ? d.getDate() : '—'}</strong><small>${d ? months[d.getMonth()].toUpperCase() : ''}</small></div><div><strong>${escapeHtml(h.name || tr('Public holiday'))}</strong><small>${formatDate(h.date,{weekday:'short',day:'numeric',month:'short',year:'numeric'})} · <span class="holiday-source-label">${source}</span></small></div></div><button class="icon-button" type="button" data-delete-holiday="${escapeHtml(h.id)}" aria-label="${escapeHtml(tr('Remove {name}',{name:h.name || tr('holiday')}))}"><svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3"/></svg></button></div>`;
  }).join('');
}
function addOrUpdateHoliday(holiday) {
  const existing = state.holidays.find(h => h.date === holiday.date && normalize(h.name) === normalize(holiday.name));
  if (existing) {
    if (holiday.source === 'manual') existing.source = 'manual';
    return false;
  }
  state.holidays.push({...holiday, id: holiday.id || makeId()});
  return true;
}
function normalize(text) { return String(text || '').toLowerCase().replace(/[^a-z0-9äöüß]/g,''); }
function makeId() { return (crypto && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`; }
function escapeHtml(value) { return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }

async function loadOfficialHolidays() {
  const year = selectedHolidayYear();
  let country = state.country === 'OTHER' ? String(state.customCountryCode || '').trim().toUpperCase() : state.country;
  const region = state.country === 'OTHER' ? String(state.customRegionCode || '').trim().toUpperCase() : state.region;
  if (!/^[A-Z]{2}$/.test(country)) { $('holidayMessage').textContent = tr('Enter a valid two-letter ISO country code first.'); return; }
  if (region && !new RegExp(`^${country}-[A-Z0-9]{1,3}$`).test(region)) { $('holidayMessage').textContent = tr('The region code should look like {region}.',{region:`${country}-NW`}); return; }
  const button = $('loadHolidaysButton'); button.disabled = true; button.innerHTML = `<span class="spinner"></span> ${tr('Loading…')}`; $('holidayMessage').textContent = '';
  try {
    const yearsToLoad = [year, year + 1];
    const holidaySets = await Promise.all(yearsToLoad.map(async targetYear => {
      const response = await fetch(`${HOLIDAY_API}/${encodeURIComponent(country)}/${targetYear}`, {headers:{'Accept':'application/json'}});
      if (!response.ok) throw new Error(response.status === 404 ? tr('Country or year {year} not available from the holiday provider.',{year:targetYear}) : tr('Holiday service returned {status} for {year}.',{status:response.status,year:targetYear}));
      const holidays = await response.json();
      if (!Array.isArray(holidays)) throw new Error(tr('The holiday service returned an unexpected response for {year}.',{year:targetYear}));
      return {year:targetYear, holidays};
    }));
    let totalOfficial = 0, added = 0;
    holidaySets.forEach(({holidays}) => {
      const official = holidays.filter(item => {
        if (Array.isArray(item.holidayTypes) && !item.holidayTypes.includes('Public')) return false;
        if (item.nationalHoliday === true) return true;
        const codes = Array.isArray(item.subdivisionCodes) ? item.subdivisionCodes : [];
        return Boolean(region && codes.includes(region));
      });
      totalOfficial += official.length;
      official.forEach(item => {
        if (!item.date) return;
        const name = item.localName || item.name || tr('Public holiday');
        if (addOrUpdateHoliday({date:item.date,name,source:'nager'})) added++;
      });
    });
    saveState(); renderHolidayList(); renderPlanner();
    $('holidayMessage').textContent = tr('Loaded {total} public holidays for {country}{region} across {year} and {nextYear}; {added} new dates added.',{total:totalOfficial,country,region:region ? ` (${region})` : '',year,nextYear:year+1,added});
    showToast(tr(added===1?'{count} new holiday added for {year} and {nextYear}':'{count} new holidays added for {year} and {nextYear}',{count:added,year,nextYear:year+1}));
  } catch (error) {
    console.error(error);
    const message = error instanceof TypeError ? (state.language === 'de' ? 'Verbindung zum Feiertagsdienst fehlgeschlagen.' : 'Could not connect to the holiday service.') : error.message;
    const suffix = tr('You can still add dates manually or import a calendar.');
    $('holidayMessage').textContent = `${message} ${suffix}`;
  } finally {
    button.disabled = false;
    button.innerHTML = `<svg viewBox="0 0 24 24"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9a7 7 0 0 1 12-2L20 12M4 12l2.5 5a7 7 0 0 0 12-2"/></svg> ${tr('Load holidays')}`;
  }
}
function parseICS(text) {
  const unfolded = String(text).replace(/\r?\n[ \t]/g,'');
  const lines = unfolded.split(/\r?\n/);
  const events = []; let current = null;
  for (const line of lines) {
    if (line === 'BEGIN:VEVENT') { current = {}; continue; }
    if (line === 'END:VEVENT') { if (current) events.push(current); current = null; continue; }
    if (!current) continue;
    const colon = line.indexOf(':'); if (colon < 0) continue;
    const left = line.slice(0,colon); const value = line.slice(colon+1);
    const key = left.split(';')[0].toUpperCase();
    const params = left.slice(key.length);
    if (key === 'DTSTART' || key === 'DTEND' || key === 'SUMMARY' || key === 'RRULE' || key === 'STATUS') current[key] = {value,params};
  }
  const output = [];
  for (const event of events) {
    if (event.STATUS?.value?.toUpperCase() === 'CANCELLED' || !event.DTSTART) continue;
    const start = icsDateKey(event.DTSTART.value); if (!start) continue;
    const end = event.DTEND ? icsDateKey(event.DTEND.value) : null;
    const endDate = end && end > start ? shiftDateKey(end,-1) : start;
    const title = unescapeICS(event.SUMMARY?.value || (state.language === 'de' ? 'Kalendereintrag' : 'Calendar event'));
    const baseDuration = Math.max(0,Math.round((parseDateKey(endDate)-parseDateKey(start))/86400000));
    const rule = event.RRULE?.value || '';
    const yearly = /(?:^|;)FREQ=YEARLY(?:;|$)/i.test(rule);
    let startDates = [start];
    if (yearly) {
      const startYear = Number(start.slice(0,4));
      const untilMatch = rule.match(/UNTIL=(\d{8})/i);
      const until = untilMatch ? `${untilMatch[1].slice(0,4)}-${untilMatch[1].slice(4,6)}-${untilMatch[1].slice(6,8)}` : `${Math.max(nowYear+YEAR_SPAN_FUTURE,startYear+5)}-12-31`;
      const countMatch = rule.match(/COUNT=(\d+)/i); const maxCount = countMatch ? Math.min(20,Number(countMatch[1])) : 20;
      const month = Number(start.slice(5,7)), day = Number(start.slice(8,10));
      startDates = [];
      for (let y=startYear, count=0; y<=Number(until.slice(0,4)) && count<maxCount; y++) {
        const candidate = parseDateKey(`${y}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`);
        if (candidate && dateKey(candidate) <= until) { startDates.push(dateKey(candidate)); count++; }
      }
    }
    startDates.forEach(startDate => {
      for (const date of countRangeDays(startDate,shiftDateKey(startDate,baseDuration))) output.push({date:dateKey(date),name:title,source:'calendar'});
    });
  }
  return output;
}
function icsDateKey(value) {
  const match = String(value || '').match(/^(\d{4})(\d{2})(\d{2})/);
  if (!match) return null;
  const key = `${match[1]}-${match[2]}-${match[3]}`;
  return parseDateKey(key) ? key : null;
}
function unescapeICS(value) { return String(value).replace(/\\n/gi,' ').replace(/\\,/g,',').replace(/\\;/g,';').replace(/\\\\/g,'\\').trim(); }
function shiftDateKey(key, amount) { const date = parseDateKey(key); date.setDate(date.getDate()+amount); return dateKey(date); }
async function importICSFile(file) {
  if (!file) return;
  try {
    const parsed = parseICS(await file.text());
    let added = 0;
    parsed.forEach(item => { if (addOrUpdateHoliday(item)) added++; });
    saveState(); renderHolidayList(); renderPlanner();
    const countText = unitCount(parsed.length,'date','dates');
    const addedText = unitCount(added,'holiday','holidays');
    $('holidayMessage').textContent = state.language === 'de' ? `${countText} im Kalender gefunden; ${addedText} hinzugefügt.` : `${countText} found; ${addedText} added.`;
    showToast(tr(parsed.length===1?'{count} calendar date imported':'{count} calendar dates imported',{count:added}));
  } catch (error) { console.error(error); $('holidayMessage').textContent = tr('Could not read this calendar file: {error}',{error:error.message}); }
  $('icsFile').value = '';
}
function parseCSV(text) {
  const firstLine = String(text).split(/\r?\n/,1)[0] || '';
  const delimiter = (firstLine.match(/;/g)||[]).length > (firstLine.match(/,/g)||[]).length ? ';' : ',';
  const rows = []; let row = [], cell = '', quoted = false;
  const input = String(text).replace(/^\uFEFF/,'');
  for (let i=0;i<input.length;i++) {
    const ch = input[i];
    if (ch === '"') {
      if (quoted && input[i+1] === '"') { cell += '"'; i++; }
      else quoted = !quoted;
    } else if (ch === delimiter && !quoted) { row.push(cell); cell=''; }
    else if ((ch === '\n' || ch === '\r') && !quoted) {
      if (ch === '\r' && input[i+1] === '\n') i++;
      row.push(cell); cell=''; if (row.some(v=>String(v).trim())) rows.push(row); row=[];
    } else cell += ch;
  }
  if (cell.length || row.length) { row.push(cell); if (row.some(v=>String(v).trim())) rows.push(row); }
  return rows;
}
function importCSV(text) {
  const rows = parseCSV(text);
  if (rows.length < 2) throw new Error(tr('The CSV file does not contain any leave periods.'));
  const headers = rows[0].map(h => normalize(h));
  const findCol = candidates => headers.findIndex(h => candidates.includes(h));
  let startIndex = findCol(['startdate','startdatum','start','from','begin','begindate','urlaubvon','von']);
  let endIndex = findCol(['enddate','enddatum','end','to','until','enddateinclusive','urlaubbis','bis']);
  let noteIndex = findCol(['notes','note','notiz','kommentar','comment','description','label','reason','title','bemerkung']);
  let dataRows = rows.slice(1);
  if (startIndex < 0 || endIndex < 0) {
    startIndex = 0; endIndex = 1; noteIndex = 2;
    dataRows = rows;
  }
  const imported = []; const errors = [];
  dataRows.forEach((row,index) => {
    const start = parseUserDate(row[startIndex]); const end = parseUserDate(row[endIndex]);
    if (!start || !end || start > end) { if (row[startIndex] || row[endIndex]) errors.push(index+1); return; }
    imported.push({id:makeId(),start:dateKey(start),end:dateKey(end),note:noteIndex>=0 ? String(row[noteIndex]||'').trim() : '',source:'csv'});
  });
  if (!imported.length) throw new Error(tr('No valid start and end dates were found. Use Start date and End date columns, or the app’s exported CSV format.'));
  let added = 0, duplicates = 0;
  imported.forEach(item => {
    const duplicate = state.requests.some(r => r.start === item.start && r.end === item.end && normalize(r.note) === normalize(item.note));
    if (duplicate) { duplicates++; return; }
    state.requests.push(item); added++;
  });
  saveState(); renderPlanner();
  return {added,duplicates,errors:errors.length};
}
function csvEscape(value) { const s = String(value ?? ''); return /[",\r\n;]/.test(s) ? `"${s.replace(/"/g,'""')}"` : s; }
function exportCSV() {
  const rows = [state.language === 'de' ? ['Startdatum','Enddatum','Notiz','Arbeitstage'] : ['Start date','End date','Note','Working days']];
  [...state.requests].sort((a,b)=>a.start.localeCompare(b.start)).forEach(r=>rows.push([r.start,r.end,r.note || '',requestDayCount(r)]));
  const delimiter = state.language === 'de' ? ';' : ',';
  const csv = '\uFEFF' + rows.map(row=>row.map(csvEscape).join(delimiter)).join('\r\n');
  downloadBlob(csv,`daybook-leave-plan-${nowYear}.csv`,'text/csv;charset=utf-8');
  showToast(tr('CSV export ready'));
}
function exportBackup() {
  const backup = {app:'daybook', format:BACKUP_FORMAT, version:BACKUP_VERSION, exportedAt:new Date().toISOString(), state:structuredCloneSafe(state)};
  downloadBlob(JSON.stringify(backup,null,2),`daybook-backup-${dateKey(new Date())}.json`,'application/json;charset=utf-8');
  showToast(tr('Backup export ready'));
}
function importBackupText(text) {
  let data;
  try { data = JSON.parse(text); } catch (error) { throw new Error(tr('The backup file could not be read.')); }
  if (!data || typeof data !== 'object' || data.format !== BACKUP_FORMAT || !data.state || typeof data.state !== 'object') throw new Error(tr('This file is not a Daybook backup.'));
  const incoming = normalizeState(data.state);
  incoming.holidays = incoming.holidays.filter(h => h && parseDateKey(h.date));
  incoming.requests = incoming.requests.filter(r => r && parseDateKey(r.start) && parseDateKey(r.end) && r.start <= r.end);
  if (!confirm(tr('Replace all current data with this backup?'))) return null;
  state = incoming;
  saveState(); applyStaticLanguage(); renderSettings(); renderPlanner();
  return {periods:state.requests.length, holidays:state.holidays.length};
}
async function importBackupFile(file) {
  return importBackupText(await file.text());
}
function downloadBlob(content, filename, type) {
  const blob = new Blob([content],{type}); const url = URL.createObjectURL(blob);
  const link = document.createElement('a'); link.href = url; link.download = filename; document.body.appendChild(link); link.click(); link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1200);
}
function exportPDF() {
  const de = state.language === 'de';
  const name = (state.name || '').trim() || tr('Annual leave plan');
  const allDates = allBookedDates();
  const years = yearList();
  const rows = [...state.requests].sort((a,b)=>a.start.localeCompare(b.start)).map(r=>{
    const split = splitDatesByYear(workingDates(r.start,r.end));
    const breakdown = Object.entries(split).map(([y,n])=>`${y}: ${n}`).join(' · ') || tr('No working days');
    return `<tr><td>${escapeHtml(requestLabel(r))}</td><td>${formatDate(r.start)} – ${formatDate(r.end)}</td><td>${escapeHtml(breakdown)}</td><td class="number">${requestDayCount(r)}</td></tr>`;
  }).join('');
  const yearSummary = years.map(y=>`<div class="year-pill"><strong>${y}</strong><span>${uniqueBookedDatesForYear(y).length} / ${formatNumber(state.entitlement)} ${de?'Tage geplant':'days booked'}</span></div>`).join('');
  const words = de ? {
    title:'Urlaubsplan', subtitle:'Freizeit – sorgfältig geplant.', prepared:'Erstellt am', overview:'DEINE URLAUBSÜBERSICHT', annual:'Urlaubstage pro Jahr', unique:'Eingeplante Arbeitstage', periods:'Urlaubszeiträume', week:'Arbeitstage pro Woche', balance:'Jahresübersicht', planned:'Geplante Urlaubszeiträume', period:'ZEITRAUM', dates:'DATEN', breakdown:'AUFTEILUNG NACH JAHR', days:'TAGE', empty:'Es wurden noch keine Urlaubszeiträume hinzugefügt.', footer:'Daybook · Dein Urlaubsplaner', note:'Wochenenden, arbeitsfreie Tage und gespeicherte Feiertage werden nicht mitgezählt.'
  } : {
    title:'Annual leave plan', subtitle:'Time off, thoughtfully planned.', prepared:'Prepared', overview:'YOUR LEAVE OVERVIEW', annual:'annual days per year', unique:'unique working days planned', periods:'leave periods', week:'working days per week', balance:'Yearly balance', planned:'Planned leave periods', period:'PERIOD', dates:'DATES', breakdown:'YEAR BREAKDOWN', days:'DAYS', empty:'No leave periods have been added yet.', footer:'Daybook · Your annual leave planner', note:'Weekends, non-working days and saved public holidays are excluded.'
  };
  const html = `<!doctype html><html lang="${de?'de':'en'}"><head><meta charset="utf-8"><title>${words.title} — ${escapeHtml(name)}</title><style>
    *{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#243b31;margin:0;padding:46px;background:#fff}header{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #dfe9e1;padding-bottom:22px;margin-bottom:28px}.brand{font-size:12px;letter-spacing:2px;color:#277257;font-weight:bold}.date{font-size:10px;color:#85928a}h1{font-size:28px;letter-spacing:-1px;margin:12px 0 5px}header p{font-size:11px;color:#849087;margin:0}.hero{background:#f0f6f1;padding:18px 20px;border-radius:10px;margin-bottom:25px}.hero small{font-size:9px;letter-spacing:1.6px;color:#789181;font-weight:bold}.summary{display:flex;gap:32px;margin-top:10px}.summary strong{font-size:22px;color:#28674e;display:block}.summary span{font-size:9px;color:#7e8e83}.years{display:flex;gap:9px;flex-wrap:wrap;margin:15px 0 25px}.year-pill{border:1px solid #e3ebe4;border-radius:8px;padding:10px 13px;min-width:135px}.year-pill strong{display:block;font-size:12px}.year-pill span{display:block;margin-top:4px;font-size:9px;color:#89968d}h2{font-size:14px;margin:0 0 12px}table{width:100%;border-collapse:collapse;font-size:10px}th{text-align:left;color:#829087;font-size:8px;letter-spacing:1px;padding:10px 8px;border-bottom:1px solid #dfe7df}td{padding:13px 8px;border-bottom:1px solid #edf1ed;vertical-align:top}td:first-child{font-weight:bold;color:#385749}.number{text-align:right;font-size:14px;font-weight:bold;color:#2c7054}footer{margin-top:35px;padding-top:12px;border-top:1px solid #e6ece6;font-size:8px;color:#9aa59d;display:flex;justify-content:space-between}.empty{padding:25px 0;color:#87958c;font-size:11px}@page{size:A4;margin:16mm}@media print{body{padding:0}}
    </style></head><body><header><div><div class="brand">✳ DAYBOOK</div><h1>${escapeHtml(name)}${de?' – Urlaubsplan':'’s annual leave plan'}</h1><p>${words.subtitle}</p></div><div class="date">${words.prepared} ${formatDate(dateKey(new Date()))}</div></header><section class="hero"><small>${words.overview}</small><div class="summary"><div><strong>${formatNumber(state.entitlement)}</strong><span>${words.annual}</span></div><div><strong>${allDates.size}</strong><span>${words.unique}</span></div><div><strong>${state.requests.length}</strong><span>${words.periods}</span></div><div><strong>${state.workdays.length}</strong><span>${words.week}</span></div></div></section><h2>${words.balance}</h2><div class="years">${yearSummary}</div><h2>${words.planned}</h2>${rows ? `<table><thead><tr><th>${words.period}</th><th>${words.dates}</th><th>${words.breakdown}</th><th style="text-align:right">${words.days}</th></tr></thead><tbody>${rows}</tbody></table>` : `<div class="empty">${words.empty}</div>`}<footer><span>${words.footer}</span><span>${words.note}</span></footer><script>window.addEventListener('load',()=>setTimeout(()=>window.print(),350));</script></body></html>`;
  const printWindow = window.open('', '_blank');
  if (!printWindow) { showToast(tr('Allow pop-ups to create your PDF.')); return; }
  printWindow.document.open(); printWindow.document.write(html); printWindow.document.close();
}
function addLeave() {
  const start = $('leaveStart').value, end = $('leaveEnd').value;
  if (!start || !end || end < start) { updatePreview(); return; }
  if (state.requests.some(r => !(end < r.start || start > r.end))) { updatePreview(); return; }
  const days = workingDates(start,end);
  if (!days.length) { updatePreview(); return; }
  state.requests.push({id:makeId(),start,end,note:$('leaveNote').value.trim(),source:'manual'});
  saveState(); $('leaveNote').value = ''; $('leaveStart').value=''; $('leaveEnd').value='';
  renderPlanner(); showToast(tr(days.length===1?'{count} leave day added to your plan':'{count} leave days added to your plan',{count:days.length}));
}
function deleteRequest(id) {
  state.requests = state.requests.filter(r => r.id !== id); saveState(); renderPlanner(); showToast(tr('Leave period removed'));
}
function deleteHoliday(id) {
  state.holidays = state.holidays.filter(h => h.id !== id); saveState(); renderHolidayList(); renderPlanner(); showToast(tr('Public holiday removed'));
}
function closeMenus(){
  document.querySelectorAll('.menu.open').forEach(menu=>{
    menu.classList.remove('open');
    const toggle=menu.querySelector('.menu-toggle');
    if(toggle)toggle.setAttribute('aria-expanded','false');
  });
}
function bindEvents() {
  document.querySelectorAll('[data-screen]').forEach(button=>button.addEventListener('click',()=>switchScreen(button.dataset.screen)));
  document.querySelectorAll('[data-scroll-to]').forEach(button=>button.addEventListener('click',()=>$(button.dataset.scrollTo).scrollIntoView({behavior:'smooth',block:'center'})));
  $('languageSelector').addEventListener('change',event=>{state.language=event.target.value==='de'?'de':'en';saveState();applyStaticLanguage();renderSettings();renderPlanner();});
  $('yearSelector').addEventListener('change',()=>{
    const year=validYear($('yearSelector').value);
    if(year===null){$('yearSelector').value=String(currentPlannerYear);showToast(tr('Please enter a valid year.'));return;}
    currentPlannerYear=year;renderPlanner();
  });
  $('holidayYear').addEventListener('change',()=>{
    const year=validYear($('holidayYear').value);
    if(year===null){$('holidayYear').value=String(currentHolidayYear);showToast(tr('Please enter a valid year.'));return;}
    currentHolidayYear=year;renderHolidayList();
  });
  ['leaveStart','leaveEnd'].forEach(id=>$(id).addEventListener('change',updatePreview));
  $('saveLeaveButton').addEventListener('click',addLeave);
  $('requestsList').addEventListener('click',event=>{const btn=event.target.closest('[data-delete-request]');if(btn)deleteRequest(btn.dataset.deleteRequest);});
  $('clearPlansButton').addEventListener('click',()=>{if(!state.requests.length)return;if(confirm(tr('Remove all planned leave periods from this device?'))){state.requests=[];saveState();renderPlanner();showToast(tr('All leave periods cleared'));}});
  $('exportCsvButton').addEventListener('click',exportCSV);
  $('exportPdfButton').addEventListener('click',exportPDF);
  $('exportBackupButton').addEventListener('click',exportBackup);
  document.querySelectorAll('.menu').forEach(menu=>{
    const toggle=menu.querySelector('.menu-toggle');
    if(!toggle)return;
    toggle.addEventListener('click',event=>{
      event.stopPropagation();
      const wasOpen=menu.classList.contains('open');
      closeMenus();
      if(!wasOpen){menu.classList.add('open');toggle.setAttribute('aria-expanded','true');}
    });
    menu.querySelectorAll('.menu-item').forEach(item=>item.addEventListener('click',closeMenus));
  });
  document.addEventListener('click',closeMenus);
  document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenus();});
  $('importBackupButton').addEventListener('click',()=>$('backupFile').click());
  $('backupFile').addEventListener('change',async event=>{
    const file=event.target.files?.[0]; if(!file)return;
    try {const result=await importBackupFile(file);if(result)showToast(tr('Backup restored: {periods} leave periods, {holidays} public holidays.',{periods:result.periods,holidays:result.holidays}));}
    catch(error){showToast(error.message);}
    event.target.value='';
  });
  $('importCsvButton').addEventListener('click',()=>$('csvFile').click());
  $('csvFile').addEventListener('change',async event=>{
    const file=event.target.files?.[0]; if(!file)return;
    try {const result=importCSV(await file.text());showToast(state.language === 'de' ? `${result.added} Urlaubszeiträume importiert${result.duplicates?`, ${result.duplicates} Duplikate übersprungen`:''}` : `${result.added} leave periods imported${result.duplicates?`, ${result.duplicates} duplicates skipped`:''}`);if(result.errors)showToast(tr('{count} imported; {errors} invalid rows skipped',{count:result.added,errors:result.errors}));}
    catch(error){showToast(error.message);}
    event.target.value='';
  });
  $('personName').addEventListener('input',event=>{state.name=event.target.value;saveState();});
  $('annualEntitlement').addEventListener('change',event=>{const value=Number(event.target.value);if(!Number.isFinite(value)||value<0||value>365){event.target.value=state.entitlement;return;}state.entitlement=value;saveState();renderPlanner();});
  $('weekdayPicker').addEventListener('click',event=>{
    const button=event.target.closest('[data-day]');if(!button)return;
    const day=Number(button.dataset.day);const next=new Set(state.workdays);
    if(next.has(day))next.delete(day);else next.add(day);
    if(!next.size){showToast(tr('Select at least one working day.'));return;}
    state.workdays=[...next].sort((a,b)=>a-b);saveState();renderSettings();renderPlanner();
  });
  $('countrySelect').addEventListener('change',event=>{
    state.country=event.target.value;
    state.region=state.country==='DE'?'DE-NW':state.country==='AT'?'AT-9':state.country==='CH'?'CH-ZH':'';
    saveState();renderSettings();
  });
  $('regionSelect').addEventListener('change',event=>{state.region=event.target.value;saveState();});
  $('customCountryCode').addEventListener('change',event=>{state.customCountryCode=event.target.value.trim().toUpperCase();saveState();});
  $('customRegionCode').addEventListener('change',event=>{state.customRegionCode=event.target.value.trim().toUpperCase();saveState();});
  $('loadHolidaysButton').addEventListener('click',loadOfficialHolidays);
  $('addHolidayButton').addEventListener('click',()=>{
    const date=$('manualHolidayDate').value,name=$('manualHolidayName').value.trim();
    if(!parseDateKey(date)||!name){$('holidayMessage').textContent=tr('Choose a valid date and enter a holiday name.');return;}
    const added=addOrUpdateHoliday({date,name,source:'manual'});saveState();renderHolidayList();renderPlanner();$('manualHolidayDate').value='';$('manualHolidayName').value='';$('holidayMessage').textContent=added?tr('Holiday added.'):tr('That holiday is already on your list.');if(added)showToast(tr('Public holiday added'));
  });
  $('holidayList').addEventListener('click',event=>{const btn=event.target.closest('[data-delete-holiday]');if(btn)deleteHoliday(btn.dataset.deleteHoliday);});
  $('icsFile').addEventListener('change',event=>importICSFile(event.target.files?.[0]));
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;$('installButton').hidden=false;$('mobileInstallButton').hidden=false;});
  const triggerInstall = async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$('installButton').hidden=true;$('mobileInstallButton').hidden=true;};
  $('installButton').addEventListener('click',triggerInstall);
  $('mobileInstallButton').addEventListener('click',triggerInstall);
  window.addEventListener('storage',event=>{if(event.key===STORAGE_KEY){state=loadState();applyStaticLanguage();renderSettings();renderPlanner();}});
}

function init() {
  applyStaticLanguage();
  bindEvents();
  renderSettings();
  renderPlanner();
  updateIdentity();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('./service-worker.js').catch(error=>console.warn('Service worker registration failed:',error));
  if (location.hash === '#settings') switchScreen('settings');
}

document.addEventListener('DOMContentLoaded',init);
