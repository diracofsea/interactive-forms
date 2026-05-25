# Interactive Forms — Design Spec
Date: 2026-05-25

## Overview

GitHub Pages repo hosting independent psychological tests and surveys. Each form is a standalone static page. Responses recorded to Google Sheets via Apps Script.

## Goals

- Host multiple independent surveys/tests under one repo
- Record responses (including optional identity fields) to Google Sheets
- Zero backend, zero framework, zero build step
- Easy to add new surveys without touching existing ones

## Repo Structure

```
interactive-forms/
├── index.html                      # Personal index — lists all surveys (not linked from surveys)
├── shared/
│   └── sheets.js                   # submitToSheets() utility
├── surveys/
│   └── <survey-name>/
│       ├── index.html
│       ├── style.css
│       └── survey.js               # Questions, scoring, calls submitToSheets()
└── docs/
    └── superpowers/specs/
```

GitHub Pages serves from repo root. Each survey URL: `https://<user>.github.io/interactive-forms/surveys/<name>/`

## Tech Stack

- Pure HTML + CSS + JS — no framework, no build step
- Google Sheets (single spreadsheet) + Apps Script (single Web App deployment)

## Shared Module: `shared/sheets.js`

Single exported function:

```js
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/<id>/exec';

async function submitToSheets({ sheetName, data }) {
  const res = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify({ sheetName, data }),
  });
  if (!res.ok) throw new Error('Submit failed');
}
```

`APPS_SCRIPT_URL` is a hardcoded constant. Since GitHub Pages is public, this URL cannot be truly hidden — it's acceptable. Apps Script can add basic rate limiting if abuse becomes an issue.

Usage in each survey:
```html
<script src="../../shared/sheets.js"></script>
```

## Data Format

Each submission appends one row to the corresponding Sheets tab.

Fixed columns per survey (defined once in `survey.js`, never reordered):

| timestamp | name _(optional)_ | answers | result _(optional)_ |
|---|---|---|---|
| ISO string | user-provided string | JSON string | computed string |

`answers` stores question text + answer as JSON:
```json
{"你通常傾向...": "A", "你偏好...": "B"}
```

Rationale: questions may change over time; storing question text makes historical data self-contained. Post-hoc analysis can parse JSON if needed.

Identity (name, email, etc.) is just another survey question — no system-level auth.

## Apps Script: `doPost`

Single Web App handles all surveys via `sheetName`:

```js
function doPost(e) {
  const payload = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let sheet = ss.getSheetByName(payload.sheetName);
  if (!sheet) sheet = ss.insertSheet(payload.sheetName);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(Object.keys(payload.data));
  }
  sheet.appendRow(Object.values(payload.data));

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

Adding a new survey = add a new tab automatically on first submission. No Apps Script changes needed.

## Per-Survey Structure

Each `survey.js` owns:
- Question definitions (text + options)
- Scoring logic
- Data object construction (fixed field order)
- DOM interaction

Typical flow:
1. Render questions
2. User completes and submits
3. Show loading, disable submit button
4. Call `submitToSheets({ sheetName, data })`
5. Show result (success or failure — result always shown)
6. On failure: show non-blocking error message with retry option

## `index.html` — Personal Index

Lists all surveys with name, description, and link. Not linked from individual survey pages. Used as a personal dashboard; share individual survey URLs directly with users.

## Out of Scope

- Result sharing (no `?result=` URL params)
- Authentication / login
- A single shared question runner / JSON-driven templates (each survey fully owns its UI)
- CORS protection on Apps Script URL (acceptable for this use case)
